<?php
// Churro: patrones de mosaico. Cada patrón se dibuja una vez en una textura de la resolución que pide el
// dispositivo (con memoria por patrón y resolución) y se repite muestreándola. Cuando la celda mide menos de un
// píxel la textura es de 1x1 y sale el color medio: así los patrones dentro de patrones terminan solos.
declare(strict_types=1);

final class PintorPatron {
    public const SOBRE = 4.0;
    public function __construct(
        public int $num, public Stm $stm, public array $matriz, public array $bbox,
        public float $xstep, public float $ystep, public int $tipoPintura, public ?array $recursos,
    ) {}

    public function pintar(Interp $in, array $e, bool $eo, float $alpha): void {
        $st = $in->st;
        $M = Interp::mul($this->matriz, $in->patronBase);
        $inv = Interp::inv($M);
        if ($inv === null) return;
        $sx = hypot($M[0] * $this->xstep, $M[1] * $this->xstep);
        $sy = hypot($M[2] * $this->ystep, $M[3] * $this->ystep);
        if ($this->tipoPintura !== 1) { $in->avisos['patrón sin color'] = 'patrón sin color no soportado'; return; }
        if (max($sx, $sy) > 1024.0 && $in->patronDirecto($this, $e, $eo, $M, $alpha)) return;
        if (max($sx, $sy) > 2048.0) {
            $in->avisos['patrón enorme'] = 'celda de patrón de más de 2048 px: no se dibuja';
            return;
        }
        $tw = (int)max(1, min(768, ceil($sx * self::SOBRE)));
        $th = (int)max(1, min(768, ceil($sy * self::SOBRE)));
        if ($sx < 1.0) $tw = 1;
        if ($sy < 1.0) $th = 1;
        $tex = $in->patrones->textura($this, $tw, $th);
        $p = new PintorTextura($tex, $inv, $this->bbox[0], $this->bbox[1], $this->xstep, $this->ystep);
        Raster::rellenar($in->L, $e, $eo, $p, $alpha, $st->bm, $st->clip, $st->sm);
    }
}

final class PintorTextura {
    private int $w; private int $h;
    public function __construct(private Capa $t, private array $inv, private float $bx, private float $by, private float $xs, private float $ys) {
        $this->w = $t->w; $this->h = $t->h;
    }
    public function at(int $x, int $y): array {
        $i = $this->inv;
        $px = $x + 0.5; $py = $y + 0.5;
        $u = ($i[0] * $px + $i[2] * $py + $i[4] - $this->bx) / $this->xs;
        $v = ($i[1] * $px + $i[3] * $py + $i[5] - $this->by) / $this->ys;
        $u -= floor($u); $v -= floor($v);
        $w = $this->w; $h = $this->h;
        $t = $this->t;
        if ($w === 1 && $h === 1) {
            $a = $t->A[0];
            return $a > 0 ? [$t->R[0] / $a, $t->G[0] / $a, $t->B[0] / $a, $a] : [0.0, 0.0, 0.0, 0.0];
        }
        $fx = $u * $w - 0.5; $fy = $v * $h - 0.5;
        $x0 = (int)floor($fx); $y0 = (int)floor($fy);
        $ax = $fx - $x0; $ay = $fy - $y0;
        $x1 = ($x0 + 1) % $w; $y1 = ($y0 + 1) % $h;
        $x0 = ($x0 + $w) % $w; $y0 = ($y0 + $h) % $h;
        $a00 = (1 - $ax) * (1 - $ay); $a10 = $ax * (1 - $ay); $a01 = (1 - $ax) * $ay; $a11 = $ax * $ay;
        $i00 = $y0 * $w + $x0; $i10 = $y0 * $w + $x1; $i01 = $y1 * $w + $x0; $i11 = $y1 * $w + $x1;
        $A = $a00 * $t->A[$i00] + $a10 * $t->A[$i10] + $a01 * $t->A[$i01] + $a11 * $t->A[$i11];
        if ($A <= 0.0) return [0.0, 0.0, 0.0, 0.0];
        $r = ($a00 * $t->R[$i00] + $a10 * $t->R[$i10] + $a01 * $t->R[$i01] + $a11 * $t->R[$i11]) / $A;
        $g = ($a00 * $t->G[$i00] + $a10 * $t->G[$i10] + $a01 * $t->G[$i01] + $a11 * $t->G[$i11]) / $A;
        $b = ($a00 * $t->B[$i00] + $a10 * $t->B[$i10] + $a01 * $t->B[$i01] + $a11 * $t->B[$i11]) / $A;
        return [$r, $g, $b, $A];
    }
}

final class Patrones {
    private array $memo = [];
    private int $nivel = 0;
    public function __construct(private Interp $in) {}

    public function crear(string $nombre, array $res): mixed {
        $pdf = $this->in->pdf;
        $ref = $res['Pattern'][$nombre] ?? null;
        $s = $pdf->res($ref);
        if (!$s instanceof Stm) return null;
        if ((int)$pdf->res($s->d['PatternType'] ?? 0) !== 1) return null;
        $nums = fn($a, $def) => is_array($pdf->res($a)) ? array_map(fn($v) => (float)$pdf->res($v), $pdf->res($a)) : $def;
        $m = $nums($s->d['Matrix'] ?? null, [1.0, 0.0, 0.0, 1.0, 0.0, 0.0]);
        $bb = $nums($s->d['BBox'] ?? null, [0.0, 0.0, 1.0, 1.0]);
        $xs = (float)$pdf->res($s->d['XStep'] ?? ($bb[2] - $bb[0]));
        $ys = (float)$pdf->res($s->d['YStep'] ?? ($bb[3] - $bb[1]));
        $r = $pdf->res($s->d['Resources'] ?? null);
        $num = $ref instanceof Ref ? $ref->n : spl_object_id($s);
        return new PintorPatron($num, $s, $m, $bb, $xs, $ys, (int)$pdf->res($s->d['PaintType'] ?? 1), is_array($r) ? $r : null);
    }

    /** Textura del patrón en tw x th píxeles, con el origen del BBox en la esquina (0,0). */
    public function textura(PintorPatron $p, int $tw, int $th): Capa {
        $k = $p->num . ':' . $tw . 'x' . $th;
        if (isset($this->memo[$k])) return $this->memo[$k];
        $in = $this->in;
        $capa = new Capa(0, 0, $tw, $th);
        if ($this->nivel > 80) return $capa;
        $ctm = [$tw / $p->xstep, 0.0, 0.0, $th / $p->ystep, -$p->bbox[0] * $tw / $p->xstep, -$p->bbox[1] * $th / $p->ystep];
        $s = $in->salvar();
        $base0 = $in->patronBase;
        $in->L = $capa;
        $st = new Estado();
        $st->ctm = $ctm;
        $st->clip = new Recorte(0, 0, $tw, $th);
        $in->st = $st;
        $in->patronBase = $ctm;
        $in->limpiar();
        if ($p->recursos !== null) $in->ponerRecursos($p->recursos);
        $this->nivel++;
        $in->correrForma($p->stm);
        $this->nivel--;
        $in->patronBase = $base0;
        $in->restaurar($s);
        return $this->memo[$k] = $capa;
    }
}
