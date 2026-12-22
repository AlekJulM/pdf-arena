<?php
// Churro: el lado PHP de Bloste (Bloste.masa), el motor nativo que interpreta contenidos y los pinta. Aquí están
// el lanzamiento, el protocolo y la traducción del estado gráfico entre los dos mundos.
declare(strict_types=1);

final class BlosteRoto extends Exception {}

final class Bloste {
    public const NADA = 0, OPERADOR = 1, GLIFO = 2, FALLO = 3, SERIE = 4;
    private const MAPA = 1 << 24;
    private const EST = 'd32a/q21b/d12c/qmn', LARGO = 528;
    private const FUSION = ['Normal', 'Multiply', 'Screen', 'Overlay', 'Darken', 'Lighten', 'ColorDodge', 'ColorBurn', 'HardLight', 'SoftLight', 'Difference', 'Exclusion', 'Hue', 'Saturation', 'Color', 'Luminosity'];
    private const DISP = ['Gray' => 1, 'RGB' => 3, 'CMYK' => 4];
    public int $prof = 0;             // cuántos estados guarda (q) el núcleo
    public int $turno = 0, $dueno = 0;
    private $mapa = null;             // fichero que el núcleo tiene proyectado en memoria: por él van los trozos grandes
    private $proc; private $in; private $out;
    private string $e = '';           // el último estado recibido
    private array $reg = [];          // objetos que viajan como un número: patrones, espacios de color, máscaras, guiones
    private array $ids = [];
    private array $recs = [];
    private int $nRec = 0, $nNom = 0, $nGl = 0;
    private array $fuentes = [];      // las que ya conoce
    private array $gl = [];           // "fuente:glifo" => número
    private array $hay = [];          // por fuente, los códigos que ya tiene
    private int $w = 0, $h = 0;

    public static function nueva(): ?self {
        if (!Maquina::disponible()) return null;
        try { return new self(); } catch (Throwable) { return null; }
    }

    private function __construct() {
        $f = @tmpfile() ?: null;
        if ($f !== null && !@ftruncate($f, self::MAPA)) $f = null;
        [$this->proc, $this->in, $this->out] = Maquina::lanzar(Maquina::compilar(file_get_contents(__DIR__ . '/Inflado.masa') . file_get_contents(__DIR__ . '/Bloste.masa'), 'entrada'), $f);
        stream_set_chunk_size($this->out, 1 << 20);
        $this->pide(0, 0, Paralelo::nucleos());
        if (unpack('q', $this->lee(8))[1] === 2) $this->mapa = $f;
        Maquina::limpiar();
    }

    // ------------------------------------------------------------------ tuberías
    private function manda(string $s): void {
        for ($o = 0, $n = strlen($s); $o < $n; $o += $k) {
            $k = @fwrite($this->in, $o ? substr($s, $o) : $s);
            if (!$k) throw new BlosteRoto('el núcleo nativo no escucha');
        }
    }
    private function pide(int $orden, int $largo, int $a = 0, int $b = 0, int $c = 0, int $d = 0, int $e = 0, int $f = 0, string $datos = ''): void {
        $this->manda(pack('q8', $orden, $largo, $a, $b, $c, $d, $e, $f) . $datos);
    }
    private function lee(int $n): string {
        $s = stream_get_contents($this->out, $n);
        if ($s === false || strlen($s) !== $n) throw new BlosteRoto('el núcleo nativo ha caído');
        return $s;
    }

    // ------------------------------------------------------------------ página
    public function pagina(int $w, int $h): void {
        $this->pide(1, 0, $w, $h);
        $this->w = $w; $this->h = $h; $this->prof = 0; $this->reg = []; $this->ids = [];
    }
    public function termina(): void { $this->pide(11, 0); $this->lee(8); }
    /** Cuántas veces más fina conviene pintar la página para que no se noten las juntas de lo que lleva. */
    public function costuras(): int { $this->pide(18, 0); return unpack('q', $this->lee(8))[1]; }
    public function reduce(int $k): void { $this->pide(19, 0, $k); }
    public function ppm(string $ruta, int $w, int $h): void {
        $c = "P6\n$w $h\n255\n";
        $this->pide(13, strlen($ruta), strlen($c), datos: $ruta);
        $this->manda($c);
        if ($this->lee(8) !== pack('q', 0)) throw new RuntimeException("no se puede escribir $ruta");
    }
    public function imagen(int $w, int $h): array {
        $this->termina();
        $this->pide(12, 0);
        $R = $G = $B = array_fill(0, $w * $h, 0.0);
        $t = []; for ($i = 0; $i < 256; $i++) $t[$i] = $i / 255.0;
        for ($y = 0, $j = 0; $y < $h; $y++) {
            $f = unpack('C*', $this->lee($w * 3));
            for ($x = 1, $n = 3 * $w; $x < $n; $x += 3, $j++) { $R[$j] = $t[$f[$x]]; $G[$j] = $t[$f[$x + 1]]; $B[$j] = $t[$f[$x + 2]]; }
        }
        return [$R, $G, $B];
    }

    // ------------------------------------------------------------------ imágenes enormes
    /**
     * Una imagen de 8 bits de $W x $H y $nc componentes, reducida a $w x $h: la columna x sale de $q[1] columnas a partir
     * de $q[0] + x * $q[1], y las filas, igual con $q[2] y $q[3]. Devuelve los $w * $h * 3 valores, o null si no puede.
     */
    public function reducida(iterable $trozos, int $W, int $H, int $nc, int $w, int $h, array $q): ?array {
        $rb = $W * $nc; $mitad = self::MAPA >> 1;
        if ($this->mapa === null || $rb > $mitad - 8) return null;
        $this->pide(20, 0, $W, $H, $nc, $w, $h, datos: pack('d4', ...$q));
        // dos mitades del fichero compartido: mientras el núcleo suma una, aquí se descomprime la otra
        $cabe = intdiv($mitad - 8, $rb);          // las lecturas son de ocho en ocho bytes
         $buf = ''; $fila = 0; $cual = 0; $debe = 0;
        $echa = function (string $s, int $n) use (&$fila, &$cual, &$debe, $mitad): void {
            if ($debe === 2) { $this->lee(8); $debe--; }
            fseek($this->mapa, $cual * $mitad); fwrite($this->mapa, $s);
            $this->pide(21, 0, $cual * $mitad, $n, $fila);
            $fila += $n; $cual ^= 1; $debe++;
        };
        foreach ($trozos as $t) {
            $buf = $buf === '' ? $t : $buf . $t;
            $o = 0; $l = strlen($buf);
            while ($fila < $H && ($n = min($cabe, $H - $fila, intdiv($l - $o, $rb))) > 0 && ($n * $rb >= 1 << 20 || $n === $H - $fila)) { $echa(substr($buf, $o, $n * $rb), $n); $o += $n * $rb; }
            if ($o) $buf = substr($buf, $o);
            if ($fila >= $H) break;
        }
        if ($fila < $H && ($n = min($cabe, $H - $fila, intdiv(strlen($buf), $rb))) > 0) $echa(substr($buf, 0, $n * $rb), $n);
        for (; $debe > 0; $debe--) $this->lee(8);
        $this->pide(22, 0);
        return array_values(unpack('f*', $this->lee($w * $h * 12)));
    }

    // ------------------------------------------------------------------ contenido
    public function contenido(string $s, ?string $est, bool $fin, int $base, int $prof, bool $sigue): void {
        $n = strlen($s);
        // una tubería parte un trozo grande en cientos de viajes; por el fichero va de una vez
        $m = $this->mapa !== null && $n > 1 << 15 && $n <= self::MAPA && fseek($this->mapa, 0) === 0 && @fwrite($this->mapa, $s) === $n;
        $this->pide(2, $n, $est !== null ? 1 : 0, $fin ? 1 : 0, $base, $sigue ? 1 : 0, $prof, $m ? 1 : 0, $est ?? '');
        if (!$m) $this->manda($s);
    }
    /** Contenido que está tal cual en el fichero: lo descomprime y lo adelanta el núcleo, entre todos los procesadores. */
    public function directo(string $ruta, int $off, int $largo, ?string $est, int $base, int $prof, bool $sigue): void {
        $this->pide(16, strlen($ruta), $off, $largo, $base, $sigue ? 1 : 0, $prof, 0, $ruta . ($est ?? ''));
    }
    /** Lo que hay entre dos posiciones del contenido directo, y hasta dónde del flujo descomprimido ha llegado el núcleo. */
    public function texto(int $a, int $b): array {
        $this->pide(15, 0, $a, $b);
        [$n, $abs] = array_values(unpack('q2', $this->lee(16)));
        return [$n > 0 ? $this->lee($n) : '', $abs];
    }
    public function para(): void { $this->pide(17, 0); }
    public function sigue(string $est, array $P, array $S, array $Cl, int $base, int $prof, int $pend, int $pos, bool $directo = false): void {
        $ns = count($S); $c = '';
        if ($ns) $c = pack('d*', ...$P) . pack('q*', ...array_map(fn($v) => $v >> 1, $S)) . pack('q*', ...array_map('intval', $Cl));
        $this->pide(3, $directo ? 1 : 0, count($P) >> 1, $ns, $base, $pend, $pos, $prof, $est . $c);
    }
    /** @return array [motivo, desde, hasta, puntos, subcaminos, estados guardados, posición, recorte pendiente] */
    public function respuesta(): array {
        $s = $this->lee(64 + self::LARGO);
        $this->e = substr($s, 64);
        $r = array_values(unpack('q8', $s));
        $this->prof = $r[5];
        return $r;
    }
    public function camino(int $np, int $ns): array {
        $P = array_values(unpack('d*', $this->lee($np * 16)));
        $S = []; foreach (unpack('q*', $this->lee($ns * 8)) as $v) $S[] = 2 * $v;
        $C = []; foreach (unpack('q*', $this->lee($ns * 8)) as $v) $C[] = $v !== 0;
        return [$P, $S, $C];
    }

    // ------------------------------------------------------------------ estado gráfico
    private function id(object $o): int { $k = spl_object_id($o); if (!isset($this->ids[$k])) { $this->reg[] = $o; $this->ids[$k] = count($this->reg); } return $this->ids[$k]; }
    private function idArr(array $a): int { foreach ([count($this->reg), $this->ids['a'] ?? 0] as $k) if ($k && ($this->reg[$k - 1] ?? null) === $a) return $k; $this->reg[] = $a; return $this->ids['a'] = count($this->reg); }

    public static function componentes(EspacioColor $c): int { return self::DISP[$c->t] ?? 0; }

    public function empaqueta(Estado $s, int $raro, int $res, array $tm, array $tlm): string {
        $f = is_array($s->fill) ? $s->fill : [0.0, 0.0, 0.0]; $g = is_array($s->stroke) ? $s->stroke : [0.0, 0.0, 0.0];
        $d = $s->dash[0]; $nd = count($d); $idd = 0;
        if ($nd > 9 || ($nd && min($d) < 0)) { $idd = $this->idArr($d); $nd = -1; $d = []; }
        $d = array_pad($d, 9, 0.0);
        $c = $s->clip; $fc = self::DISP[$s->fcs->t] ?? 0; $sc = self::DISP[$s->scs->t] ?? 0;
        return pack('d32', ...$s->ctm, ...$f, ...$g, ...[$s->ca, $s->CA, $s->lw, $s->miter, $s->tc, $s->tw, $s->sube, $s->tz, $s->leading, $s->fs, $s->dash[1]], ...$d)
            . pack('q21', $s->cap, $s->join, $s->tr, $this->fuente($s->fuente), $this->nodo($c), $c->x0, $c->y0, $c->x1, $c->y1, $fc, $sc, $raro, $nd, $res,
                $raro & 1 ? $this->id($s->fill) : 0, $raro & 2 ? $this->id($s->stroke) : 0, $fc ? 0 : $this->id($s->fcs), $sc ? 0 : $this->id($s->scs),
                $s->sm === null ? 0 : $this->idArr($s->sm), (int)array_search($s->bm, self::FUSION, true), $idd)
            . pack('d12q', ...$tm, ...$tlm, ...[0]);
    }

    private function deshaz(array $e): Estado {
        $s = new Estado();
        $s->ctm = [$e['a1'], $e['a2'], $e['a3'], $e['a4'], $e['a5'], $e['a6']];
        $raro = $e['b12'];
        $s->fill = $raro & 1 ? $this->reg[$e['b15'] - 1] : [$e['a7'], $e['a8'], $e['a9']];
        $s->stroke = $raro & 2 ? $this->reg[$e['b16'] - 1] : [$e['a10'], $e['a11'], $e['a12']];
        $s->ca = $e['a13']; $s->CA = $e['a14']; $s->lw = $e['a15']; $s->miter = $e['a16']; $s->tc = $e['a17']; $s->tw = $e['a18']; $s->sube = $e['a19'];
        $s->tz = $e['a20']; $s->leading = $e['a21']; $s->fs = $e['a22'];
        $d = [];
        if ($e['b13'] < 0) $d = $this->reg[$e['b21'] - 1]; else for ($i = 0; $i < $e['b13']; $i++) $d[] = $e['a' . (24 + $i)];
        $s->dash = [$d, $e['a23']];
        $s->cap = $e['b1']; $s->join = $e['b2']; $s->tr = $e['b3']; $s->fuente = $e['b4'] < 0 ? null : $this->fuentes[$e['b4']];
        $s->clip = new Recorte($e['b6'], $e['b7'], $e['b8'], $e['b9'], nat: $e['b5'], f: $this);
        $dev = [1 => 'Gray', 3 => 'RGB', 4 => 'CMYK'];
        $s->fcs = $e['b10'] ? EspacioColor::dev($dev[$e['b10']]) : $this->reg[$e['b17'] - 1];
        $s->scs = $e['b11'] ? EspacioColor::dev($dev[$e['b11']]) : $this->reg[$e['b18'] - 1];
        $s->sm = $e['b19'] ? $this->reg[$e['b19'] - 1] : null;
        $s->bm = self::FUSION[$e['b20']];
        return $s;
    }

    public function estado(array &$tm, array &$tlm, ?int &$mn): Estado {
        $e = unpack(self::EST, $this->e);
        for ($i = 0; $i < 6; $i++) { $tm[$i] = $e['c' . ($i + 1)]; $tlm[$i] = $e['c' . ($i + 7)]; }
        $mn = $e['mn'];
        return $this->deshaz($e);
    }

    /** Los estados guardados con q que aún tiene el núcleo. */
    public function pila(int $desde, int $n): array {
        if ($n <= 0) return [];
        $this->pide(14, 0, $desde, $n);
        $o = [];
        for ($i = 0; $i < $n; $i++) $o[] = $this->deshaz(unpack(self::EST, $this->lee(self::LARGO)));
        return $o;
    }

    // ------------------------------------------------------------------ recursos y fuentes
    public function recursos(array $r): int {
        foreach ($this->recs as $k => $v) if ($v === $r) return $k;
        if (count($this->recs) >= 64) unset($this->recs[array_key_first($this->recs)]);        // los números no se reutilizan
        $this->recs[++$this->nRec] = $r;
        return $this->nRec;
    }
    public function nombre(int $res, int $clase, string $n, int $valor): void {
        if ($this->nNom++ > 40000 || $n === '') return;
        $this->pide(7, strlen($n), $res, $clase, $valor, datos: $n);
    }
    /** El número de una fuente en el núcleo (y se la presenta, si no la conoce). */
    public function fuente(?Fuente $f): int {
        if ($f === null) return -1;
        if ($f->nat < 0) {
            $f->nat = count($this->fuentes);
            $this->fuentes[] = $f;
            $c = $f->clase();
            $this->pide(4, 0, $f->nat, $c, [0, 256, 65536][$c]);
        }
        return $f->nat;
    }
    /** Manda los glifos de una cadena que aún no tiene. */
    public function glifos(Fuente $f, string $s): void {
        $k = $f->nat; $c = $f->clase(); $o = '';
        $n = 0;
        foreach (array_unique($c === 1 ? str_split($s) : str_split(strlen($s) & 1 ? substr($s, 0, -1) : $s, 2)) as $z) {
            if ($z === '') continue;
            $cod = $c === 1 ? ord($z) : (ord($z[0]) << 8 | ord($z[1]));
            if (isset($this->hay[$k][$cod])) continue;
            $this->hay[$k][$cod] = true;
            [$g, $w, $esp] = $f->glifos($z)[0];
            $o .= pack('d4', $cod, $this->glifo($f, $g), $esp ? 1 : 0, $w);
            $n++;
        }
        if ($n) $this->pide(5, $n, $k, datos: $o);
    }
    private function glifo(Fuente $f, int|string $g): int {
        $k = "$f->nat:$g";
        if (isset($this->gl[$k])) return $this->gl[$k];
        $v = [];
        foreach ($f->contorno($g) as $x) {
            $v[] = ['m' => 0.0, 'l' => 1.0, 'c' => 2.0][$x[0]];
            for ($i = 1, $n = count($x); $i < $n; $i++) $v[] = $x[$i];
        }
        if (!$v) return $this->gl[$k] = -2;
        $i = $this->nGl++;
        $this->pide(6, count($v), $i, datos: pack('f*', ...$v));
        return $this->gl[$k] = $i;
    }

    // ------------------------------------------------------------------ pintar y recortar desde PHP
    /** El nodo de recorte que corresponde a un recorte de PHP (-1: solo la caja). */
    public function nodo(Recorte $r): int {
        if ($r->nat >= 0 || $r->m === null || $r->vacio()) return $r->nat;
        $h = intdiv(count($r->m), max(1, $r->mw));
        $r->f = $this;
        return $r->nat = $this->nuevoNodo(count($r->m), 1, -1, 0, [$r->mx0, $r->my0, $r->mx0 + $r->mw, $r->my0 + $h], self::floats($r->m));
    }
    private function nuevoNodo(int $n, int $mascara, int $padre, int $eo, array $caja, string $datos): int {
        $this->pide(9, $n, $mascara, $padre, $eo, datos: pack('d4', ...$caja));
        $this->manda($datos);
        return unpack('q', $this->lee(8))[1];
    }
    public function recorte(array $e, bool $eo, Recorte $rc, int $x0, int $y0, int $x1, int $y1): Recorte {
        return new Recorte($x0, $y0, $x1, $y1, nat: $this->nuevoNodo(count($e), 0, $this->nodo($rc), $eo ? 1 : 0, [$x0, $y0, $x1, $y1], self::dobles($e)), f: $this);
    }
    public function mascara(int $nodo, int $x0, int $y0, int $x1, int $y1): array {
        $x0 = max(0, $x0);
        $this->pide(10, 0, $nodo, $x0, $y0, $x1, $y1);
        return array_values(unpack('f*', $this->lee(($x1 - $x0) * ($y1 - $y0) * 4)));
    }
    private static function floats(array $a): string { $s = ''; foreach (array_chunk($a, 65536) as $c) $s .= pack('f*', ...$c); return $s; }
    private static function dobles(array $a): string { $s = ''; foreach (array_chunk($a, 65536) as $c) $s .= pack('d*', ...$c); return $s; }

    /** Rellena unas aristas con un color o con un pintor de píxeles sueltos. */
    public function rellenar(array $e, bool $eo, mixed $p, float $alpha, Recorte $rc, ?array $sm, array $caja): void {
        $nodo = $this->nodo($rc);
        if (is_array($p) && $sm === null) { $this->mandaRelleno($e, $eo, $p, $alpha, $nodo, [$rc->x0, $rc->y0, $rc->x1, $rc->y1], null); return; }
        [$x0, $y0, $x1, $y1] = $caja; $w = $x1 - $x0; $h = $y1 - $y0;
        $R = $G = $B = $A = '';
        for ($y = $y0; $y < $y1; $y++) {
            $r = $g = $b = $a = [];
            for ($x = $x0; $x < $x1; $x++) {
                if (is_array($p)) { $q = $p; $k = 1.0; } else { $q = $p->at($x, $y); $k = $q[3]; }
                if ($sm !== null) {
                    $sx = $x - $sm[0]; $sy = $y - $sm[1];
                    $k *= $sx >= 0 && $sy >= 0 && $sx < $sm[2] && $sy < $sm[3] ? $sm[4][$sy * $sm[2] + $sx] : $sm[5];
                }
                $r[] = $q[0] * $k; $g[] = $q[1] * $k; $b[] = $q[2] * $k; $a[] = $k;
            }
            $R .= pack('f*', ...$r); $G .= pack('f*', ...$g); $B .= pack('f*', ...$b); $A .= pack('f*', ...$a);
        }
        $this->mandaRelleno($e, $eo, [0.0, 0.0, 0.0], $alpha, $nodo, $caja, [$x0, $y0, $w, $h, $R . $G . $B . $A]);
    }

    /** Compone una capa de PHP (color premultiplicado) encima de la página. */
    public function capa(Capa $g, float $alpha, Recorte $rc): void {
        $x0 = $g->x0; $y0 = $g->y0; $x1 = $x0 + $g->w; $y1 = $y0 + $g->h;
        $this->mandaRelleno([$x0, $y0, $x1, $y0, $x1, $y0, $x1, $y1, $x1, $y1, $x0, $y1, $x0, $y1, $x0, $y0], false, [0.0, 0.0, 0.0], $alpha, $this->nodo($rc),
            [max($x0, $rc->x0), max($y0, $rc->y0), min($x1, $rc->x1), min($y1, $rc->y1)], [$x0, $y0, $g->w, $g->h, self::floats($g->R) . self::floats($g->G) . self::floats($g->B) . self::floats($g->A)]);
    }

    private function mandaRelleno(array $e, bool $eo, array $c, float $alpha, int $nodo, array $caja, ?array $tex): void {
        $this->pide(8, count($e), $eo ? 1 : 0, $nodo, $tex !== null ? 1 : 0, datos: pack('d8', $c[0], $c[1], $c[2], $alpha, ...$caja));
        $this->manda(self::dobles($e));
        if ($tex !== null) { $this->manda(pack('d4', $tex[0], $tex[1], $tex[2], $tex[3])); $this->manda($tex[4]); }
    }
}
