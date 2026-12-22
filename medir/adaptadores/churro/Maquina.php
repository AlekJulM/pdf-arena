<?php
// Churro: de código máquina a proceso. Escribe un ejecutable Mach-O arm64 completo, con su firma ad hoc (macOS no
// ejecuta código sin firmar), lo lanza y habla con él por tuberías. Sin compilador, enlazador ni extensiones: solo PHP.
// Donde no se puede (otro sistema u otro procesador), disponible() dice que no y todo se hace en PHP.
declare(strict_types=1);

final class Maquina {
    private static ?bool $si = null;

    public static function disponible(): bool {
        return self::$si ??= PHP_OS_FAMILY === 'Darwin' && php_uname('m') === 'arm64' && function_exists('proc_open') && !getenv('CHURRO_PURO');
    }

    /** Compila un programa en Masa; $entrada es la función por la que empieza. */
    public static function compilar(string $fuente, string $entrada): string {
        $m = new Masa();
        $m->leer($fuente);
        [$cod, $bss] = $m->compilar($entrada);
        return self::macho(pack('V', 0xAA1303FC) . $cod, max($bss, 16384));       // mov x28, x19: las globales
    }

    private static function macho(string $codigo, int $bss): string {
        $P = 0x4000; $base = 0x100000000;
        $seg = fn(string $n, int $va, int $vs, int $fo, int $fs, int $prot, string $secs = '', int $ns = 0) =>
            pack('VV', 0x19, 72 + strlen($secs)) . str_pad($n, 16, "\0") . pack('PPPP', $va, $vs, $fo, $fs) . pack('VVVV', $prot, $prot, $ns, 0) . $secs;
        $txt = function (int $cmd, string $s, string $extra = ''): string {
            $h = 12 + strlen($extra);
            $t = str_pad($s . "\0", intdiv($h + strlen($s) + 8, 8) * 8 - $h, "\0");
            return pack('VVV', $cmd, $h + strlen($t), $h) . $extra . $t;
        };
        $off = 0x1000;
        $largo = intdiv($off + strlen($codigo) + 4 + $P - 1, $P) * $P;
        $data = $base + $largo;
        $bss = intdiv($bss + $P - 1, $P) * $P;
        $pg = ($data >> 12) - (($base + $off) >> 12);
        $codigo = pack('V', 0x90000000 | ($pg & 3) << 29 | ($pg >> 2 & 0x7ffff) << 5 | 19) . $codigo;       // adrp x19, datos
        $id = 'churro';
        $np = intdiv($largo, 4096);
        $cdl = 88 + strlen($id) + 1 + 32 * $np;
        $sigl = intdiv(20 + $cdl + 15, 16) * 16;
        $sec = str_pad('__text', 16, "\0") . str_pad('__TEXT', 16, "\0") . pack('PP', $base + $off, strlen($codigo)) . pack('VVVVVVVV', $off, 2, 0, 0, 0x80000400, 0, 0, 0);
        $cmds = [
            $seg('__PAGEZERO', 0, $base, 0, 0, 0), $seg('__TEXT', $base, $largo, 0, $largo, 5, $sec, 1), $seg('__DATA', $data, $bss, 0, 0, 3),
            $seg('__LINKEDIT', $data + $bss, $P * intdiv($sigl + $P - 1, $P), $largo, $sigl, 1),
            pack('VVVVVV', 2, 24, $largo, 0, $largo, 0), pack('VV', 0xb, 80) . str_repeat("\0", 72),
            $txt(0xe, '/usr/lib/dyld'), pack('VV', 0x1b, 24) . md5($codigo, true), pack('VVVVVV', 0x32, 24, 1, 0xb0000, 0xb0000, 0),
            pack('VVPP', 0x80000028, 24, $off, 0), $txt(0xc, '/usr/lib/libSystem.B.dylib', pack('VVV', 2, 0x10000, 0x10000)),
            pack('VVVV', 0x1d, 16, $largo, $sigl),
        ];
        $c = implode('', $cmds);
        $f = str_pad(pack('V8', 0xfeedfacf, 0x0100000c, 0, 2, count($cmds), strlen($c), 0x200085, 0) . $c, $off, "\0") . $codigo;
        $f = str_pad($f, $largo, "\0");
        $h = '';
        for ($i = 0; $i < $largo; $i += 4096) $h .= hash('sha256', substr($f, $i, 4096), true);
        $cd = pack('N9', 0xfade0c02, $cdl, 0x20400, 0x2, 88 + strlen($id) + 1, 88, 0, $np, $largo) . pack('CCCC', 32, 2, 0, 12) . pack('N4', 0, 0, 0, 0)
            . pack('J4', 0, 0, $largo, 1) . $id . "\0" . $h;
        return $f . str_pad(pack('N5', 0xfade0cc0, 20 + $cdl, 1, 0, 20) . $cd, $sigl, "\0");
    }

    /** Con $mapa, un fichero abierto, el proceso lo recibe como descriptor 3. @return array{0:resource,1:resource,2:resource} [proceso, entrada, salida] */
    public static function lanzar(string $bin, mixed $mapa = null): array {
        $f = tempnam(sys_get_temp_dir(), 'churro');
        file_put_contents($f, $bin);
        chmod($f, 0700);
        $p = proc_open([$f], [['pipe', 'r'], ['pipe', 'w'], ['file', '/dev/null', 'w'], ...($mapa === null ? [] : [$mapa])], $t);
        if (!is_resource($p)) { @unlink($f); throw new RuntimeException('no se puede lanzar el núcleo nativo'); }
        self::$fich[] = $f;
        return [$p, $t[0], $t[1]];
    }
    private static array $fich = [];

    /** El ejecutable ya está en marcha (ha contestado): su fichero sobra. */
    public static function limpiar(): void { foreach (self::$fich as $f) @unlink($f); self::$fich = []; }

    /** Lanza, da la entrada entera y devuelve la salida entera (o null si el proceso acaba mal). */
    public static function correr(string $bin, string $entrada): ?string {
        [$p, $in, $out] = self::lanzar($bin);
        for ($o = 0, $n = strlen($entrada); $o < $n; $o += $w) if (!($w = @fwrite($in, substr($entrada, $o, 1 << 20)))) break;
        fclose($in);
        $s = stream_get_contents($out);
        fclose($out);
        self::limpiar();
        return proc_close($p) === 0 ? $s : null;
    }
}
