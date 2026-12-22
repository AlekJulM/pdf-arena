<?php
// Churro 2 (con chocolate): lector de PDF en PHP. Adaptador de la arena; protocolo: ver ../comun.h.
//
//   php churro.php FICHERO.pdf LADO_PX PREFIJO PAGINA [PAGINA...]
declare(strict_types=1);

require __DIR__ . '/Filtros.php';
require __DIR__ . '/Jpeg.php';
require __DIR__ . '/Cifrado.php';
require __DIR__ . '/Pdf.php';
require __DIR__ . '/Raster.php';
require __DIR__ . '/Bucle.php';
require __DIR__ . '/Funcion.php';
require __DIR__ . '/Color.php';
require __DIR__ . '/Glifos.php';
require __DIR__ . '/Fuente.php';
require __DIR__ . '/Imagen.php';
require __DIR__ . '/Capas.php';
require __DIR__ . '/Interp.php';
require __DIR__ . '/Patrones.php';
require __DIR__ . '/Paralelo.php';
require __DIR__ . '/Malla.php';
require __DIR__ . '/Masa.php';
require __DIR__ . '/Maquina.php';
require __DIR__ . '/Nucleo.php';
require __DIR__ . '/Bloste.php';

const CHURRO_VERSION = '2';

function evento(array $o): void {
    echo json_encode($o, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRESERVE_ZERO_FRACTION), "\n";
    fflush(STDOUT);
}

/** @return array{0:float,1:float,2:float,3:float} la caja que se ve: la CropBox dentro de la MediaBox */
function caja(Pdf $pdf, array $her): array {
    $lee = function (string $k) use ($pdf, $her): ?array {
        $v = $pdf->res($her[$k] ?? null);
        if (!is_array($v) || count($v) < 4) return null;
        $v = array_map(fn($x) => (float)$pdf->res($x), $v);
        return [min($v[0], $v[2]), min($v[1], $v[3]), max($v[0], $v[2]), max($v[1], $v[3])];
    };
    $m = $lee('MediaBox') ?? [0.0, 0.0, 612.0, 792.0];
    $c = $lee('CropBox');
    if ($c === null) return $m;
    $c = [max($m[0], $c[0]), max($m[1], $c[1]), min($m[2], $c[2]), min($m[3], $c[3])];
    return $c[2] > $c[0] && $c[3] > $c[1] ? $c : $m;
}

function escribirPpm(Capa $c, string $ruta): void {
    if ($c->nat !== null) { $c->nat->ppm($ruta, $c->w, $c->h); return; }
    $f = fopen($ruta, 'wb');
    fwrite($f, "P6\n{$c->w} {$c->h}\n255\n");
    for ($y = 0; $y < $c->h; $y++) {
        $o = $y * $c->w;
        $fila = [];
        for ($x = 0; $x < $c->w; $x++) {
            $i = $o + $x;
            $a = $c->A[$i];
            $k = 1.0 - $a;   // sobre blanco
            foreach ([$c->R[$i], $c->G[$i], $c->B[$i]] as $v) {
                $v = (int)(($v + $k) * 255.0 + 0.5);
                $fila[] = $v < 0 ? 0 : ($v > 255 ? 255 : $v);
            }
        }
        fwrite($f, pack('C*', ...$fila));
    }
    fclose($f);
}

function main(array $argv): int {
    if (count($argv) < 5) { fwrite(STDERR, "uso: churro.php FICHERO LADO PREFIJO PAGINA...\n"); return 2; }
    [, $fichero, $lado, $prefijo] = $argv;
    $lado = (int)$lado;
    $paginas = array_map('intval', array_slice($argv, 4));
    evento(['paso' => 'motor', 'nombre' => 'Churro (con chocolate)', 'version' => CHURRO_VERSION . ' (PHP ' . PHP_VERSION . ')']);

    $t0 = hrtime(true);
    try {
        $pdf = new Pdf($fichero);
        $n = $pdf->numPaginas();
        $nat = Bloste::nueva();
    } catch (Throwable $e) {
        evento(['paso' => 'abrir', 'error' => $e->getMessage()]);
        return 1;
    }
    evento(['paso' => 'abrir', 's' => (hrtime(true) - $t0) / 1e9, 'paginas' => $n]);

    $fallos = 0;
    foreach ($paginas as $p) {
        if ($p < 1 || $p > $n) { evento(['paso' => 'pagina', 'n' => $p, 'error' => 'la página no existe']); $fallos++; continue; }
        $t = hrtime(true);
        otra:
        try {
            [$pg, $her] = $pdf->pagina($p);
            [$x0, $y0, $x1, $y1] = caja($pdf, $her);
            $uu = (float)$pdf->get($pg, 'UserUnit', 1.0);
            $rot = (((int)$pdf->res($her['Rotate'] ?? 0)) % 360 + 360) % 360;
            $w = $x1 - $x0; $h = $y1 - $y0;
            $girada = $rot % 180 !== 0;
            $wp = ($girada ? $h : $w) * $uu; $hp = ($girada ? $w : $h) * $uu;
            if ($wp >= $hp) { $wpx = $lado; $hpx = (int)($lado * $hp / $wp + 0.5); }
            else { $hpx = $lado; $wpx = (int)($lado * $wp / $hp + 0.5); }
            $wpx = max(1, $wpx); $hpx = max(1, $hpx);
            // unidades de la página -> píxeles
            if (!$girada) { $sx = $wpx / $w; $sy = $hpx / $h; }
            else { $sx = $wpx / $h; $sy = $hpx / $w; }
            $ctm = match ($rot) {
                0 => [$sx, 0.0, 0.0, -$sy, -$x0 * $sx, $y1 * $sy],
                90 => [0.0, $sy, $sx, 0.0, -$y0 * $sx, -$x0 * $sy],
                180 => [-$sx, 0.0, 0.0, $sy, $x1 * $sx, -$y0 * $sy],
                default => [0.0, -$sy, -$sx, 0.0, $y1 * $sx, $x1 * $sy],
            };
            $capa = new Capa(0, 0, $wpx, $hpx, true, $nat);
            $in = new Interp($pdf);
            $in->pagina($pg, $her, $capa, $ctm);
            $capa->nat?->termina();
            $s = (hrtime(true) - $t) / 1e9;
            escribirPpm($capa, "{$prefijo}_p{$p}.ppm");
            $ev = ['paso' => 'pagina', 'n' => $p, 's' => $s, 'pt' => [$wp, $hp], 'px' => [$wpx, $hpx]];
            if ($in->avisos) fwrite(STDERR, 'churro: ' . implode('; ', $in->avisos) . "\n");
            evento($ev);
        } catch (BlosteRoto) {
            $nat = null;            // el núcleo nativo ha fallado: la página, otra vez y en PHP
            goto otra;
        } catch (Throwable $e) {
            evento(['paso' => 'pagina', 'n' => $p, 'error' => $e->getMessage()]);
            $fallos++;
        }
    }
    return $fallos ? 1 : 0;
}

exit(main($argv));
