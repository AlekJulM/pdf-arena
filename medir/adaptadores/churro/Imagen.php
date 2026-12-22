<?php
// Churro: imágenes en general: cualquier profundidad y espacio de color, /Decode, máscaras (/ImageMask, /SMask,
// /Mask por imagen o por clave de color) y cualquier matriz. Las enormes de 8 bits sin máscaras van por otro
// camino (Interp::imagen), que las reduce al vuelo sin tenerlas enteras en memoria.
declare(strict_types=1);

final class Imagen {
    public int $W, $H;
    public ?string $rgb = null;            // 3 bytes por píxel; null: plantilla (/ImageMask), que pinta el color actual
    public ?string $alfa = null;           // 1 byte por píxel, de tamaño $AW x $AH
    public int $AW = 0, $AH = 0;

    /** @param array $csRes el diccionario /ColorSpace de los recursos */
    public static function crear(Pdf $pdf, Stm $im, array $csRes, bool $soloGris = false, int $prof = 0): self {
        $d = $im->d;
        $g = fn(string $k, string $c) => $pdf->res($d[$k] ?? ($im->mem !== null ? $d[$c] ?? null : null));
        $o = new self();
        $o->W = $W = (int)$g('Width', 'W');
        $o->H = $H = (int)$g('Height', 'H');
        if ($W < 1 || $H < 1 || $W > 1 << 26 || $H > 1 << 26 || $W * $H > 400000000) throw new RuntimeException('imagen de tamaño no soportado');
        $plantilla = $g('ImageMask', 'IM') === true;
        $dec = $g('Decode', 'D');
        $dec = is_array($dec) ? array_map(fn($v) => (float)$pdf->res($v), $dec) : null;
        $pdf->jpeg = null;
        $datos = $pdf->decodificar($im);
        if ($plantilla) {
            $inv = $dec !== null && ($dec[0] ?? 0.0) >= 0.5;
            $o->AW = $W; $o->AH = $H;
            $fila = intdiv($W + 7, 8);
            // cada byte de 8 muestras se expande con una tabla: 0 pinta (salvo /Decode [1 0])
            $t = [];
            for ($i = 0; $i < 256; $i++) { $s = ''; for ($k = 7; $k >= 0; $k--) $s .= ((($i >> $k) & 1) !== 0) === $inv ? "\xff" : "\0"; $t[$i] = $s; }
            $a = [];
            $nada = str_repeat("\0", $W);
            for ($y = 0; $y < $H; $y++) {
                $r = substr($datos, $y * $fila, $fila);
                if ($r === '') { $a[] = $nada; continue; }
                $s = '';
                foreach (unpack('C*', $r) as $b) $s .= $t[$b];
                $a[] = str_pad(substr($s, 0, $W), $W, "\0");
            }
            $o->alfa = implode('', $a);
            return $o;
        }
        $bpc = (int)($g('BitsPerComponent', 'BPC') ?? 8);
        $cv = $d['ColorSpace'] ?? ($im->mem !== null ? $d['CS'] ?? null : null);
        $jpeg = $pdf->jpeg;
        if ($jpeg !== null) { $bpc = 8; if ($jpeg[0] !== $W || $jpeg[1] !== $H) { $W = $o->W = $jpeg[0]; $H = $o->H = $jpeg[1]; } }
        if (!in_array($bpc, [1, 2, 4, 8, 16], true)) $bpc = 8;
        $cs = $cv !== null ? EspacioColor::crear($pdf, $cv, $csRes) : EspacioColor::porComponentes($jpeg[2] ?? 1);
        if ($jpeg !== null && $cs->n !== $jpeg[2]) $cs = EspacioColor::porComponentes($jpeg[2]);
        $nc = max(1, $cs->n);
        $def = $cs->decode($bpc);
        if ($dec === null || count($dec) < 2 * $nc) $dec = $def;
        $fila = intdiv($W * $nc * $bpc + 7, 8);
        $clave = $soloGris ? null : $pdf->res($d['Mask'] ?? null);
        $rangos = is_array($clave) && count($clave) >= 2 * $nc ? array_map(fn($v) => (int)$pdf->res($v), $clave) : null;
        $directo = $bpc === 8 && $dec === $def && $rangos === null;
        $falta = str_repeat("\0", $fila);
        $rgb = []; $alfa = [];
        for ($y = 0; $y < $H; $y++) {
            $r = str_pad(substr($datos, $y * $fila, $fila), $fila, "\0");
            if ($directo && $cs->t === 'RGB') { $rgb[] = $r; continue; }
            if ($directo && $soloGris && $cs->t === 'Gray') { $rgb[] = $r; continue; }
            $v = self::muestras($r, $bpc, $W * $nc);
            if ($soloGris) {
                $s = $cs->convertir($v, $dec, $bpc);
                $q = '';
                for ($x = 0, $n = strlen($s); $x < $n; $x += 3) $q .= chr((int)(0.3 * ord($s[$x]) + 0.59 * ord($s[$x + 1]) + 0.11 * ord($s[$x + 2]) + 0.5));
                $rgb[] = $q;
                continue;
            }
            $rgb[] = $cs->convertir($v, $dec, $bpc);
            if ($rangos !== null) {
                $q = '';
                for ($x = 0, $p = 0; $x < $W; $x++) {
                    $tapa = true;
                    for ($k = 0; $k < $nc; $k++, $p++) if ($v[$p] < $rangos[2 * $k] || $v[$p] > $rangos[2 * $k + 1]) $tapa = false;
                    $q .= $tapa ? "\0" : "\xff";
                }
                $alfa[] = $q;
            }
        }
        $o->rgb = implode('', $rgb);
        if ($alfa) { $o->alfa = implode('', $alfa); $o->AW = $W; $o->AH = $H; }
        if ($soloGris || $prof > 0) return $o;
        $sm = $pdf->res($d['SMask'] ?? null);
        if ($sm instanceof Stm) {
            $m = self::crear($pdf, $sm, [], true, 1);
            $o->alfa = $m->rgb; $o->AW = $m->W; $o->AH = $m->H;
        } elseif ($clave instanceof Stm) {
            // una máscara explícita se lee como una plantilla: tapa donde la muestra vale 1
            $clave->d['ImageMask'] = true;
            $m = self::crear($pdf, $clave, [], false, 1);
            $o->alfa = $m->alfa; $o->AW = $m->W; $o->AH = $m->H;
        }
        return $o;
    }

    /** Una fila de muestras de $bpc bits como enteros. */
    private static function muestras(string $r, int $bpc, int $n): array {
        if ($bpc === 8) return array_slice(array_values(unpack('C*', $r)), 0, $n);
        if ($bpc === 16) return array_slice(array_values(unpack('n*', $r)), 0, $n);
        $o = [];
        $mk = (1 << $bpc) - 1;
        foreach (unpack('C*', $r) as $b) for ($k = 8 - $bpc; $k >= 0; $k -= $bpc) $o[] = ($b >> $k) & $mk;
        return array_slice($o, 0, $n);
    }
}

/** Muestrea una imagen en el dispositivo: al reducir, media de la caja de origen del píxel; al ampliar, la muestra más cercana. */
final class PintorImagen {
    private float $du, $dv;
    /** $inv: del dispositivo al cuadrado unidad de la imagen; $tinta: color o pintor para las plantillas. */
    public function __construct(private Imagen $im, private array $inv, private mixed $tinta = null) {
        $this->du = abs($inv[0]) + abs($inv[2]);
        $this->dv = abs($inv[1]) + abs($inv[3]);
    }

    /** Media de $canales canales de $s ($W x $H) en la caja centrada en (u,v) del cuadrado unidad. */
    private function media(string $s, int $W, int $H, int $canales, float $u, float $v): array {
        $w = $this->du * $W; $h = $this->dv * $H;
        $cx = $u * $W; $cy = $v * $H;
        $nx = $w <= 1.0 ? 1 : (int)min(8.0, ceil($w)); $ny = $h <= 1.0 ? 1 : (int)min(8.0, ceil($h));
        $x0 = $nx === 1 ? $cx : $cx - $w / 2 + $w / (2 * $nx); $y0 = $ny === 1 ? $cy : $cy - $h / 2 + $h / (2 * $ny);
        $o = array_fill(0, $canales, 0);
        for ($j = 0; $j < $ny; $j++) {
            $y = (int)floor($y0 + $j * $h / $ny);
            $y = $y < 0 ? 0 : ($y >= $H ? $H - 1 : $y);
            for ($i = 0; $i < $nx; $i++) {
                $x = (int)floor($x0 + $i * $w / $nx);
                $x = $x < 0 ? 0 : ($x >= $W ? $W - 1 : $x);
                $p = ($y * $W + $x) * $canales;
                for ($k = 0; $k < $canales; $k++) $o[$k] += ord($s[$p + $k]);
            }
        }
        $d = 1.0 / ($nx * $ny * 255.0);
        foreach ($o as $k => $x) $o[$k] = $x * $d;
        return $o;
    }

    public function at(int $x, int $y): array {
        $i = $this->inv;
        $px = $x + 0.5; $py = $y + 0.5;
        $u = $i[0] * $px + $i[2] * $py + $i[4];
        $v = 1.0 - ($i[1] * $px + $i[3] * $py + $i[5]);
        $im = $this->im;
        $a = $im->alfa !== null ? $this->media($im->alfa, $im->AW, $im->AH, 1, $u, $v)[0] : 1.0;
        if ($a <= 0.0) return [0.0, 0.0, 0.0, 0.0];
        if ($im->rgb === null) {
            if (is_array($this->tinta)) return [$this->tinta[0], $this->tinta[1], $this->tinta[2], $a];
            $q = $this->tinta->at($x, $y);
            return [$q[0], $q[1], $q[2], $q[3] * $a];
        }
        $c = $this->media($im->rgb, $im->W, $im->H, 3, $u, $v);
        return [$c[0], $c[1], $c[2], $a];
    }
}
