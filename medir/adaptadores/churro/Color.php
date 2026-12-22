<?php
// Churro: espacios de color. Todos acaban en RGB: los de dispositivo y los calibrados directamente, ICCBased por su
// número de componentes, Lab por CIE XYZ, e Indexed, Separation y DeviceN a través de su espacio base.
declare(strict_types=1);

final class EspacioColor {
    /**
     * $t: Gray, RGB, CMYK, Lab, Indexed, Tinta (Separation y DeviceN) o Pattern; $n: componentes.
     * $base: espacio base o alternativo; $dato: paleta (Indexed), función (Tinta) o parámetros (Lab).
     */
    public function __construct(public string $t, public int $n, public ?EspacioColor $base = null, public mixed $dato = null, public int $max = 0) {}

    private static array $dev = [];

    public static function dev(string $t): self {
        return self::$dev[$t] ??= new self($t, ['Gray' => 1, 'RGB' => 3, 'CMYK' => 4, 'Pattern' => 0][$t]);
    }

    public static function porComponentes(int $n): self {
        return self::dev($n === 1 ? 'Gray' : ($n === 4 ? 'CMYK' : 'RGB'));
    }

    /** $res: el diccionario /ColorSpace de los recursos, para los nombres. */
    public static function crear(Pdf $pdf, mixed $v, array $res = [], int $prof = 0): self {
        $v = $pdf->res($v);
        if ($prof > 8 || $v === null) return self::dev('Gray');
        if (is_string($v)) {
            switch ($v) {
                case 'DeviceGray': case 'G': case 'CalGray': return self::dev('Gray');
                case 'DeviceRGB': case 'RGB': case 'CalRGB': return self::dev('RGB');
                case 'DeviceCMYK': case 'CMYK': return self::dev('CMYK');
                case 'Pattern': return self::dev('Pattern');
            }
            return isset($res[$v]) ? self::crear($pdf, $res[$v], [], $prof + 1) : self::dev('Gray');
        }
        if (!is_array($v) || !$v) return self::dev('Gray');
        $tipo = $pdf->res($v[0] ?? null);
        switch ($tipo) {
            case 'ICCBased':
                $f = $pdf->res($v[1] ?? null);
                $n = (int)$pdf->get($f, 'N', 3);
                $alt = $pdf->get($f, 'Alternate');
                if (is_array($alt)) { $a = self::crear($pdf, $alt, $res, $prof + 1); if ($a->t === 'Lab' && $a->n === $n) return $a; }
                return self::porComponentes($n);
            case 'Lab':
                $d = $pdf->res($v[1] ?? null);
                $w = array_map(fn($x) => (float)$pdf->res($x), $pdf->get($d, 'WhitePoint', [0.9505, 1.0, 1.089]));
                $r = array_map(fn($x) => (float)$pdf->res($x), $pdf->get($d, 'Range', [-100, 100, -100, 100]));
                return new self('Lab', 3, null, [$w, $r]);
            case 'Indexed': case 'I':
                $b = self::crear($pdf, $v[1] ?? null, $res, $prof + 1);
                $t = $pdf->res($v[3] ?? null);
                $t = $t instanceof Stm ? $pdf->decodificar($t) : ($t instanceof PStr ? $t->s : '');
                $max = max(0, min(255, (int)$pdf->res($v[2] ?? 0)));
                $pal = [];
                $dec = $b->decode(8);
                for ($i = 0; $i <= $max; $i++) {
                    $c = [];
                    for ($k = 0; $k < $b->n; $k++) {
                        $q = ord($t[$i * $b->n + $k] ?? "\0") / 255.0;
                        $c[] = $dec[2 * $k] + $q * ($dec[2 * $k + 1] - $dec[2 * $k]);
                    }
                    $pal[] = $b->rgb($c);
                }
                return new self('Indexed', 1, $b, $pal, $max);
            case 'Separation': case 'DeviceN':
                $n = $tipo === 'Separation' ? 1 : count((array)$pdf->res($v[1] ?? []));
                $nombres = $tipo === 'Separation' ? [$pdf->res($v[1] ?? '')] : array_map(fn($x) => $pdf->res($x), (array)$pdf->res($v[1] ?? []));
                $b = self::crear($pdf, $v[2] ?? null, $res, $prof + 1);
                $solo = $nombres && !array_filter($nombres, fn($x) => $x !== 'None');
                return new self('Tinta', max(1, $n), $b, [Funcion::varias($pdf, $v[3] ?? null), $solo]);
            case 'Pattern':
                return new self('Pattern', 0, isset($v[1]) ? self::crear($pdf, $v[1], $res, $prof + 1) : null);
        }
        return is_string($tipo) ? self::crear($pdf, $tipo, $res, $prof + 1) : self::dev('Gray');
    }

    /** /Decode por defecto de una imagen en este espacio. */
    public function decode(int $bpc): array {
        if ($this->t === 'Indexed') return [0.0, (float)((1 << $bpc) - 1)];
        if ($this->t === 'Lab') return [0.0, 100.0, ...$this->dato[1]];
        $o = [];
        for ($i = 0; $i < $this->n; $i++) { $o[] = 0.0; $o[] = 1.0; }
        return $o;
    }

    public function inicial(): array {
        if ($this->t === 'CMYK') return [0.0, 0.0, 0.0, 1.0];
        if ($this->t === 'Tinta') return array_fill(0, $this->n, 1.0);
        if ($this->t === 'Lab') return [0.0, max(0.0, $this->dato[1][0]), max(0.0, $this->dato[1][2])];
        return array_fill(0, max(1, $this->n), 0.0);
    }

    /** @return array{0:float,1:float,2:float} */
    public function rgb(array $c): array {
        switch ($this->t) {
            case 'Gray': $g = self::u($c[0] ?? 0.0); return [$g, $g, $g];
            case 'RGB': return [self::u($c[0] ?? 0.0), self::u($c[1] ?? 0.0), self::u($c[2] ?? 0.0)];
            case 'CMYK':
                $k = self::u($c[3] ?? 0.0);
                return [1.0 - min(1.0, self::u($c[0] ?? 0.0) + $k), 1.0 - min(1.0, self::u($c[1] ?? 0.0) + $k), 1.0 - min(1.0, self::u($c[2] ?? 0.0) + $k)];
            case 'Indexed':
                $i = max(0, min($this->max, (int)floor(($c[0] ?? 0.0) + 0.5)));
                return $this->dato[$i] ?? [0.0, 0.0, 0.0];
            case 'Tinta':
                return $this->base->rgb(($this->dato[0])(array_map('floatval', array_pad(array_slice($c, 0, $this->n), $this->n, 0.0))));
            case 'Lab': return $this->lab($c);
        }
        return [0.0, 0.0, 0.0];
    }

    private static function u(float $v): float { return $v < 0.0 ? 0.0 : ($v > 1.0 ? 1.0 : $v); }

    private function lab(array $c): array {
        [$w, $r] = $this->dato;
        $L = max(0.0, min(100.0, $c[0] ?? 0.0));
        $a = max($r[0], min($r[1], $c[1] ?? 0.0)); $b = max($r[2], min($r[3], $c[2] ?? 0.0));
        $m = ($L + 16) / 116;
        $g = fn(float $x) => $x >= 6 / 29 ? $x ** 3 : 108 / 841 * ($x - 4 / 29);
        // adaptación de von Kries al blanco D65 de sRGB: basta con usar la proporción respecto al blanco
        $X = 0.95047 * $g($m + $a / 500); $Y = $g($m); $Z = 1.08883 * $g($m - $b / 200);
        $f = fn(float $v) => self::u($v <= 0.0031308 ? 12.92 * $v : 1.055 * $v ** (1 / 2.4) - 0.055);
        return [$f(3.2404542 * $X - 1.5371385 * $Y - 0.4985314 * $Z), $f(-0.9692660 * $X + 1.8760108 * $Y + 0.0415560 * $Z),
            $f(0.0556434 * $X - 0.2040259 * $Y + 1.0572252 * $Z)];
    }

    /** Muestras de una imagen (bytes ya desempaquetados o cadena de 8 bits) a una cadena RGB, con su /Decode. */
    public function convertir(array $v, array $dec, int $bpc): string {
        $n = max(1, $this->n);
        $max = (float)((1 << $bpc) - 1);
        $np = intdiv(count($v), $n);
        $o = [];
        if ($n === 1) {
            $t = [];
            foreach ($v as $x) {
                if (!isset($t[$x])) {
                    $c = $this->rgb([$dec[0] + $x / $max * ($dec[1] - $dec[0])]);
                    $t[$x] = chr((int)($c[0] * 255 + 0.5)) . chr((int)($c[1] * 255 + 0.5)) . chr((int)($c[2] * 255 + 0.5));
                }
                $o[] = $t[$x];
            }
            return implode('', $o);
        }
        $memo = [];
        for ($i = 0, $p = 0; $i < $np; $i++, $p += $n) {
            $k = $v[$p];
            for ($j = 1; $j < $n; $j++) $k = ($k << 16) ^ $v[$p + $j] ^ ($k >> 47);
            if ($n > 4 || !isset($memo[$k])) {
                $c = [];
                for ($j = 0; $j < $n; $j++) $c[] = $dec[2 * $j] + $v[$p + $j] / $max * ($dec[2 * $j + 1] - $dec[2 * $j]);
                $c = $this->rgb($c);
                $x = chr((int)($c[0] * 255 + 0.5)) . chr((int)($c[1] * 255 + 0.5)) . chr((int)($c[2] * 255 + 0.5));
                if (count($memo) > 100000) $memo = [];
                $memo[$k] = $x;
                $o[] = $x;
            } else $o[] = $memo[$k];
        }
        return implode('', $o);
    }
}
