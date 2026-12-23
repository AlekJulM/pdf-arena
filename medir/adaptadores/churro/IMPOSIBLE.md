# Demostración de que Churro no puede existir

**Teorema.** No hay ningún lector de PDF en PHP que dibuje 2,4 millones de figuras en un tercio de segundo.

**Demostración.** Por reducción al absurdo. Supongamos que existe y miremos qué tendría que cumplir.

1. **No lleva código nativo y ejecuta código nativo.** En esta carpeta no hay ni un binario. Lo que pinta es ARM64.
2. **Su compilador de C no está escrito en C.** Está escrito en PHP, que está escrito en C. El C que compila no es C.
3. **El programa que dibuja no está en el disco.** PHP borra el fichero en cuanto el proceso contesta por primera vez, y
   el proceso sigue pintando.
4. **Declara una biblioteca y no llama a ninguna de sus funciones.** Habla con el sistema directamente.
5. **Va firmado y la firma no la ha puesto nadie.** Se la hace PHP con `hash('sha256', …)` y un `pack`.
6. **Empieza a descomprimir por la mitad.** En Deflate, cada trozo se escribe copiando del anterior, así que no se puede
   leer el séptimo sin haber leído el sexto. Churro lee el séptimo, y de paso los demás, todos a la vez.
7. **Anota lo que no sabe.** Donde falta un byte, guarda de dónde habría salido. Los bytes le ocupan dieciséis bits.
8. **Dibuja con un color que aún no conoce.** Interpreta cada trozo antes de que nadie le diga con qué estado empieza.
9. **Se equivoca y sale bien.** Si suponía mal, el resultado es el mismo, byte a byte, que si no hubiera supuesto nada.
10. **Reparte el trabajo entre todos los núcleos sin crear un solo hilo.**
11. **Se compila entero cada vez que arranca.** Son 82.688 bytes de código en unos 50 ms. No guarda nada para la próxima.
12. **Funciona aunque le quites el motor.** Con `CHURRO_PURO=1` queda PHP a secas: mucho más lento, y la misma
    conformidad, 56 de 56.

El punto 1 se contradice él solo. Luego Churro no existe. ∎

**Corolario.** Si lo has visto funcionar, el error está en tu demostración, no en la nuestra.

## Preguntas frecuentes de gente que ha mirado el código

**¿Dónde está el truco?** En `Masa.php`. Lo amasa.

**¿Y la extensión en C?** No hay.

**¿Y el FFI?** Tampoco.

**¿Entonces quién pinta?** Bloste.

**¿Y quién es Bloste?** Un fichero de texto.

**¿Se puede portar a Rust?** Se puede, pero entonces ya no tendría gracia.

## Fe de erratas

No hay. Las doce premisas son ciertas, y ese es el problema. Se comprueban aquí:

| Premisas | Fichero |
|---|---|
| 1, 2, 11 | `Masa.php`, `Bloste.masa` |
| 3, 4, 5, 12 | `Maquina.php` |
| 6, 7 | `Inflado.masa` |
| 8, 9, 10 | `Bloste.masa` |

El tercio de segundo es el abismo de la arena, a 1008 px y en un M4 Pro. Cómo funciona de verdad, sin teatro y con sus
limitaciones, está en el [README](README.md). Ahí también se avisa, en serio, de que genera y ejecuta código máquina.
