<?php
// Churro: intérprete de contenidos. Caminos, trazos, colores, transparencia, formularios, imágenes y sombreados.
declare(strict_types=1);

final class Estado {
    public array $ctm = [1.0, 0.0, 0.0, 1.0, 0.0, 0.0];
    public mixed $fill = [0.0, 0.0, 0.0];
    public mixed $stroke = [0.0, 0.0, 0.0];
    public int $fcs = 3, $scs = 3;           // componentes del espacio de color actual (0: Pattern)
    public float $ca = 1.0, $CA = 1.0;
    public string $bm = 'Normal';
    public ?array $sm = null;
    public float $lw = 1.0;
    public int $cap = 0, $join = 0;
    public float $miter = 10.0;
    public array $dash = [[], 0.0];
    public Recorte $clip;
    public float $fs = 1.0;
    public float $tz = 1.0;
    public float $leading = 0.0;
    public array $cspace = [];               // espacios de color con nombre usados por cs/CS (nombre del recurso)
}

final class Interp {
    public Capa $L;
    public Estado $st;
    private array $pila = [];
    private array $arr = [];
    private int $enArr = 0;
    private array $est = [];
    private array $res = [];
    // camino en coordenadas de dispositivo
    private array $P = [];
    private array $S = [];
    private array $Cl = [];
    private float $cx = 0.0, $cy = 0.0;
    private ?string $pendClip = null;
    // texto
    private array $tm = [1.0, 0.0, 0.0, 1.0, 0.0, 0.0];
    private array $tlm = [1.0, 0.0, 0.0, 1.0, 0.0, 0.0];
    private int $prof = 0;
    public array $patronBase = [1.0, 0.0, 0.0, 1.0, 0.0, 0.0];
    public int $contador = 0;
    public Patrones $patrones;
    public Capa $Lbase;
    public array $avisos = [];

    public function __construct(public Pdf $pdf) {
        $this->patrones = new Patrones($this);
    }

    // ------------------------------------------------------------------ matrices
    public static function mul(array $m, array $n): array {   // m x n: primero m, luego n
        return [
            $m[0] * $n[0] + $m[1] * $n[2], $m[0] * $n[1] + $m[1] * $n[3],
            $m[2] * $n[0] + $m[3] * $n[2], $m[2] * $n[1] + $m[3] * $n[3],
            $m[4] * $n[0] + $m[5] * $n[2] + $n[4], $m[4] * $n[1] + $m[5] * $n[3] + $n[5],
        ];
    }

    public static function inv(array $m): ?array {
        $det = $m[0] * $m[3] - $m[1] * $m[2];
        if ($det == 0.0 || !is_finite($det)) return null;
        $id = 1.0 / $det;
        return [$m[3] * $id, -$m[1] * $id, -$m[2] * $id, $m[0] * $id,
            ($m[2] * $m[5] - $m[3] * $m[4]) * $id, ($m[1] * $m[4] - $m[0] * $m[5]) * $id];
    }

    private function nums(mixed $a): array {
        return array_map(fn($v) => (float)$this->pdf->res($v), is_array($a) ? $a : []);
    }

    // ------------------------------------------------------------------ página
    public function pagina(array $pg, array $her, Capa $L, array $ctm): void {
        $this->L = $L;
        $st = new Estado();
        $st->ctm = $ctm;
        $st->clip = new Recorte($L->x0, $L->y0, $L->x0 + $L->w, $L->y0 + $L->h);
        $this->st = $st;
        $this->patronBase = $ctm;
        $res = $this->pdf->res($her['Resources'] ?? null);
        $this->res = is_array($res) ? $res : [];
        $c = $this->pdf->res($pg['Contents'] ?? null);
        if ($c === null) return;
        $lista = $c instanceof Stm ? [$c] : array_map(fn($r) => $this->pdf->res($r), $c);
        $this->flujos($lista);
    }

    /** Ejecuta varios streams de contenido, con la pila de operandos compartida. */
    public function flujos(array $lista): void {
        $this->pila = [];
        foreach ($lista as $s) {
            if ($s instanceof Stm) $this->correr($this->pdf->trozos($s));
        }
    }

    // ------------------------------------------------------------------ léxico y bucle principal
    private const RE = '/\((?:[^()\\\\]++|\\\\.|\((?:[^()\\\\]++|\\\\.)*+\))*+\)|<<|>>|<[0-9A-Fa-f\s]*+>|\[|\]|\/[^\s()<>\[\]{}\/%]*+|%[^\r\n]*+|[^\s()<>\[\]{}\/%]++/s';

    private function correr(iterable $trozos): void {
        $resto = '';
        foreach ($trozos as $ch) {
            $buf = $resto . $ch;
            $resto = '';
            $cut = strrpos($buf, "\n");
            $intentos = 0;
            while ($cut !== false && $intentos++ < 6) {
                $pre = substr($buf, 0, $cut);
                if (substr_count($pre, '(') === substr_count($pre, ')')) break;
                $cut = strrpos($buf, "\n", -(strlen($buf) - $cut + 1));
            }
            if ($cut === false || $intentos > 6) { $resto = $buf; continue; }
            $resto = substr($buf, $cut);
            $this->ejecutar(substr($buf, 0, $cut));
        }
        if ($resto !== '') $this->ejecutar($resto);
    }

    private function ejecutar(string $cod): void {
        preg_match_all(self::RE, $cod, $m);
        $s = &$this->pila;
        $arr = $this->arr;
        $enArr = $this->enArr;
        foreach ($m[0] as $t) {
            if (is_numeric($t)) {
                if ($enArr) $arr[$enArr - 1][] = (float)$t; else $s[] = (float)$t;
                continue;
            }
            $c = $t[0];
            if ($c === '/') {
                $v = substr($t, 1);
                if ($enArr) $arr[$enArr - 1][] = $v; else $s[] = $v;
                continue;
            }
            if ($c === '[') { $arr[$enArr++] = []; continue; }
            if ($c === ']') {
                if ($enArr) { $a = array_pop($arr); $enArr--; if ($enArr) $arr[$enArr - 1][] = $a; else $s[] = $a; }
                continue;
            }
            if ($c === '(') {
                $p = 0;
                $v = new PStr($this->desescapar($t));
                if ($enArr) $arr[$enArr - 1][] = $v; else $s[] = $v;
                continue;
            }
            if ($c === '<') {
                if ($t === '<<' || $t === '>>') { if ($t === '>>') $s[] = null; continue; }
                $h = preg_replace('/\s+/', '', substr($t, 1, -1));
                if (strlen($h) & 1) $h .= '0';
                $v = new PStr((string)hex2bin($h));
                if ($enArr) $arr[$enArr - 1][] = $v; else $s[] = $v;
                continue;
            }
            if ($c === '%') continue;
            $this->op($t, $s);
            $s = [];
        }
        $this->arr = $arr;
        $this->enArr = $enArr;
    }

    private function desescapar(string $t): string {
        $p = 0;
        $x = $t;
        return (function () use ($x) {
            $n = strlen($x) - 1;
            $o = '';
            for ($i = 1; $i < $n; $i++) {
                $c = $x[$i];
                if ($c !== '\\') { $o .= $c; continue; }
                $e = $x[++$i] ?? '';
                switch ($e) {
                    case 'n': $o .= "\n"; break;
                    case 'r': $o .= "\r"; break;
                    case 't': $o .= "\t"; break;
                    case 'b': $o .= "\x08"; break;
                    case 'f': $o .= "\x0c"; break;
                    case "\n": break;
                    default:
                        if ($e >= '0' && $e <= '7') {
                            $v = (int)$e;
                            for ($k = 0; $k < 2 && $i + 1 < $n && $x[$i + 1] >= '0' && $x[$i + 1] <= '7'; $k++) $v = $v * 8 + (int)$x[++$i];
                            $o .= chr($v & 255);
                        } else $o .= $e;
                }
            }
            return $o;
        })();
    }

    // ------------------------------------------------------------------ operadores
    private function op(string $t, array $s): void {
        $st = $this->st;
        switch ($t) {
            case 'q': $this->est[] = clone $st; return;
            case 'Q':
                if ($this->est) { $this->st = array_pop($this->est); }
                return;
            case 'cm':
                if (count($s) >= 6) $st->ctm = self::mul(array_slice($s, -6), $st->ctm);
                return;
            case 'w': $st->lw = (float)($s[0] ?? 1); return;
            case 'J': $st->cap = (int)($s[0] ?? 0); return;
            case 'j': $st->join = (int)($s[0] ?? 0); return;
            case 'M': $st->miter = (float)($s[0] ?? 10); return;
            case 'd':
                $a = $s[0] ?? [];
                $st->dash = [is_array($a) ? array_map('floatval', $a) : [], (float)($s[1] ?? 0)];
                return;
            case 'gs': $this->gs((string)($s[0] ?? '')); return;
            // ---- camino
            case 'm':
                $this->nuevoSub($s[0], $s[1]);
                return;
            case 'l':
                if (!$this->S) { $this->nuevoSub($s[0], $s[1]); return; }
                [$x, $y] = $this->dev($s[0], $s[1]);
                $this->P[] = $x; $this->P[] = $y; $this->cx = $x; $this->cy = $y;
                return;
            case 'c':
                if (!$this->S) $this->nuevoSub($s[0], $s[1]);
                [$x1, $y1] = $this->dev($s[0], $s[1]);
                [$x2, $y2] = $this->dev($s[2], $s[3]);
                [$x3, $y3] = $this->dev($s[4], $s[5]);
                Raster::cubica($this->P, $this->cx, $this->cy, $x1, $y1, $x2, $y2, $x3, $y3);
                $this->cx = $x3; $this->cy = $y3;
                return;
            case 'v':
                [$x2, $y2] = $this->dev($s[0], $s[1]);
                [$x3, $y3] = $this->dev($s[2], $s[3]);
                Raster::cubica($this->P, $this->cx, $this->cy, $this->cx, $this->cy, $x2, $y2, $x3, $y3);
                $this->cx = $x3; $this->cy = $y3;
                return;
            case 'y':
                [$x1, $y1] = $this->dev($s[0], $s[1]);
                [$x3, $y3] = $this->dev($s[2], $s[3]);
                Raster::cubica($this->P, $this->cx, $this->cy, $x1, $y1, $x3, $y3, $x3, $y3);
                $this->cx = $x3; $this->cy = $y3;
                return;
            case 'h':
                if ($this->S) {
                    $i = count($this->S) - 1;
                    $this->Cl[$i] = true;
                    $a = $this->S[$i];
                    $this->cx = $this->P[$a]; $this->cy = $this->P[$a + 1];
                }
                return;
            case 're':
                [$x, $y, $w, $h] = $s;
                $c = $st->ctm;
                $x2 = $x + $w; $y2 = $y + $h;
                $this->S[] = count($this->P);
                $this->Cl[] = true;
                $a = $c[0]; $b = $c[1]; $cc = $c[2]; $d = $c[3]; $e = $c[4]; $f = $c[5];
                array_push($this->P,
                    $a * $x + $cc * $y + $e, $b * $x + $d * $y + $f,
                    $a * $x2 + $cc * $y + $e, $b * $x2 + $d * $y + $f,
                    $a * $x2 + $cc * $y2 + $e, $b * $x2 + $d * $y2 + $f,
                    $a * $x + $cc * $y2 + $e, $b * $x + $d * $y2 + $f);
                $this->cx = $this->P[count($this->P) - 8]; $this->cy = $this->P[count($this->P) - 7];
                return;
            case 'S': $this->trazar(); $this->fin(); return;
            case 's': if ($this->S) $this->Cl[count($this->S) - 1] = true; $this->trazar(); $this->fin(); return;
            case 'f': case 'F': $this->rellenar(false); $this->fin(); return;
            case 'f*': $this->rellenar(true); $this->fin(); return;
            case 'B': $this->rellenar(false); $this->trazar(); $this->fin(); return;
            case 'B*': $this->rellenar(true); $this->trazar(); $this->fin(); return;
            case 'b': if ($this->S) $this->Cl[count($this->S) - 1] = true; $this->rellenar(false); $this->trazar(); $this->fin(); return;
            case 'b*': if ($this->S) $this->Cl[count($this->S) - 1] = true; $this->rellenar(true); $this->trazar(); $this->fin(); return;
            case 'n': $this->fin(); return;
            case 'W': $this->pendClip = 'nz'; return;
            case 'W*': $this->pendClip = 'eo'; return;
            // ---- color
            case 'g': $st->fill = [$s[0], $s[0], $s[0]]; $st->fcs = 1; return;
            case 'G': $st->stroke = [$s[0], $s[0], $s[0]]; $st->scs = 1; return;
            case 'rg': $st->fill = [$s[0], $s[1], $s[2]]; $st->fcs = 3; return;
            case 'RG': $st->stroke = [$s[0], $s[1], $s[2]]; $st->scs = 3; return;
            case 'k': $st->fill = self::cmyk($s); $st->fcs = 4; return;
            case 'K': $st->stroke = self::cmyk($s); $st->scs = 4; return;
            case 'cs': $st->fcs = $this->espacio((string)($s[0] ?? '')); if ($st->fcs) $st->fill = $st->fcs === 4 ? [0.0, 0.0, 0.0] : array_fill(0, 3, 0.0); return;
            case 'CS': $st->scs = $this->espacio((string)($s[0] ?? '')); if ($st->scs) $st->stroke = array_fill(0, 3, 0.0); return;
            case 'sc': case 'scn': $st->fill = $this->color($s, $st->fcs, $st->fill); return;
            case 'SC': case 'SCN': $st->stroke = $this->color($s, $st->scs, $st->stroke); return;
            // ---- texto
            case 'BT': $this->tm = $this->tlm = [1.0, 0.0, 0.0, 1.0, 0.0, 0.0]; return;
            case 'ET': return;
            case 'Tf': $st->fs = (float)($s[1] ?? 1); return;
            case 'Tz': $st->tz = (float)($s[0] ?? 100) / 100; return;
            case 'TL': $st->leading = (float)($s[0] ?? 0); return;
            case 'Td': $this->tlm = self::mul([1.0, 0.0, 0.0, 1.0, (float)$s[0], (float)$s[1]], $this->tlm); $this->tm = $this->tlm; return;
            case 'TD': $st->leading = -(float)$s[1]; $this->tlm = self::mul([1.0, 0.0, 0.0, 1.0, (float)$s[0], (float)$s[1]], $this->tlm); $this->tm = $this->tlm; return;
            case 'Tm': $this->tm = $this->tlm = array_map('floatval', array_slice($s, -6)); return;
            case 'T*': $this->tlm = self::mul([1.0, 0.0, 0.0, 1.0, 0.0, -$st->leading], $this->tlm); $this->tm = $this->tlm; return;
            case 'Tj': case "'": case '"':
                if ($t !== 'Tj') { $this->tlm = self::mul([1.0, 0.0, 0.0, 1.0, 0.0, -$st->leading], $this->tlm); $this->tm = $this->tlm; }
                $x = end($s);
                if ($x instanceof PStr) $this->texto(strlen($x->s));
                return;
            case 'TJ':
                $n = 0; $ajuste = 0.0;
                foreach ($s[0] ?? [] as $x) {
                    if ($x instanceof PStr) $n += strlen($x->s); elseif (is_float($x)) $ajuste -= $x / 1000;
                }
                $this->texto($n, $ajuste);
                return;
            // ---- objetos
            case 'sh': $this->sombrear((string)($s[0] ?? '')); return;
            case 'Do': $this->hacer((string)($s[0] ?? '')); return;
            case 'BI': return;
        }
    }

    private function dev(float $x, float $y): array {
        $c = $this->st->ctm;
        return [$c[0] * $x + $c[2] * $y + $c[4], $c[1] * $x + $c[3] * $y + $c[5]];
    }

    private function nuevoSub(float $x, float $y): void {
        [$dx, $dy] = $this->dev($x, $y);
        $this->S[] = count($this->P);
        $this->Cl[] = false;
        $this->P[] = $dx; $this->P[] = $dy;
        $this->cx = $dx; $this->cy = $dy;
    }

    private function fin(): void {
        if ($this->pendClip !== null && $this->S) $this->recortar($this->pendClip === 'eo');
        $this->pendClip = null;
        $this->P = []; $this->S = []; $this->Cl = [];
    }

    private static function cmyk(array $s): array {
        [$c, $m, $y, $k] = $s + [0, 0, 0, 0];
        return [(1 - min(1, $c + $k)), (1 - min(1, $m + $k)), (1 - min(1, $y + $k))];
    }

    private function espacio(string $nombre): int {
        switch ($nombre) {
            case 'DeviceGray': case 'G': case 'CalGray': return 1;
            case 'DeviceRGB': case 'RGB': case 'CalRGB': return 3;
            case 'DeviceCMYK': case 'CMYK': return 4;
            case 'Pattern': return 0;
        }
        $cs = $this->pdf->res($this->res['ColorSpace'][$nombre] ?? null);
        if (is_array($cs) && $cs) {
            $tipo = $this->pdf->res($cs[0]);
            if ($tipo === 'ICCBased') { $f = $this->pdf->res($cs[1]); return (int)$this->pdf->get($f, 'N', 3); }
            if ($tipo === 'Pattern') return 0;
            if ($tipo === 'CalRGB') return 3;
            if ($tipo === 'CalGray') return 1;
        }
        if (is_string($cs)) return $this->espacio($cs);
        return 3;
    }

    private function color(array $s, int $n, mixed $actual): mixed {
        if ($n === 0) {
            $nombre = end($s);
            if (is_string($nombre)) {
                $p = $this->patrones->crear($nombre, $this->res);
                if ($p !== null) return $p;
            }
            return $actual;
        }
        $v = array_values(array_filter($s, 'is_float'));
        if ($n === 1) return [$v[0] ?? 0.0, $v[0] ?? 0.0, $v[0] ?? 0.0];
        if ($n === 4) return self::cmyk($v);
        return [$v[0] ?? 0.0, $v[1] ?? 0.0, $v[2] ?? 0.0];
    }

    // ------------------------------------------------------------------ estado gráfico
    private function gs(string $nombre): void {
        $d = $this->pdf->res($this->res['ExtGState'][$nombre] ?? null);
        if (!is_array($d)) return;
        $st = $this->st;
        foreach ($d as $k => $v) {
            $v = $this->pdf->res($v);
            switch ($k) {
                case 'LW': $st->lw = (float)$v; break;
                case 'LC': $st->cap = (int)$v; break;
                case 'LJ': $st->join = (int)$v; break;
                case 'ML': $st->miter = (float)$v; break;
                case 'D': $st->dash = [$this->nums($this->pdf->res($v[0] ?? [])), (float)$this->pdf->res($v[1] ?? 0)]; break;
                case 'CA': $st->CA = (float)$v; break;
                case 'ca': $st->ca = (float)$v; break;
                case 'BM': $st->bm = is_array($v) ? (string)$this->pdf->res($v[0]) : (string)$v; if ($st->bm === 'Compatible') $st->bm = 'Normal'; break;
                case 'SMask': $st->sm = is_array($v) ? $this->mascaraSuave($v) : null; break;
            }
        }
    }

    /** Evalúa una soft mask de luminosidad en el espacio actual: ventana de la capa con el valor de cada píxel. */
    private function mascaraSuave(array $d): ?array {
        if ((string)$this->pdf->res($d['S'] ?? '') !== 'Luminosity') return null;
        $g = $this->pdf->res($d['G'] ?? null);
        if (!$g instanceof Stm) return null;
        $st = $this->st;
        $rc = $st->clip;
        $capa = $this->formaACapa($g, $st->ctm, $rc);
        if ($capa === null) return [0, 0, 0, 0, [], 0.0];
        $n = $capa->w * $capa->h;
        $o = array_fill(0, $n, 0.0);
        for ($i = 0; $i < $n; $i++) $o[$i] = 0.3 * $capa->R[$i] + 0.59 * $capa->G[$i] + 0.11 * $capa->B[$i];
        return [$capa->x0, $capa->y0, $capa->w, $capa->h, $o, 0.0];
    }

    // ------------------------------------------------------------------ recorte
    private function ejesAlineados(): ?array {
        if (count($this->S) !== 1) return null;
        $n = intdiv(count($this->P), 2);
        if ($n === 5 && $this->P[0] == $this->P[8] && $this->P[1] == $this->P[9]) $n = 4;
        if ($n !== 4) return null;
        $p = $this->P;
        $ok = (abs($p[0] - $p[2]) < 1e-6 && abs($p[3] - $p[5]) < 1e-6 && abs($p[4] - $p[6]) < 1e-6 && abs($p[7] - $p[1]) < 1e-6)
            || (abs($p[1] - $p[3]) < 1e-6 && abs($p[2] - $p[4]) < 1e-6 && abs($p[5] - $p[7]) < 1e-6 && abs($p[6] - $p[0]) < 1e-6);
        if (!$ok) return null;
        return [min($p[0], $p[2], $p[4], $p[6]), min($p[1], $p[3], $p[5], $p[7]), max($p[0], $p[2], $p[4], $p[6]), max($p[1], $p[3], $p[5], $p[7])];
    }


    /** Trazo de más de un millón de píxeles de ancho (celdas de patrón enormes): ¿queda todo lejos de la ventana? */
    private function trazoLejano(array $pts, float $w): bool {
        $rc = $this->st->clip;
        $X0 = (float)max($rc->x0, $this->L->x0); $Y0 = (float)max($rc->y0, $this->L->y0);
        $X1 = (float)min($rc->x1, $this->L->x0 + $this->L->w); $Y1 = (float)min($rc->y1, $this->L->y0 + $this->L->h);
        $m = $w * 5.5 + 8.0; // medio ancho, con holgura para las puntas de las uniones en inglete
        $n = intdiv(count($pts), 2);
        for ($i = 0; $i < $n; $i++) {
            $ax = $pts[2 * $i]; $ay = $pts[2 * $i + 1];
            $j = $i + 1 < $n ? $i + 1 : $i;
            $bx = $pts[2 * $j]; $by = $pts[2 * $j + 1];
            if (min($ax, $bx) > $X1 + $m || max($ax, $bx) < $X0 - $m || min($ay, $by) > $Y1 + $m || max($ay, $by) < $Y0 - $m) continue;
            // el segmento pasa a menos de $m de la ventana: no es lejano (comprobación conservadora por las esquinas)
            $dx = $bx - $ax; $dy = $by - $ay;
            $len = hypot($dx, $dy);
            if ($len == 0.0) return false;
            $mn = INF; $mx = -INF;
            foreach ([[$X0, $Y0], [$X1, $Y0], [$X1, $Y1], [$X0, $Y1]] as [$cx, $cy]) {
                $d = ($dx * ($cy - $ay) - $dy * ($cx - $ax)) / $len;
                if ($d < $mn) $mn = $d;
                if ($d > $mx) $mx = $d;
            }
            if (($mn <= 0.0 && $mx >= 0.0) || min(abs($mn), abs($mx)) <= $m) return false;
        }
        return true;
    }

    /**
     * Patrón de celda enorme (más de ~1000 px): en vez de una textura, el contenido de las pocas teselas que toca
     * la ventana se dibuja directamente sobre la capa, recortado por el relleno. Las coordenadas de la celda
     * son relativas a su origen, así que no se pierde precisión aunque midan 1e21 px.
     * Solo vale para relleno opaco en modo Normal; devuelve false si no puede (y se usa la textura).
     */
    public function patronDirecto(PintorPatron $p, array $e, bool $eo, array $M, float $alpha): bool {
        $st = $this->st;
        if ($st->bm !== 'Normal' || $alpha < 0.999 || $st->sm !== null || $p->xstep <= 0.0 || $p->ystep <= 0.0 || $this->prof > 60) return false;
        $inv = self::inv($M);
        if ($inv === null) return false;
        [$bx0, $by0, $bx1, $by1] = Raster::caja($e);
        $rc = $st->clip;
        $x0 = max((int)floor($bx0), $rc->x0, $this->L->x0); $y0 = max((int)floor($by0), $rc->y0, $this->L->y0);
        $x1 = min((int)ceil($bx1), $rc->x1, $this->L->x0 + $this->L->w); $y1 = min((int)ceil($by1), $rc->y1, $this->L->y0 + $this->L->h);
        if ($x1 <= $x0 || $y1 <= $y0) return true;
        $rf = $this->recorteRelleno($e, $eo, new Recorte($x0, $y0, $x1, $y1, $rc->m, $rc->mx0, $rc->my0, $rc->mw));
        if ($rf->vacio()) return true;
        $cx0 = $rf->x0; $cy0 = $rf->y0; $cx1 = $rf->x1; $cy1 = $rf->y1;
        $esq = [[$cx0, $cy0], [$cx1, $cy0], [$cx1, $cy1], [$cx0, $cy1]];
        $umin = $vmin = INF; $umax = $vmax = -INF;
        foreach ($esq as [$x, $y]) {
            $u = $inv[0] * $x + $inv[2] * $y + $inv[4]; $v = $inv[1] * $x + $inv[3] * $y + $inv[5];
            $umin = min($umin, $u); $umax = max($umax, $u); $vmin = min($vmin, $v); $vmax = max($vmax, $v);
        }
        $bb = $p->bbox; $xs = $p->xstep; $ys = $p->ystep;
        $i0 = (int)floor(($umin - $bb[2]) / $xs); $i1 = (int)ceil(($umax - $bb[0]) / $xs);
        $j0 = (int)floor(($vmin - $bb[3]) / $ys); $j1 = (int)ceil(($vmax - $bb[1]) / $ys);
        if (($i1 - $i0 + 1) * ($j1 - $j0 + 1) > 64) return false;
        $s = $this->salvar();
        $base0 = $this->patronBase;
        $this->prof++;
        for ($j = $j0; $j <= $j1; $j++) {
            for ($i = $i0; $i <= $i1; $i++) {
                $Mt = self::mul([1.0, 0.0, 0.0, 1.0, $i * $xs, $j * $ys], $M);
                $it = self::inv($Mt);
                if ($it === null) continue;
                // la ventana, en el espacio del patrón: ¿dentro del BBox, fuera o cortándolo?
                $eps = 2.0 / sqrt(abs($Mt[0] * $Mt[3] - $Mt[1] * $Mt[2]));
                $dentro = true; $fuera = [true, true, true, true];
                foreach ($esq as [$x, $y]) {
                    $u = $it[0] * $x + $it[2] * $y + $it[4]; $v = $it[1] * $x + $it[3] * $y + $it[5];
                    if ($u < $bb[0] + $eps || $u > $bb[2] - $eps || $v < $bb[1] + $eps || $v > $bb[3] - $eps) $dentro = false;
                    if ($u >= $bb[0]) $fuera[0] = false;
                    if ($u <= $bb[2]) $fuera[1] = false;
                    if ($v >= $bb[1]) $fuera[2] = false;
                    if ($v <= $bb[3]) $fuera[3] = false;
                }
                if ($fuera[0] || $fuera[1] || $fuera[2] || $fuera[3]) continue;
                if ($dentro) { $rct = $rf; }
                else {
                    [$pts, $e2] = $this->aristasCaja($Mt, $bb);
                    $rct = $this->recorteCaja($pts, $e2, $rf);
                    if ($rct->vacio()) continue;
                }
                $n = new Estado();
                $n->ctm = $Mt;
                $n->clip = $rct;
                $this->st = $n;
                $this->patronBase = $Mt;
                $this->limpiar();
                if ($p->recursos !== null) $this->ponerRecursos($p->recursos);
                $this->flujos([$p->stm]);
            }
        }
        $this->prof--;
        $this->restaurar($s);
        $this->patronBase = $base0;
        return true;
    }

    /** Recorte que deja pasar la forma de relleno $e dentro de la ventana $rc; con un rectángulo grande no calcula máscara. */
    private function recorteRelleno(array $e, bool $eo, Recorte $rc): Recorte {
        if (count($e) !== 16) return $this->recorteDeAristas($e, $eo, $rc);
        $pts = [$e[0], $e[1], $e[2], $e[3], $e[6], $e[7], $e[10], $e[11]];
        $area = 0.0;
        for ($k = 0; $k < 4; $k++) { $l = ($k + 1) % 4; $area += $pts[2 * $k] * $pts[2 * $l + 1] - $pts[2 * $l] * $pts[2 * $k + 1]; }
        $o = $area >= 0 ? 1.0 : -1.0;
        $esq = [[$rc->x0, $rc->y0], [$rc->x1, $rc->y0], [$rc->x1, $rc->y1], [$rc->x0, $rc->y1]];
        $todoDentro = true;
        for ($k = 0; $k < 4; $k++) {
            $l = ($k + 1) % 4;
            $dx = $pts[2 * $l] - $pts[2 * $k]; $dy = $pts[2 * $l + 1] - $pts[2 * $k + 1];
            $len = hypot($dx, $dy);
            if ($len == 0.0) return $this->recorteDeAristas($e, $eo, $rc);
            $dentro = 0; $fuera = 0;
            foreach ($esq as [$cx, $cy]) {
                $d = $o * ($dx * ($cy - $pts[2 * $k + 1]) - $dy * ($cx - $pts[2 * $k])) / $len;
                if ($d >= 2.0) $dentro++;
                elseif ($d <= -2.0) $fuera++;
            }
            if ($fuera === 4) return new Recorte(0, 0, 0, 0); // la ventana entera queda fuera de este lado
            if ($dentro < 4) $todoDentro = false;
        }
        if ($todoDentro) return $rc;
        return $this->recorteCaja($pts, $e, $rc);
    }

    /** Entero más cercano, acotado a ±1e9 (un (int) fuera de rango no está definido). */
    public static function ent(float $v): int {
        return (int)floor(($v < -1e9 ? -1e9 : ($v > 1e9 ? 1e9 : $v)) + 0.5);
    }

    private function recortar(bool $eo): void {
        $st = $this->st;
        $rc = $st->clip;
        $r = $this->ejesAlineados();
        if ($r !== null) {
            $nx0 = self::ent($r[0]); $ny0 = self::ent($r[1]); $nx1 = self::ent($r[2]); $ny1 = self::ent($r[3]);
            $st->clip = new Recorte(max($rc->x0, $nx0), max($rc->y0, $ny0), min($rc->x1, $nx1), min($rc->y1, $ny1), $rc->m, $rc->mx0, $rc->my0, $rc->mw);
            return;
        }
        $e = Raster::aristas($this->P, $this->S);
        $st->clip = $this->recorteDeAristas($e, $eo, $rc);
    }

    public function recorteDeAristas(array $e, bool $eo, Recorte $rc): Recorte {
        if (!$e) return new Recorte(0, 0, 0, 0);
        [$bx0, $by0, $bx1, $by1] = Raster::caja($e);
        $x0 = max((int)floor($bx0), $rc->x0); $y0 = max((int)floor($by0), $rc->y0);
        $x1 = min((int)ceil($bx1), $rc->x1); $y1 = min((int)ceil($by1), $rc->y1);
        if ($x1 <= $x0 || $y1 <= $y0) return new Recorte(0, 0, 0, 0);
        $bw = $x1 - $x0; $bh = $y1 - $y0;
        [$a, $rmin, $rmax] = Raster::acumular($e, $x0, $y0, $bw, $bh);
        $m = array_fill(0, $bw * $bh, 0.0);
        $stride = $bw + 2;
        for ($y = 0; $y < $bh; $y++) {
            $lo = $rmin[$y]; $hi = min($rmax[$y], $bw - 1);
            if ($rmax[$y] < 0) continue;
            $acc = 0.0;
            for ($x = $lo; $x <= $hi; $x++) {
                $acc += $a[$y * $stride + $x];
                $c = abs($acc);
                if ($eo) { $c = fmod($c, 2.0); if ($c > 1.0) $c = 2.0 - $c; } elseif ($c > 1.0) $c = 1.0;
                $v = $c;
                if ($rc->m !== null) $v *= $rc->m[($y0 + $y - $rc->my0) * $rc->mw + $x0 + $x - $rc->mx0];
                $m[$y * $bw + $x] = $v;
            }
        }
        return new Recorte($x0, $y0, $x1, $y1, $m, $x0, $y0, $bw);
    }

    // ------------------------------------------------------------------ pintar caminos
    private function pintorDe(mixed $c): mixed {
        return $c;
    }

    private function rellenar(bool $eo): void {
        if (!$this->S) return;
        $st = $this->st;
        $e = Raster::aristas($this->P, $this->S);
        $this->contador += intdiv(count($e), 4);
        if (count($e) > 4000000) $e = $this->repartir($e);
        $this->rellenarAristas($e, $eo, $st->fill, $st->ca);
    }

    private function repartir(array $e): array { return $e; }

    public function rellenarAristas(array $e, bool $eo, mixed $color, float $alpha): void {
        $st = $this->st;
        if ($color instanceof PintorPatron) {
            $color->pintar($this, $e, $eo, $alpha);
            return;
        }
        Raster::rellenar($this->L, $e, $eo, $color, $alpha, $st->bm, $st->clip, $st->sm);
    }

    private function trazar(): void {
        if (!$this->S) return;
        $st = $this->st;
        $c = $st->ctm;
        $escala = sqrt(abs($c[0] * $c[3] - $c[1] * $c[2]));
        $w = $st->lw * $escala;
        if ($w < 1e-9 && $st->lw == 0.0) $w = 1.0;
        $alpha = $st->CA;
        $dash = $st->dash;
        $usaGuiones = false;
        $per = 0.0;
        if ($dash[0] && array_sum($dash[0]) > 0) {
            $pat = $dash[0];
            if (count($pat) & 1) $pat = array_merge($pat, $pat);
            $per = array_sum($pat);
            $perDev = $per * $escala;
            $on = 0.0;
            foreach ($pat as $i => $v) if (($i & 1) === 0) $on += $v;
            // Con un periodo mucho menor que un píxel, lo que se ve es la proporción de guion y hueco.
            if ($perDev < 0.25) {
                $alpha *= $on / $per;
            } else {
                $usaGuiones = true;
            }
        }
        $np = count($this->P);
        $ns = count($this->S);
        $e = [];
        for ($s = 0; $s < $ns; $s++) {
            $a = $this->S[$s];
            $b = $s + 1 < $ns ? $this->S[$s + 1] : $np;
            $pts = ($b - $a === $np) ? $this->P : array_slice($this->P, $a, $b - $a);
            if (count($pts) < 2) continue;
            if ($w > 1e6 && $this->trazoLejano($pts, $w)) continue;
            if ($usaGuiones) {
                $pd = array_map(fn($v) => $v * $escala, $dash[0]);
                if (count($pd) & 1) $pd = array_merge($pd, $pd);
                $largo = 0.0;
                for ($i = 0; $i + 3 < count($pts); $i += 2) $largo += hypot($pts[$i + 2] - $pts[$i], $pts[$i + 3] - $pts[$i + 1]);
                if ($largo / ($per * $escala) > 200000) {
                    $e0 = [];
                    Raster::trazo($pts, $this->Cl[$s], $w, $st->cap, $st->join, $e0, $st->miter);
                    array_push($e, ...$e0);
                    continue;
                }
                foreach (Raster::guiones($pts, $this->Cl[$s], $pd, $dash[1] * $escala) as $g) {
                    if (count($g) >= 4) Raster::trazo($g, false, $w, $st->cap, $st->join, $e, $st->miter);
                }
            } else {
                Raster::trazo($pts, $this->Cl[$s], $w, $st->cap, $st->join, $e, $st->miter);
            }
        }
        if (!$e) return;
        $this->contador += intdiv(count($e), 4);
        $this->rellenarAristas($e, false, $st->stroke, $alpha);
    }

    // ------------------------------------------------------------------ texto
    /** Sin fuentes: una línea de texto se pinta como su caja, con la densidad de tinta típica de Helvetica. */
    private function texto(int $n, float $ajuste = 0.0): void {
        $st = $this->st;
        if ($n === 0) return;
        $fs = $st->fs;
        $w = ($n * 0.55 + $ajuste) * $fs * $st->tz;
        $m = self::mul($this->tm, $st->ctm);
        $y0 = -0.2 * $fs; $y1 = 0.72 * $fs;
        $q = [];
        foreach ([[0.0, $y0], [$w, $y0], [$w, $y1], [0.0, $y1]] as [$x, $y]) {
            array_push($q, $m[0] * $x + $m[2] * $y + $m[4], $m[1] * $x + $m[3] * $y + $m[5]);
        }
        $e = [$q[0], $q[1], $q[2], $q[3], $q[2], $q[3], $q[4], $q[5], $q[4], $q[5], $q[6], $q[7], $q[6], $q[7], $q[0], $q[1]];
        $c = $st->fill;
        if (is_array($c)) Raster::rellenar($this->L, $e, false, $c, $st->ca * 0.3, $st->bm, $st->clip, $st->sm);
        $this->tm = self::mul([1.0, 0.0, 0.0, 1.0, $w, 0.0], $this->tm);
    }

    // ------------------------------------------------------------------ XObjects
    private function hacer(string $nombre): void {
        $x = $this->pdf->res($this->res['XObject'][$nombre] ?? null);
        if (!$x instanceof Stm) return;
        $sub = $this->pdf->res($x->d['Subtype'] ?? '');
        if ($sub === 'Image') { $this->imagen($x); return; }
        if ($sub === 'Form') $this->forma($x);
    }

    private function cajaForma(Stm $f, array $ctm): array {
        $bb = $this->nums($this->pdf->res($f->d['BBox'] ?? [0, 0, 1000, 1000]));
        $m = $this->nums($this->pdf->res($f->d['Matrix'] ?? [1, 0, 0, 1, 0, 0]));
        $m = count($m) === 6 ? $m : [1.0, 0.0, 0.0, 1.0, 0.0, 0.0];
        $c = self::mul($m, $ctm);
        return [$c, $bb];
    }

    private function aristasCaja(array $c, array $bb): array {
        $pts = [];
        foreach ([[$bb[0], $bb[1]], [$bb[2], $bb[1]], [$bb[2], $bb[3]], [$bb[0], $bb[3]]] as [$x, $y]) {
            array_push($pts, $c[0] * $x + $c[2] * $y + $c[4], $c[1] * $x + $c[3] * $y + $c[5]);
        }
        return [$pts, [$pts[0], $pts[1], $pts[2], $pts[3], $pts[2], $pts[3], $pts[4], $pts[5], $pts[4], $pts[5], $pts[6], $pts[7], $pts[6], $pts[7], $pts[0], $pts[1]]];
    }

    private function forma(Stm $f): void {
        if ($this->prof > 60) return;
        $st = $this->st;
        [$c, $bb] = $this->cajaForma($f, $st->ctm);
        [$pts, $e] = $this->aristasCaja($c, $bb);
        $grupo = $this->pdf->res($f->d['Group'] ?? null);
        $esGrupo = is_array($grupo) && (string)$this->pdf->res($grupo['S'] ?? '') === 'Transparency';
        $rc = $this->recorteCaja($pts, $e, $st->clip);
        if ($rc->vacio()) return;
        if ($esGrupo && ($st->ca < 1.0 || $st->bm !== 'Normal' || $st->sm !== null || true)) {
            $capa = $this->formaACapa($f, $st->ctm, $rc);
            if ($capa === null) return;
            $this->componer($this->L, $capa, $st->ca, $st->bm, $rc, $st->sm);
            return;
        }
        // formulario simple: se ejecuta con el estado actual
        $res0 = $this->res; $est0 = $this->est; $pila0 = $this->pila; $cs = [$this->P, $this->S, $this->Cl];
        $st0 = $this->st;
        $this->st = clone $st;
        $this->st->ctm = $c;
        $this->st->clip = $rc;
        $r = $this->pdf->res($f->d['Resources'] ?? null);
        if (is_array($r)) $this->res = $r;
        $this->est = []; $this->P = []; $this->S = []; $this->Cl = [];
        $this->prof++;
        $this->flujos([$f]);
        $this->prof--;
        [$this->P, $this->S, $this->Cl] = $cs;
        $this->st = $st0; $this->res = $res0; $this->est = $est0; $this->pila = $pila0;
    }

    /** Recorte con la caja del formulario (rectángulo alineado: caja; si no, máscara). */
    private function recorteCaja(array $pts, array $e, Recorte $rc): Recorte {
        $ejes = (abs($pts[0] - $pts[2]) < 1e-6 && abs($pts[3] - $pts[5]) < 1e-6 && abs($pts[4] - $pts[6]) < 1e-6 && abs($pts[7] - $pts[1]) < 1e-6)
            || (abs($pts[1] - $pts[3]) < 1e-6 && abs($pts[2] - $pts[4]) < 1e-6 && abs($pts[5] - $pts[7]) < 1e-6 && abs($pts[6] - $pts[0]) < 1e-6);
        if ($ejes) {
            $x0 = self::ent(min($pts[0], $pts[2], $pts[4], $pts[6])); $y0 = self::ent(min($pts[1], $pts[3], $pts[5], $pts[7]));
            $x1 = self::ent(max($pts[0], $pts[2], $pts[4], $pts[6])); $y1 = self::ent(max($pts[1], $pts[3], $pts[5], $pts[7]));
            return new Recorte(max($rc->x0, $x0), max($rc->y0, $y0), min($rc->x1, $x1), min($rc->y1, $y1), $rc->m, $rc->mx0, $rc->my0, $rc->mw);
        }
        return $this->recorteDeAristas($e, false, $rc);
    }

    /** Dibuja un formulario en una capa transparente nueva (un grupo aislado) sobre la ventana de $rc. */
    public function formaACapa(Stm $f, array $ctm, Recorte $rc): ?Capa {
        if ($this->prof > 60) return null;
        [$c, $bb] = $this->cajaForma($f, $ctm);
        [$pts, $e] = $this->aristasCaja($c, $bb);
        $rc2 = $this->recorteCaja($pts, $e, new Recorte($rc->x0, $rc->y0, $rc->x1, $rc->y1));
        $x0 = max($rc2->x0, $this->L->x0); $y0 = max($rc2->y0, $this->L->y0);
        $x1 = min($rc2->x1, $this->L->x0 + $this->L->w); $y1 = min($rc2->y1, $this->L->y0 + $this->L->h);
        if ($x1 <= $x0 || $y1 <= $y0) return null;
        $capa = new Capa($x0, $y0, $x1 - $x0, $y1 - $y0);
        $L0 = $this->L; $st0 = $this->st; $res0 = $this->res; $est0 = $this->est; $pila0 = $this->pila;
        $cs = [$this->P, $this->S, $this->Cl];
        $this->L = $capa;
        $n = new Estado();
        $n->ctm = $c;
        $n->clip = new Recorte($x0, $y0, $x1, $y1, $rc2->m, $rc2->mx0, $rc2->my0, $rc2->mw);
        $this->st = $n;
        $r = $this->pdf->res($f->d['Resources'] ?? null);
        if (is_array($r)) $this->res = $r;
        $this->est = []; $this->P = []; $this->S = []; $this->Cl = [];
        $this->prof++;
        $this->flujos([$f]);
        $this->prof--;
        [$this->P, $this->S, $this->Cl] = $cs;
        $this->L = $L0; $this->st = $st0; $this->res = $res0; $this->est = $est0; $this->pila = $pila0;
        return $capa;
    }

    /** Compone la capa $g sobre $dst con alfa, modo de fusión, recorte y soft mask. */
    public function componer(Capa $dst, Capa $g, float $alpha, string $bm, Recorte $rc, ?array $sm): void {
        $x0 = max($g->x0, $rc->x0, $dst->x0); $y0 = max($g->y0, $rc->y0, $dst->y0);
        $x1 = min($g->x0 + $g->w, $rc->x1, $dst->x0 + $dst->w); $y1 = min($g->y0 + $g->h, $rc->y1, $dst->y0 + $dst->h);
        $R = &$dst->R; $G = &$dst->G; $B = &$dst->B; $A = &$dst->A;
        for ($y = $y0; $y < $y1; $y++) {
            $fg = ($y - $g->y0) * $g->w - $g->x0;
            $fd = ($y - $dst->y0) * $dst->w - $dst->x0;
            for ($x = $x0; $x < $x1; $x++) {
                $j = $fg + $x;
                $ag = $g->A[$j];
                if ($ag <= 0.0) continue;
                $f = $alpha;
                if ($rc->m !== null) $f *= $rc->m[($y - $rc->my0) * $rc->mw + $x - $rc->mx0];
                if ($sm !== null) {
                    $sx = $x - $sm[0]; $sy = $y - $sm[1];
                    $f *= ($sx >= 0 && $sy >= 0 && $sx < $sm[2] && $sy < $sm[3]) ? $sm[4][$sy * $sm[2] + $sx] : $sm[5];
                }
                if ($f <= 0.0) continue;
                $ia = 1.0 / $ag;
                Raster::mezclar($R, $G, $B, $A, $fd + $x, $g->R[$j] * $ia, $g->G[$j] * $ia, $g->B[$j] * $ia, $ag * $f, $bm);
            }
        }
    }

    // ------------------------------------------------------------------ imágenes
    private function imagen(Stm $im): void {
        $st = $this->st;
        $c = $st->ctm;
        if (abs($c[1]) > 1e-9 * max(1, abs($c[0])) || abs($c[2]) > 1e-9 * max(1, abs($c[3]))) {
            $this->avisos['imagen girada'] = 'imagen girada no soportada';
            return;
        }
        $W = (int)$this->pdf->res($im->d['Width']);
        $H = (int)$this->pdf->res($im->d['Height']);
        $bpc = (int)$this->pdf->res($im->d['BitsPerComponent'] ?? 8);
        $cs = $this->pdf->res($im->d['ColorSpace'] ?? 'DeviceRGB');
        $nc = is_string($cs) ? $this->espacio($cs) : 3;
        if (is_array($cs) && $cs && $this->pdf->res($cs[0]) === 'ICCBased') $nc = (int)$this->pdf->get($this->pdf->res($cs[1]), 'N', 3);
        if ($bpc !== 8 || !in_array($nc, [1, 3], true) || ($im->d['ImageMask'] ?? false)) {
            $this->avisos['imagen'] = 'solo imágenes de 8 bits en gris o RGB';
            return;
        }
        $xa = $c[4]; $xb = $c[4] + $c[0];
        $ya = $c[5] + $c[3]; $yb = $c[5];   // ya: arriba de la imagen en el dispositivo
        $dx0 = min($xa, $xb); $dx1 = max($xa, $xb); $dy0 = min($ya, $yb); $dy1 = max($ya, $yb);
        $flipX = $c[0] < 0; $flipY = $c[3] > 0;
        $rc = $st->clip;
        $ix0 = max((int)floor($dx0 + 0.5), $rc->x0, $this->L->x0); $ix1 = min((int)floor($dx1 + 0.5), $rc->x1, $this->L->x0 + $this->L->w);
        $iy0 = max((int)floor($dy0 + 0.5), $rc->y0, $this->L->y0); $iy1 = min((int)floor($dy1 + 0.5), $rc->y1, $this->L->y0 + $this->L->h);
        if ($ix1 <= $ix0 || $iy1 <= $iy0 || $dx1 <= $dx0 || $dy1 <= $dy0) return;
        $ow = $ix1 - $ix0; $oh = $iy1 - $iy0;
        // Fila y columna de origen de cada píxel de salida (caja de origen del píxel), y muestras por caja
        $sx = $W / ($dx1 - $dx0); $sy = $H / ($dy1 - $dy0);
        $mc = max(1, min(6, (int)floor($sx)));   // muestras por lado en cada caja
        $mf = max(1, min(6, (int)floor($sy)));
        // columnas de origen que se leen en cada píxel de salida
        $cols = [];
        for ($x = 0; $x < $ow; $x++) {
            $a = ($ix0 + $x - $dx0) * $sx; $b = ($ix0 + $x + 1 - $dx0) * $sx;
            if ($flipX) { [$a, $b] = [$W - $b, $W - $a]; }
            $a = max(0.0, $a); $b = min((float)$W, $b);
            $lista = [];
            for ($k = 0; $k < $mc; $k++) $lista[] = min($W - 1, max(0, (int)floor($a + ($k + 0.5) * ($b - $a) / $mc)));
            $cols[] = $lista;
        }
        // filas de origen: cada fila de salida lee $mf filas; se indexan por número de fila de origen
        $pedir = [];   // fila origen => lista de [fila de salida, ranura]
        for ($y = 0; $y < $oh; $y++) {
            $a = ($iy0 + $y - $dy0) * $sy; $b = ($iy0 + $y + 1 - $dy0) * $sy;
            if ($flipY) { [$a, $b] = [$H - $b, $H - $a]; }
            $a = max(0.0, $a); $b = min((float)$H, $b);
            for ($k = 0; $k < $mf; $k++) {
                $fo = min($H - 1, max(0, (int)floor($a + ($k + 0.5) * ($b - $a) / $mf)));
                $pedir[$fo][] = $y;
            }
        }
        $suma = array_fill(0, $ow * $oh * 3, 0.0);
        $cuenta = array_fill(0, $oh, 0);
        $rb = $W * $nc;
        $buf = ''; $ini = 0; $fila = 0;
        $inv = (int)$this->pdf->res($im->d['Decode'][0] ?? 0) === 1;
        foreach ($this->pdf->trozos($im) as $tr) {
            $buf = $ini ? substr($buf, $ini) . $tr : $buf . $tr;
            $ini = 0;
            $disp = strlen($buf);
            while ($disp - $ini >= $rb) {
                if (isset($pedir[$fila])) {
                    $r = substr($buf, $ini, $rb);
                    foreach ($pedir[$fila] as $y) {
                        $cuenta[$y]++;
                        $base = $y * $ow * 3;
                        if ($nc === 3) {
                            for ($x = 0; $x < $ow; $x++) {
                                $o = $base + $x * 3;
                                foreach ($cols[$x] as $cc) {
                                    $q = $cc * 3;
                                    $suma[$o] += ord($r[$q]); $suma[$o + 1] += ord($r[$q + 1]); $suma[$o + 2] += ord($r[$q + 2]);
                                }
                            }
                        } else {
                            for ($x = 0; $x < $ow; $x++) {
                                $o = $base + $x * 3;
                                foreach ($cols[$x] as $cc) { $v = ord($r[$cc]); $suma[$o] += $v; $suma[$o + 1] += $v; $suma[$o + 2] += $v; }
                            }
                        }
                    }
                }
                $ini += $rb;
                $fila++;
                if ($fila >= $H) break 2;
            }
        }
        // componer
        $L = $this->L;
        $R = &$L->R; $G = &$L->G; $B = &$L->B; $A = &$L->A;
        for ($y = 0; $y < $oh; $y++) {
            $nm = $cuenta[$y] * $mc;
            if ($nm === 0) continue;
            $k = 1.0 / ($nm * 255.0);
            $fl = ($iy0 + $y - $L->y0) * $L->w - $L->x0 + $ix0;
            for ($x = 0; $x < $ow; $x++) {
                $o = ($y * $ow + $x) * 3;
                $r = $suma[$o] * $k; $g = $suma[$o + 1] * $k; $b = $suma[$o + 2] * $k;
                if ($inv) { $r = 1 - $r; $g = 1 - $g; $b = 1 - $b; }
                $sa = $st->ca;
                if ($rc->m !== null) $sa *= $rc->m[($iy0 + $y - $rc->my0) * $rc->mw + $ix0 + $x - $rc->mx0];
                if ($st->sm !== null) {
                    $qx = $ix0 + $x - $st->sm[0]; $qy = $iy0 + $y - $st->sm[1];
                    $sa *= ($qx >= 0 && $qy >= 0 && $qx < $st->sm[2] && $qy < $st->sm[3]) ? $st->sm[4][$qy * $st->sm[2] + $qx] : $st->sm[5];
                }
                Raster::mezclar($R, $G, $B, $A, $fl + $x, $r, $g, $b, $sa, $st->bm);
            }
        }
    }

    // ------------------------------------------------------------------ sombreados
    private function sombrear(string $nombre): void {
        $sh = $this->pdf->res($this->res['Shading'][$nombre] ?? null);
        if ($sh === null) return;
        $st = $this->st;
        $malla = $sh instanceof Stm && (int)$this->pdf->res($sh->d['ShadingType'] ?? 0) === 5;
        $p = $malla ? null : $this->pintorSombreado($sh, $st->ctm);
        if ($p === null && !$malla) return;
        $rc = $st->clip;
        $x0 = max($rc->x0, $this->L->x0); $y0 = max($rc->y0, $this->L->y0);
        $x1 = min($rc->x1, $this->L->x0 + $this->L->w); $y1 = min($rc->y1, $this->L->y0 + $this->L->h);
        if ($x1 <= $x0 || $y1 <= $y0) return;
        if ($malla) {
            $csn = $this->pdf->res($sh->d['ColorSpace'] ?? 'DeviceRGB');
            $nc = is_string($csn) ? $this->espacio($csn) : 3;
            $p = Malla::crear($this->pdf, $sh, $st->ctm, $x0, $y0, $x1 - $x0, $y1 - $y0, $nc);
        }
        if ($p instanceof PintorFuncion && $p->coste > 3000 && ($x1 - $x0) * ($y1 - $y0) > 4000 && Paralelo::disponible()) {
            // La función es cara (oraculo): cada núcleo calcula unas filas.
            $w = $x1 - $x0;
            $rows = Paralelo::mapear($y1 - $y0, function (int $i) use ($p, $x0, $y0, $w) {
                $o = [];
                for ($x = 0; $x < $w; $x++) { $q = $p->at($x0 + $x, $y0 + $i); array_push($o, $q[0], $q[1], $q[2], $q[3]); }
                return pack('f*', ...$o);
            });
            $p = new PintorCache($rows, $x0, $y0, $w, $y1 - $y0);
        }
        $e = [$x0, $y0, $x1, $y0, $x1, $y0, $x1, $y1, $x1, $y1, $x0, $y1, $x0, $y1, $x0, $y0];
        Raster::rellenar($this->L, $e, false, $p, $st->ca, $st->bm, $rc, $st->sm);
    }

    public function pintorSombreado(mixed $sh, array $ctm): ?object {
        $d = $sh instanceof Stm ? $sh->d : $sh;
        $tipo = (int)$this->pdf->res($d['ShadingType'] ?? 0);
        $csn = $this->pdf->res($d['ColorSpace'] ?? 'DeviceRGB');
        $nc = is_string($csn) ? $this->espacio($csn) : 3;
        if (is_array($csn) && $csn && $this->pdf->res($csn[0]) === 'ICCBased') $nc = (int)$this->pdf->get($this->pdf->res($csn[1]), 'N', 3);
        if ($tipo === 1 || $tipo === 3 || $tipo === 2) {
            $key = spl_object_id($sh instanceof Stm ? $sh : (object)[]);
            $f = Funcion::crear($this->pdf, $d['Function']);
            if ($tipo === 1) {
                $dom = isset($d['Domain']) ? $this->nums($this->pdf->res($d['Domain'])) : [0.0, 1.0, 0.0, 1.0];
                $mt = isset($d['Matrix']) ? $this->nums($this->pdf->res($d['Matrix'])) : [1.0, 0.0, 0.0, 1.0, 0.0, 0.0];
                $inv = self::inv(self::mul($mt, $ctm));
                if ($inv === null) return null;
                return new PintorFuncion($f[0], $inv, $dom, $nc, $f[3] ?? 0);
            }
            $co = $this->nums($this->pdf->res($d['Coords']));
            $ext = $this->pdf->res($d['Extend'] ?? [false, false]);
            $dom = isset($d['Domain']) ? $this->nums($this->pdf->res($d['Domain'])) : [0.0, 1.0];
            $inv = self::inv($ctm);
            if ($inv === null) return null;
            return new PintorGradiente($f[0], $inv, $tipo, $co, array_map(fn($v) => (bool)$this->pdf->res($v), $ext), $dom, $nc);
        }
        throw new RuntimeException("sombreado de tipo $tipo no soportado: Churro no lo dibuja y prefiere decirlo a entregar una página falsa");
    }

    public function salvar(): array { return [$this->st, $this->est, $this->res, $this->pila, $this->P, $this->S, $this->Cl, $this->L, $this->prof]; }
    public function restaurar(array $s): void { [$this->st, $this->est, $this->res, $this->pila, $this->P, $this->S, $this->Cl, $this->L, $this->prof] = $s; }
    public function recursos(): array { return $this->res; }
    public function ponerRecursos(array $r): void { $this->res = $r; }
    public function limpiar(): void { $this->est = []; $this->P = []; $this->S = []; $this->Cl = []; $this->pila = []; }
    public function correrForma(Stm $f): void { $this->flujos([$f]); }
    public function entrar(): void { $this->prof++; }
    public function salir(): void { $this->prof--; }
}

final class PintorFuncion {
    public function __construct(private $f, private array $inv, private array $dom, private int $nc, public int $coste = 0) {}
    public function at(int $x, int $y): array {
        $px = $x + 0.5; $py = $y + 0.5;
        $i = $this->inv;
        $u = $i[0] * $px + $i[2] * $py + $i[4];
        $v = $i[1] * $px + $i[3] * $py + $i[5];
        $d = $this->dom;
        if ($u < $d[0] || $u > $d[1] || $v < $d[2] || $v > $d[3]) return [0.0, 0.0, 0.0, 0.0];
        $o = ($this->f)([$u, $v]);
        return $this->nc === 1 ? [$o[0], $o[0], $o[0], 1.0] : [$o[0], $o[1], $o[2], 1.0];
    }
}

final class PintorGradiente {
    public function __construct(private $f, private array $inv, private int $tipo, private array $co, private array $ext, private array $dom, private int $nc) {}
    public function at(int $x, int $y): array {
        $i = $this->inv;
        $px = $x + 0.5; $py = $y + 0.5;
        $u = $i[0] * $px + $i[2] * $py + $i[4];
        $v = $i[1] * $px + $i[3] * $py + $i[5];
        $c = $this->co;
        if ($this->tipo === 2) {
            $dx = $c[2] - $c[0]; $dy = $c[3] - $c[1];
            $den = $dx * $dx + $dy * $dy;
            $s = $den == 0 ? 0.0 : (($u - $c[0]) * $dx + ($v - $c[1]) * $dy) / $den;
        } else {
            // círculos (x0,y0,r0) -> (x1,y1,r1): mayor s tal que el punto está en el círculo de radio r(s) >= 0
            [$x0, $y0, $r0, $x1, $y1, $r1] = $c;
            $cdx = $x1 - $x0; $cdy = $y1 - $y0; $dr = $r1 - $r0;
            $pdx = $u - $x0; $pdy = $v - $y0;
            $a = $cdx * $cdx + $cdy * $cdy - $dr * $dr;
            $b = $pdx * $cdx + $pdy * $cdy + $r0 * $dr;
            $cc = $pdx * $pdx + $pdy * $pdy - $r0 * $r0;
            $s = null;
            if (abs($a) < 1e-12) {
                if ($b != 0.0) { $t = $cc / (2 * $b); if ($r0 + $t * $dr >= 0) $s = $t; }
            } else {
                $disc = $b * $b - $a * $cc;
                if ($disc >= 0) {
                    $q = sqrt($disc);
                    foreach ([($b + $q) / $a, ($b - $q) / $a] as $t) {
                        if ($r0 + $t * $dr < 0) continue;
                        if (($t < 0 && !$this->ext[0]) || ($t > 1 && !$this->ext[1])) continue;
                        if ($s === null || $t > $s) $s = $t;
                    }
                }
            }
            if ($s === null) return [0.0, 0.0, 0.0, 0.0];
        }
        if (($s < 0 && !$this->ext[0]) || ($s > 1 && !$this->ext[1])) return [0.0, 0.0, 0.0, 0.0];
        $s = min(1.0, max(0.0, $s));
        $o = ($this->f)([$this->dom[0] + $s * ($this->dom[1] - $this->dom[0])]);
        return $this->nc === 1 ? [$o[0], $o[0], $o[0], 1.0] : [$o[0], $o[1], $o[2], 1.0];
    }
}
