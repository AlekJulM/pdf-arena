<?php
// Churro: detección de bucles en funciones PostScript de tipo 4.
//
// PostScript de tipo 4 no tiene bucles, pero hay funciones que son un mismo paso escrito miles de veces
// ("desenrolladas"). Se ejecuta el paso de forma simbólica (la pila contiene expresiones, no números) y se compara
// su forma canónica: si todos los pasos hacen lo mismo, se compilan como un bucle de verdad. Si además cada
// paso empieza con una guarda que no toca la pila (`... lt {cuerpo} if`), el bucle termina en cuanto la guarda
// falla (el estado ya no cambia más), y un contador que sube de uno en uno se extrapola cuando el resto del
// estado entra en un ciclo exacto (Brent).
declare(strict_types=1);

final class Bucle {
    public function __construct(
        public array $paso,      // fichas de un paso (la última es la 'if')
        public int $veces,
        public int $entradas,    // posiciones de la pila que lee y escribe el paso
        public array $contadores, // posición => incremento
        public bool $guardado,   // el paso empieza por una guarda que no toca la pila
    ) {}
}

final class Simbolico {
    private array $p = [];
    private ?string $guarda = null;

    /** @return array|null  [pila final, última guarda], o null si algo no se puede analizar */
    public static function ejecutar(array $fichas, int $d): ?array {
        $s = new self();
        for ($i = 0; $i < $d; $i++) $s->p[] = "i$i";
        try { $s->bloque($fichas); } catch (Throwable) { return null; }
        return [$s->p, $s->guarda];
    }

    private static function num(float|int $v): string { return sprintf('%.17g', (float)$v); }
    private function pop(): string {
        if (!$this->p) throw new RuntimeException('pila vacía');
        return array_pop($this->p);
    }
    private static function neg(string $a): string {
        if (preg_match('/^neg\((.*)\)$/', $a, $m)) return $m[1];
        if (is_numeric($a)) return self::num(-(float)$a);
        return "neg($a)";
    }

    private function bloque(array $cod): void {
        $pend = [];
        foreach ($cod as $t) {
            if (is_array($t)) { $pend[] = $t; continue; }
            if (is_numeric($t)) { $this->p[] = self::num((float)$t); continue; }
            switch ($t) {
                case 'true': case 'false': $this->p[] = $t; break;
                case 'pop': $this->pop(); break;
                case 'dup': $a = $this->pop(); $this->p[] = $a; $this->p[] = $a; break;
                case 'exch': $b = $this->pop(); $a = $this->pop(); $this->p[] = $b; $this->p[] = $a; break;
                case 'copy':
                    $n = (int)$this->pop(); $n2 = count($this->p);
                    if ($n < 0 || $n > $n2) throw new RuntimeException('copy');
                    for ($i = 0; $i < $n; $i++) $this->p[] = $this->p[$n2 - $n + $i];
                    break;
                case 'index':
                    $n = (int)$this->pop();
                    if ($n < 0 || $n >= count($this->p)) throw new RuntimeException('index');
                    $this->p[] = $this->p[count($this->p) - 1 - $n];
                    break;
                case 'roll':
                    $j = (int)$this->pop(); $n = (int)$this->pop();
                    if ($n < 0 || $n > count($this->p)) throw new RuntimeException('roll');
                    if ($n > 0) {
                        $j = (($j % $n) + $n) % $n;
                        $tr = array_splice($this->p, -$n);
                        $nu = [];
                        foreach ($tr as $i => $v) $nu[($i + $j) % $n] = $v;
                        ksort($nu);
                        array_push($this->p, ...$nu);
                    }
                    break;
                case 'add': case 'mul': case 'and': case 'or': case 'xor': case 'eq': case 'ne':
                    $b = $this->pop(); $a = $this->pop();
                    if (strcmp($a, $b) > 0) [$a, $b] = [$b, $a];
                    $this->p[] = "$t($a,$b)";
                    break;
                case 'sub':
                    $b = $this->pop(); $a = $this->pop();
                    $b = self::neg($b);
                    if (strcmp($a, $b) > 0) [$a, $b] = [$b, $a];
                    $this->p[] = "add($a,$b)";
                    break;
                case 'gt': $b = $this->pop(); $a = $this->pop(); $this->p[] = "lt($b,$a)"; break;
                case 'ge': $b = $this->pop(); $a = $this->pop(); $this->p[] = "le($b,$a)"; break;
                case 'lt': case 'le': case 'div': case 'idiv': case 'mod': case 'exp': case 'atan': case 'bitshift':
                    $b = $this->pop(); $a = $this->pop(); $this->p[] = "$t($a,$b)"; break;
                case 'neg': $this->p[] = self::neg($this->pop()); break;
                case 'abs': case 'sqrt': case 'floor': case 'ceiling': case 'ln': case 'log': case 'cvi': case 'cvr':
                case 'round': case 'truncate': case 'sin': case 'cos': case 'not':
                    $this->p[] = "$t(" . $this->pop() . ')'; break;
                case 'if':
                    $b = array_pop($pend);
                    $c = $this->pop();
                    $this->guarda = $c;
                    $antes = $this->p;
                    $this->bloque($b);
                    if (count($this->p) !== count($antes)) throw new RuntimeException('if desequilibrado');
                    foreach ($this->p as $i => $v) if ($v !== $antes[$i]) $this->p[$i] = "ite($c,$v," . $antes[$i] . ')';
                    break;
                case 'ifelse':
                    $b2 = array_pop($pend); $b1 = array_pop($pend);
                    $c = $this->pop();
                    $antes = $this->p;
                    $this->bloque($b1); $r1 = $this->p;
                    $this->p = $antes; $this->bloque($b2); $r2 = $this->p;
                    if (count($r1) !== count($r2)) throw new RuntimeException('ifelse desequilibrado');
                    $this->p = [];
                    foreach ($r1 as $i => $v) $this->p[] = $v === $r2[$i] ? $v : "ite($c,$v," . $r2[$i] . ')';
                    break;
                default: throw new RuntimeException("op $t");
            }
        }
    }

    /**
     * Busca en las fichas de más alto nivel una repetición del mismo paso.
     * @return array|null  fichas con la repetición sustituida por un objeto Bucle
     */
    public static function buscar(array $cod): ?array {
        $ifs = [];
        foreach ($cod as $i => $t) if ($t === 'if' && $i > 0 && is_array($cod[$i - 1])) $ifs[] = $i;
        $m = count($ifs);
        if ($m < 50) return null;
        $paso = fn(int $k) => array_slice($cod, $ifs[$k - 1] + 1, $ifs[$k] - $ifs[$k - 1]);   // k >= 1
        $D = 0; $clave = null; $r = null;
        for ($d = 1; $d <= 8 && $D === 0; $d++) {
            $r = self::ejecutar($paso(1), $d);
            if ($r !== null && count($r[0]) === $d) { $D = $d; $clave = implode('|', $r[0]); }
        }
        if ($D === 0) return null;
        $pila1 = $r[0]; $guarda = $r[1];
        $ultimo = 1;
        for ($k = 2; $k < $m; $k++) {
            $q = self::ejecutar($paso($k), $D);
            if ($q === null || implode('|', $q[0]) !== $clave) break;
            $ultimo = $k;
        }
        // el paso 0 lleva delante la inicialización (unas pocas fichas)
        $ini = $ifs[0] + 1; $primero = 1; $init = 0;
        for ($strip = 0; $strip <= 12; $strip++) {
            $q = self::ejecutar(array_slice($cod, $strip, $ifs[0] + 1 - $strip), $D);
            if ($q !== null && implode('|', $q[0]) === $clave) { $init = $strip; $primero = 0; break; }
        }
        $pasos = $ultimo - $primero + 1;
        if ($pasos < 50) return null;
        $desde = $primero === 0 ? $init : $ifs[0] + 1;
        $hasta = $ifs[$ultimo];
        // el paso debe empezar por una guarda que no toque la pila
        $paso1 = $paso(1);
        $prefijo = self::ejecutar(array_slice($paso1, 0, -2), $D + 0);
        $puro = $prefijo !== null && count($prefijo[0]) === $D + 1;
        if ($puro) for ($i = 0; $i < $D; $i++) if ($prefijo[0][$i] !== "i$i") $puro = false;
        $cont = [];
        if ($puro) {
            foreach ($pila1 as $j => $e) {
                if (!str_starts_with($e, 'ite(') || !str_ends_with($e, ",i$j)") || !str_contains($e, "add(1,i$j)")) continue;
                $limpio = true;
                foreach ($pila1 as $q => $e2) if ($q !== $j && preg_match('/\bi' . $j . '\b/', str_replace(",i$q)", ')', $e2))) $limpio = false;
                if ($guarda !== null && preg_match('/\bi' . $j . '\b/', $guarda)) $limpio = false;
                if ($limpio) $cont[$j] = 1.0;
            }
        }
        $bucle = new Bucle($paso1, $pasos, $D, $cont, $puro);
        return array_merge(array_slice($cod, 0, $desde), [$bucle], array_slice($cod, $hasta + 1));
    }
}
