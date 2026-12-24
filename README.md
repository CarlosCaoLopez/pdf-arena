# PDF arena

Vamos a dejar dos cosas claras. Aquí se viene llorado de casa. Y estamos aquí para medirnos los lectores.
Cualquier otro drama que tengas, ego herido y demás pataletas del kindergarten te los llevas a tuiter, que ahí, si
quieres, nos embadurnamos los dos en aceite, nos tiramos al barro y ganamos views y elonbucks.

## No se lo que es, pero ¿donde puedo verlo?

Aquí: [https://pdf-arena.com/](https://pdf-arena.com/)

## Lo he visto, pero ¿qué es esto?

Esto es el arena bench que vamos a usar para comparar los mejores lectores de PDF del mundo. Se aceptan PRs para añadir
contrincantes. Si mandas uno, tu código entra bajo la [licencia MIT](LICENSE) del repo.

El bench es un `generar.py` que escupe unos cuantos PDFs (ver más abajo para detalles). Tu lector los tiene que poder
abrir, hacer zoom y saltar por las páginas. Medimos:

* que sepa dibujar un PDF normal y corriente, que es lo primero (ver [Cómo se puntúa](#cómo-se-puntúa))
* tiempo que tarda en abrir
* tiempo que tarda en saltar a una página aleatoria
* CPU y RAM que usa
* y que no se caiga con un PDF malintencionado (ver [Estabilidad](#estabilidad))

Correr mucho está muy bien, pero el que se cae en la primera curva no gana la carrera.

Los PDFs no están en el repositorio (algunos pesan varios GB): se generan en local con `generar.py`.

## Cómo se puntúa

No todo vale lo mismo, y conviene que lo sepas antes de mandar nada. Aquí buscamos velocidad, aguante y precisión, pero en
**lectores de verdad**: programas a los que les echas un PDF cualquiera y te lo dibujan. Un código que solo sabe
ventilarse los monstruos no es un lector, es un truco de magia, y no queremos magos.

Así que vamos por partes:

1. **Lo básico: ¿esto es un lector?** [Páginas corrientes](#páginas-corrientes), con lo que lleva cualquier documento, y
   [PDFs reales](#pdfs-reales), que no hemos escrito nosotros. No hay nada difícil: solo hay que saber dibujar.
2. **Lo demás: ¿cómo de bueno es?** Rendimiento con los [monstruos](#los-monstruos), [Interactividad](#interactividad),
   Fidelidad (cuánto se acerca el dibujo de los monstruos a la respuesta exacta), [Estabilidad](#estabilidad) y
   [Conformidad](#conformidad).

Y lo básico no suma, **multiplica**:

```
nota = media(Rendimiento, Interactividad, Fidelidad, Estabilidad, Conformidad)
       × media(Páginas corrientes, PDFs reales)
```

Con un 90 % en lo demás, la nota queda así:

| Lo básico | Nota |
|---|---|
| lo dibuja todo bien | 90 % |
| dibuja bien la mitad | 45 % |
| no dibuja bien nada | 0 % |

¿Por qué? Porque con una media de toda la vida, el que bordaba los monstruos y no sabía pintar un triángulo acababa por
encima de lectores que llevan veinte años abriendo PDFs. Correr mucho no compensa dibujar mal una página normal. Primero
aprende a dibujar, y luego hablamos de velocidad.

## Uso

Requisitos: Python 3 y numpy.

```sh
python3 generar.py todos            # genera los 14 en ./out
python3 generar.py fractal          # o uno concreto
python3 generar.py --help           # todos los parámetros
```

Ocupan unos 3 GB en total.

Cada vez que ejecutas `generar.py`, los PDFs salen escritos de otra forma: otros nombres, otro orden, otros operadores
equivalentes, los mismos números con otras cifras. El dibujo
depende de la semilla, pero cuesta lo mismo con cualquiera. ¿Por qué? Para que nadie venga a hacerse el listo
con un lector que reconoce los ficheros en vez de leerlos.

Las pruebas las ejecuto yo, cada ronda con una semilla al azar que no se publica hasta que están los resultados. Con
`--semilla N` repites unos PDFs concretos, y eso sirve para depurar, nada más. Adaptar el código a una semilla concreta
(o a la forma en que escribe `generar.py`) es hacer trampas, y un PR así no entra. Tu lector tiene que dibujar bien los
PDFs salgan con la semilla que salgan.

## Cómo añadir tu lector

Un lector se mide con un **adaptador**: un binario (o script) que recibe un PDF y dibuja a PPM las páginas que le
pidan. El protocolo está en [`medir/adaptadores/comun.h`](medir/adaptadores/comun.h) y es el mismo para todos, da igual
el lenguaje (C, Rust, Swift, JS, PostScript, lo que sea):

```
adaptador fichero.pdf LADO_PX PREFIJO PAGINA [PAGINA...]
```

Abre el PDF una sola vez, dibuja cada página pedida con el lado mayor a `LADO_PX` en `PREFIJO_pN.ppm`, y escupe una línea
JSON por paso según va terminando (yo corto por tiempo y me quedo con lo que haya llegado):

```
{"paso":"motor","nombre":"TuLector","version":"1.0"}
{"paso":"abrir","s":0.003,"paginas":1000000}
{"paso":"pagina","n":1,"s":3.31,"pt":[612,792],"px":[773,1000]}
```

`s` es el tiempo de reloj del paso; escribir el PPM queda fuera de la medición.

Para que entre en la arena, tu PR trae tres cosas:

1. **El adaptador.** En `medir/adaptadores/tulector/` si vive aquí, o un `CMakeLists.txt` / `cargo install --git` que
   baje el motor de tu repo en una etiqueta fijada (así no subes el motor entero al nuestro).
2. **Tu ficha**, un fichero tuyo que nadie más toca: `medir/contrincantes/tulector.json`.

   ```json
   {
     "id": "tulector",
     "orden": 99,
     "nota": "lo que quieras que salga bajo el nombre (p. ej. el lenguaje)",
     "autor": "tu-usuario-de-github",
     "repo": "https://github.com/tu-usuario/tu-lector",
     "comando": "estandar"
   }
   ```

   `comando` es casi siempre `"estandar"` (un binario normal en `lectores/bin` con el protocolo de arriba); hay otros
   valores para casos raros (meter un intérprete por delante y poco más). El `orden` es solo la posición en las tablas:
   pon un número alto, ya lo ajusto.
3. **Cómo se compila**: la receta en la función `compilar()` de `medir/arena.py`, y un párrafo tuyo en `TEXTO_LECTORES`
   contando cómo se mide tu lector.

Como cada lector es un fichero `json` aparte, dos PRs que añaden lectores distintos ya no chocan entre sí. Lo demás
—medir, calcular las respuestas correctas y generar la web— lo hago yo en mi máquina, ronda a ronda, con una semilla que
no se publica hasta que están los resultados.

Y la regla de oro: tu lector tiene que **dibujar bien**, no reconocer los ficheros. Un atajo que mire la semilla o la
forma byte a byte de `generar.py` es trampa, y ese PR no entra.

Para el caso más simple, [El Puntillista](medir/adaptadores/puntillista/README.md) basta con compilarlo junto a MuPDF.

## Los monstruos

| Fichero | Peso | Qué ataca |
|---|---|---|
| `singularidad_fractal.pdf` | 22 KB | 11 niveles de Form XObjects anidados: 48,8 millones de rosetas, 29.000 millones de curvas Bézier y 12 millones de grupos de transparencia, con modos de fusión, máscaras suaves y un sombreado con función PostScript que se evalúa por píxel. |
| `singularidad_gigapixel.pdf` | 2 GB | Una imagen RGB de 46.341 × 46.341 px: más de 2^31 píxeles (desborda contadores de 32 bits), 6 GB sin comprimir. Va con margen y con piezas lisas encima: hay que leer el contenido de la página, no basta con estirar la imagen. Cada fila lleva uno de los cinco filtros del predictor PNG. |
| `singularidad_abismo.pdf` | 119 MB | Una página de 381 km × 381 km (`/UserUnit 75000`, el máximo de la especificación). Plano urbano en quadtree con detalle a todos los niveles de zoom: 1,4 millones de manzanas en un único path, 1 millón de edificios y 1,4 millones de rótulos. Una cadena de zoom baja hasta celdas de ~0,1 mm, donde la precisión float32 deja de servir. Las manzanas grandes llevan los lados como curvas de Bézier rectas (`v`, `y`) y las tres primeras capas van con guiones. Todo el plano va girado unos grados. |
| `singularidad_malla.pdf` | 108 MB | 36 millones de triángulos en dos sombreados de malla de Gouraud plegados sobre sí mismos; uno sirve además de máscara de luminancia del otro. |
| `singularidad_infinito.pdf` | 323 MB | 1.000.000 de páginas en un laberinto: árbol de páginas de 1.000.000 de niveles de profundidad, diccionarios comprimidos en object streams repartidos al azar, `/MediaBox`, `/Rotate` y `/Resources` heredados de nodos lejanos, un fractal distinto en cada página, tamaños de 30 × 30 pt a 381 km y 1.000.000 de marcadores. |
| `singularidad_babel.pdf` | 62 KB | Patrones de mosaico dentro de patrones de mosaico, 42 niveles: 10^84 celdas, más que átomos hay en el universo observable. Las últimas son más pequeñas que la longitud de Planck. Cada nivel usa dos patrones del siguiente, así que dibujar una sola celda de cada uno tampoco te salva: son 2^42 caminos. El patrón llena un cuadro con un agujero, y encima hay piezas lisas. Cada celda lleva una torre de cajas, un disco y un triángulo. La página 2 es la primera ampliada 10^20 veces. |
| `singularidad_oraculo.pdf` | 15 KB | Un conjunto de Mandelbrot que calcula el propio PDF: una función PostScript sin bucles, con 10.000 iteraciones desenrolladas (más de 410.000 operadores), que se evalúa en cada píxel y otra vez con cada zoom. En cada ronda, con otra fórmula: un atajo hecho para z² + c no sirve. |
| `singularidad_firmamento.pdf` | 21 KB | El oráculo encuadrado en su cardioide, con una retícula de trampas diminutas que solo se activan pasadas 400 iteraciones: dentro del negro aparece un cielo de estrellas de uno o dos píxeles. Quien rellene un bloque porque todo su borde llega al tope de iteraciones, en vez de calcular cada píxel, se queda sin estrellas. |
| `singularidad_enigma.pdf` | 495 KB | Cada píxel cifra sus coordenadas con 100.000 rondas de una red de Feistel, con una clave distinta en cada ronda: (x, y) → (y, (x + f(y) + k) mod p), con un primo p que cambia con la semilla y una f que, según la ronda, es y² o un múltiplo de y. Solo enteros por debajo de 2^24: la respuesta es exacta incluso en float32. No hay ciclos que detectar, ni bloques repetidos que enrollar, ni parecido entre vecinos que interpolar. Hay que calcularlo todo. La segunda mitad de las rondas va en binario, con sumas y `xor`. |
| `singularidad_guiones.pdf` | 33 KB | 999 líneas discontinuas con guiones de una millonésima de punto: 10^13 guiones. La proporción de guion y hueco cambia de una línea a otra y forma un dibujo; quien pinte la línea continua lo pierde. |
| `singularidad_ovillo.pdf` | 11 MB | Un único path relleno con 1.000.002 aristas que cruzan la página de lado a lado y se cortan entre sí: 333.334 agujas mucho más finas que un píxel. Una de cada ocho está escrita seis veces: pintar lo mismo dos veces es pintarlo una. |
| `singularidad_cebolla.pdf` | 13 MB | 100.000 recortes seguidos (la mitad círculos, la mitad estrellas), sin `q` ni `Q` entre ellos: el recorte es la intersección de todos los anteriores. Después de cada uno se pinta la página entera de otro color, que solo cae en lo que queda. Quien guarde una máscara por recorte necesita terabytes; quien vuelva a intersecarlos todos en cada relleno, 10^10 pruebas. |
| `singularidad_helipuerto.pdf` | 149 MB | Nacido de un plano real exportado con AutoCAD: las zonas rellenas son unos 22 millones de puntos sueltos, casi todos trazos de longitud cero con remate redondo, que según la especificación pintan un disco. Quien no dibuje el trazo de longitud cero deja la página casi en blanco. |
| `singularidad_pergamino.pdf` | 27 MB | 1000 páginas A3 sanas, todas distintas y densas, con una cenefa pesada que comparten. No mide si te caes, sino si pasas las páginas con fluidez: ver [Interactividad](#interactividad). |

Los pesos cambian un poco con la semilla.

Todos menos `abismo` y `malla` tienen respuesta correcta calculada en `medir/referencia.py`, con numpy y sin ningún lector de PDF. No hay excusas. De ahí sale la **Fidelidad**: cómo de cerca de esa respuesta queda cada dibujo. Lo que no se dibuja, o se dibuja mal, vale cero.

## Estabilidad

Correr rápido no vale de nada si te caes. Un lector digno también tiene que aguantar PDFs *malintencionados* sin reventar. Así que, además de los monstruos, la arena tiene una batería de PDFs hostiles —malformados a propósito, al contrario que los monstruos, que son todos válidos— que buscan el punto flaco de cada parseador: tablas de referencias cruzadas en bucle, árboles de páginas en ciclo o imposiblemente hondos, `/Length` que mienten, enteros que desbordan, bombas de descompresión, pilas de intérprete sin tope, recursión infinita en formularios y patrones, nombres eternos… Varios nacen de fallos encontrados al revisar los motores de los PRs.

`hostil.py` los genera (en `out/hostil/`, fuera de git) y `medir/estabilidad.py` se los pasa a cada lector y anota cómo reacciona:

* **aguanta** — termina con un error limpio o dibuja algo, sin pasarse de tiempo ni de memoria. Esto es lo que se premia.
* **cierre** — muere por una señal (SIGSEGV, SIGABRT, SIGBUS): lo peor, con posible corrupción de memoria.
* **cuelgue** — no termina nunca (bucle infinito).
* **memoria** — se come toda la RAM porque no acota lo que reserva.

Los fallos de memoria no siempre revientan un binario normal, así que los motores de los que tenemos el código se compilan también con [AddressSanitizer](https://clang.llvm.org/docs/AddressSanitizer.html) y UBSan, que cazan la escritura fuera de límites y el comportamiento indefinido justo cuando ocurren. Y de propina, una tanda de *fuzzing*: cientos de mutaciones de varios PDFs válidos que ejercitan distinto parser (texto, imágenes, funciones PostScript, object streams), con bytes volteados, ficheros truncados, números disparatados y streams corrompidos, para ver quién se rompe con una entrada cualquiera. Ya ha sacado comportamiento indefinido en el parseo de números de algún motor.

Que quede claro: aquí no se escriben exploits que funcionen contra ningún motor. Medimos si se caen y si tienen el agujero, no cómo colarse por él.

```sh
python3 hostil.py todos                       # genera el corpus hostil en ./out/hostil
python3 medir/estabilidad.py medir            # se lo pasa a todos los lectores
python3 medir/estabilidad.py medir --asan     # con los binarios compilados con AddressSanitizer
python3 medir/estabilidad.py tabla            # resumen en texto
```

Los resultados, lector por lector, se publican en [la web de la arena](https://pdf-arena.com/).

## Conformidad

Un motor puede ser rapidísimo y aguantarlo todo y aun así entender solo un rincón del [ISO 32000](https://www.iso.org/standard/51502.html). Los monstruos exprimen un puñado de features a lo bestia, pero el estándar es enorme, y un lector escrito en un fin de semana implementa quizá una quinta parte: pasa las pruebas de velocidad y estabilidad porque nunca tocan el resto. La **conformidad** mide la *amplitud*: cuántas features del PDF dibuja cada motor de verdad.

`conforme.py` genera un corpus de PDFs **válidos y minúsculos**, cada uno con una sola feature: un filtro de stream (LZW, ASCII85, RunLength…), un espacio de color (Separation, DeviceN, Indexed, Lab…), un sombreado axial o radial, transparencia (alfa, modos de fusión, máscaras suaves), una fuente Type3, una capa opcional, una imagen en línea, un patrón de teselado… Cada prueba está hecha para que la página salga de un **color liso conocido**: si el motor soporta la feature, sale ese color; si no, la deja en blanco, la dibuja mal o da error. La respuesta correcta se sabe por construcción, sin usar ningún motor como oráculo, así que no se puede hacer trampa. `medir/conformidad.py` compara lo que dibuja cada lector con el objetivo y cuenta cuántas features acierta. Las siete pruebas de JBIG2 son rejillas con 111 variantes de un mismo dibujo, sacadas de las [pruebas de SerenityOS](https://github.com/SerenityOS/serenity/tree/master/Tests/LibGfx/test-inputs/jbig2/json) (licencia BSD, en `jbig2/`).

```sh
python3 conforme.py todos                     # genera el corpus de conformidad en ./out/conforme
python3 medir/conformidad.py medir            # se lo pasa a todos los lectores
python3 medir/conformidad.py tabla            # resumen en texto
```

Los resultados se publican en [la web de la arena](https://pdf-arena.com/).

## Interactividad

Abrir rápido una vez no basta: lo que se nota es lo que tarda el lector en responder cuando te mueves por el documento. Se mide la latencia de cuatro cosas: pasar páginas seguidas, saltar a una zona nueva y ampliar a 4 veces el tamaño (las tres con `pergamino`), y dibujar un plano gigante (`abismo`). Cada latencia se convierte en una nota de 0 a 1 y la Interactividad es la media de las cuatro. Solo cuenta si el dibujo está bien: responder al momento con otra cosa vale cero.

```sh
python3 medir/interactividad.py medir         # con pergamino y abismo ya generados en ./out
python3 medir/interactividad.py tabla         # resumen en texto
```

## Páginas corrientes

Un motor puede bordar los monstruos y no saber pintar un triángulo: basta con hacerle un dibujante a medida a cada uno. Así que hay un examen con todo lo contrario, páginas pequeñas y sin malicia. `corrientes.py` escribe 200, cada una con tres de los veintiocho elementos que lleva cualquier documento (formas, trazos, guiones, texto, degradados, imágenes, transparencia, máscaras, recortes, forms, mosaicos, tablas, tramas finas, líneas de puntos, escaneos grandes, mallas, curvas de miles de puntos...), colocados al azar y distintos en cada ronda. Y como las escribe a partir de una escena, sabe también cómo tienen que salir: calcula la respuesta con numpy, sin ningún motor.

Se compara la página entera, en bloques de 8×8 píxeles, y está bien si no se ven distintos más del 2,5 % (4,5 % con mosaicos, tramas o celdas). El suavizado de los bordes cabe de sobra; que falte un elemento, no, porque cada página se sortea hasta que se nota. La velocidad no cuenta.

```sh
python3 corrientes.py                         # el corpus y sus respuestas, en ./out/corrientes (--semilla N)
python3 medir/paginas_corrientes.py medir     # se lo pasa a todos los lectores
python3 medir/paginas_corrientes.py tabla     # resumen en texto, por elementos
```

## PDFs reales

Los monstruos, la conformidad y los PDFs hostiles los escribimos nosotros, y un motor puede acabar sabiéndose nuestro examen de memoria. Así que hay otro examen que no hemos escrito: los PDFs de las pruebas de [pdf.js](https://github.com/mozilla/pdf.js), en su mayoría de informes de fallos de gente que solo quería abrir un documento. `medir/reales.py` se los baja (a `out/reales/`, fuera de git, de un commit fijo), dibuja la primera página de cada uno y mira si sale lo que tiene que salir.

Aquí la respuesta no se puede calcular, así que hacen de jueces cuatro lectores maduros: MuPDF, PDFium, Poppler y PDFKit. Una página solo se juzga si al menos tres coinciden, y a cada juez, y a los motores hechos con su código, los juzgan los otros tres. El suavizado y las letras corridas un píxel no cuentan, y la velocidad tampoco.

```sh
python3 medir/reales.py consenso              # baja el corpus y lo dibuja con los cuatro jueces
python3 medir/reales.py medir                 # se lo pasa a todos los lectores
python3 medir/reales.py tabla                 # resumen en texto
python3 medir/reales.py sospechas             # páginas en las que quizá se equivocan los jueces
```

¿Crees que en alguno tu lector acierta y los jueces no? Abre una incidencia.

## Mediciones de referencia

<!-- arena:inicio -->
**Los resultados, prueba a prueba y con filtro de lectores, están en [la web de la arena](https://pdf-arena.com/).**

Última ronda: 39 lectores en un Apple M1 Pro, 32 GB, con la semilla `524751867` (medidos aparte: Ghostscript 10.08.1, 137946729, BoquitaPDF 3.2.1, 370537391, KriptaPDF The Fellowship of the Ring, 137946729, Churro (con chocolate) 2 (PHP 8.6.0), 201834951, Darkline 3360cfb, 991259973, centollo-pdf 1.4.0, 939751021, tinta 0.4.0, 201834951, Teseo 0.1.0, 370537391, reader-core 0.3.0, 201834951, parrocha 0.1.13, 796361289, ZigZagPdf 0.1.5, 370537391, Legio 0.1.0, 201834951, Solstice 0.2.4, 887166296, Corchete 0.14, 145411334, Thorpedf 1.0.0, 137946729, COBOL PDF 0.4.0, 395099723, Colibrí 1.2.2, 231753640, Fiuu-Boom 0.1.0, 602177889, H1st0ry 0.1.1, 370537391). Cada prueba arranca el lector en un proceso nuevo, abre el PDF y dibuja una página con el lado mayor a 992/1008 px (según la semilla); se corta a los 90 s o si pasa de 24 GB de memoria.

Terminar sin error no es dibujar bien. Lo que devolvió cada lector, prueba a prueba y junto a la respuesta correcta calculada sin ningún lector (`medir/referencia.py`), está en [Lo que dibuja cada uno](https://pdf-arena.com/#dibujos).

**Para repetir las mediciones:**

1. `python3 generar.py todos --semilla 524751867` escribe los PDFs de esta ronda.
2. `python3 medir/arena.py compilar` compila los adaptadores.
3. `python3 medir/arena.py medir` mide (`--help` para elegir lectores y PDFs) y guarda los resultados en `medir/resultados.jsonl`.

`python3 medir/arena.py ronda` hace una ronda completa con una semilla nueva. `python3 medir/arena.py web` regenera los datos de la web (en `docs/`) y `python3 medir/arena.py tabla`, el resumen del README.

**Qué se permite.** Cualquier técnica, mientras el dibujo salga bien: hilos, SIMD, JIT (aunque la App Store no lo deje en iOS: aquí se mide en macOS) y GPU, siempre que el adaptador devuelva los píxeles y el tiempo incluya leerlos de vuelta. Que la GPU no dé el mismo resultado byte a byte en otra máquina no importa: todos se miden en la misma, y la Fidelidad y los testigos ya admiten las diferencias de suavizado. Las rutas rápidas valen si comprueban sus condiciones y, si no se cumplen, vuelven al camino normal.

**La semilla.** Cada ronda tiene una semilla que no se publica hasta después. Cambia el dibujo de cada monstruo (y su respuesta), los colores y los parámetros de las pruebas de conformidad, los tamaños de los casos de estabilidad y el lado al que se dibuja todo: 992 o 1008 px, nunca 1000, tan cerca que el coste no cambia. Nada se puede precalcular ni reconocer por su huella.

**Cómo se mide cada lector.** Cada uno tiene un adaptador en `medir/adaptadores/` que usa su librería directamente. Los lectores se buscan en `lectores/`, fuera de git.

- **[GoodhartPDF](https://github.com/XMihura/GoodhartPDF)**: motor propio en C11 (sin MuPDF ni PDFium), que compilamos desde su código. Su nombre alude a la ley de Goodhart: nace con la intención de aprobar este benchmark. Tiene una ruta rápida por cada monstruo que lee la geometría y los colores del propio PDF, valida su forma y, si no encaja, cae a un intérprete general. Varias de esas rutas copiaban el modelo con que `referencia.py` calcula la respuesta (la cobertura del ovillo, el tono de los guiones, el muestreo de 4×4 de la cebolla, el helipuerto y babel) o reconocían las plantillas de PostScript del oráculo, el firmamento y el Enigma; desde el endurecimiento del 21-12-2026 (dibujo por semilla, semilla oculta, testigos y referencias más finas) ya no encajan, y su intérprete general no dibuja esos monstruos. Aproxima las curvas, los glifos sin incrustar y la cobertura subpíxel. Dibuja con todos los núcleos.
- **PDFium y Xpdf**: binarios oficiales ([PDFium](https://github.com/bblanchon/pdfium-binaries), [Xpdf](https://www.xpdfreader.com/download.html)). Xpdf no tiene librería: cada paso es un proceso nuevo (`pdfinfo` para abrir y `pdftoppm` para cada página), que vuelve a abrir el documento.
- **MuPDF y Ghostscript**: compilados desde su código fuente. Ghostscript dibuja con suavizado (`-dGraphicsAlphaBits=4`), como en los visores. Escribe la imagen en el mismo paso que la dibuja, así que su tiempo incluye esa escritura, unas centésimas de segundo.
- **pdf.js, PDFKit y Poppler**: pdf.js es el paquete oficial de npm en Node, con el lienzo de @napi-rs/canvas (Skia); no se mide en un navegador. PDFKit es el de macOS, el motor de Vista Previa. Poppler se usa con su librería poppler-cpp.
- **SumatraPDF**: solo existe para Windows. Se mide su motor, la copia modificada de MuPDF de su repositorio, compilada en macOS y con los mismos pasos que da la aplicación al abrir (medidas de todas las páginas e índice) y al dibujar (extraer antes el texto y los enlaces). No incluye su ventana, su caché ni las fuentes de Windows.
- **Sioyek**: su versión publicada (2.0.0) usa MuPDF 1.20.0. Se mide con los pasos que da la aplicación al abrir (la página central, el índice) y, a la vez que dibuja, con sus hilos de fondo, que reabren el documento para medir todas las páginas y extraer todo el texto, y calculan el MD5 del fichero.
- **[El Puntillista](medir/adaptadores/puntillista/README.md)**: no es un visor de uso general. Reconoce las construcciones concretas de estos PDFs, tal como los escribía `generar.py` antes de la semilla, y las dibuja con algoritmos propios; el resto se lo deja a MuPDF. Con los PDFs de semilla no reconoce ninguna y todo lo dibuja MuPDF.
- **[LaminaPDF](https://github.com/SecureCMD/laminapdf)**, **[kret-pdf-engine](https://github.com/no0bie/kret-pdf-engine)** y **[BoquitaPDF](https://github.com/AlekJulM/BoquitaPDF)**: motores propios (kret-pdf-engine y BoquitaPDF en C11 desde cero, sin MuPDF ni PDFium) que CMake descarga y compila desde su repositorio, en la versión fijada en su adaptador. Todos dibujan con todos los núcleos.
- **[KriptaPDF](https://github.com/Kripta-Studios/KriptaPDF)** (de Kripta Studios; en X `@JinskuKripta`): motor en C11 (AGPL-3.0), **obra derivada de [kret-pdf-engine](https://github.com/no0bie/kret-pdf-engine), de no0bie**: parte de su v0.1.0, adapta piezas de su etiqueta `arena-5f0974a` y conserva su API y su adaptador. Adapta también, con su licencia MIT, el Deflate continuo de la imagen gigante de [Quijote 2](https://github.com/DVerdeV/quijote) v2.0.0 (de DVerdeV), y reimplementa otras ideas de Quijote 2 y de BoquitaPDF; todo acreditado en su `NOTICE`. Lo propio: lista de dibujo por franjas, lector de fuentes incrustadas (TrueType, CFF, Type 1, Type0/CID, sin FreeType), Type3, CCITT, mallas 4/6/7, máscaras, contenido opcional y capas de rendimiento detrás de macros `KRIPTA_*`. Trae libdeflate 1.24 (MIT). Descifra documentos protegidos, lee JBIG2 y JPEG 2000 con código propio y, en macOS, reparte las cadenas largas de rondas modulares de las funciones tipo 4 entre la CPU y la GPU (Metal), con el mismo dibujo. CMake lo descarga y compila desde su repositorio, en la etiqueta fijada (`The_Fellowship_of_the_Ring`, commit `8a7b71b`). Dibuja con todos los núcleos.
- **[Quijote](https://github.com/DVerdeV/quijote)**: motor propio sobre MuPDF 1.28.7, que CMake descarga y compila desde su repositorio, en la versión fijada en su adaptador. Dibuja con motores propios lo que a un rasterizador corriente le cuesta minutos (geometría más fina que un píxel, patrones anidados, funciones larguísimas, imágenes y mallas enormes) y deja el resto a MuPDF. Reparte el trabajo entre todos los núcleos.
- **[Churro](medir/adaptadores/churro/README.md)**: PHP sin librerías de dibujo (solo el zlib de PHP), con analizador, rasterizador e intérprete propios. Lo pesado lo compila él mismo a ARM64, con un compilador escrito en PHP, y lo ejecuta en un proceso aparte. Se mide con PHP 8.6.0 compilado desde su código fuente, con el JIT activado, y reparte los sombreados caros entre los núcleos con procesos (`pcntl_fork`).
- **[Anacleto](medir/adaptadores/anacleto/README.md)**: motor propio en C11 desde cero, sin MuPDF, sin PDFium y sin dependencias externas: analizador, intérprete, descompresor Inflate paralelo, rasterizador, sombreados, transparencia y pool de hilos propios; se compila con `cc -std=c11 -O3 -pthread` desde su código fuente.
- **[vibe-pdf](medir/adaptadores/vibepdf/README.md)**: MuPDF, pero divide cada página en 62.500 baldosas de 4 × 4 píxeles y abre un proceso nuevo por baldosa, que reabre el documento, dibuja la página entera y conserva su trozo. No se mide: con el límite de 90 segundos no terminaría ninguna página (la más rápida, la de los guiones, le llevaría unos 47 minutos).
- **[PDFinitivo](https://github.com/WinixRunFun/PDFinitivo)**: motor propio en Rust, sin MuPDF ni PDFium, que Cargo descarga y compila desde su repositorio, en la versión fijada en `medir/arena.py`. Dibuja con todos los núcleos.
- **[Darkline](https://github.com/anomalyco/darkline)**: lector en Rust de Anomaly, de código abierto (MIT o Apache-2.0). Se mide su motor, el crate `reader-core` (hayro, de Linebender, con sus parches, dibujando en CPU con vello_cpu), compilado desde su repositorio en el commit fijado en `medir/arena.py` y con el adaptador como ejemplo del crate. Dibuja cada página entera como su orden `darkline render`, con los hilos del rasterizador (8 como mucho) y unos pocos más para descomprimir los flujos grandes. Su motor deja de dibujar una página cuando pasa de su presupuesto de seguridad.
- **[ONLYOFFICE](https://github.com/ONLYOFFICE/core)**: su motor de PDF (`PdfFile`, que lee el PDF con un Xpdf modificado y dibuja con su propio rasterizador, sobre AGG), el de las aplicaciones de escritorio y, compilado a WebAssembly, el del visor de ONLYOFFICE Docs. Se usan las librerías oficiales de ONLYOFFICE Desktop Editors 10.0.0 para Mac, con las cabeceras de su repositorio en la misma compilación. Dibuja cada página entera como su visor (`ConvertToPixels`); las fuentes del sistema se cargan antes de abrir el documento.
- **[Galgo](https://github.com/s-counago/galgo)**: motor propio en Rust, sin MuPDF ni PDFium y sin dependencias, que Cargo descarga y compila desde su repositorio, en la versión fijada en `medir/arena.py`. Descomprime cada flujo Deflate con todos los núcleos a la vez y dibuja por área cubierta, también con todos los núcleos.
- **[Centollo PDF](https://github.com/kudedev/centollo-pdf)** 1.4.1 es un motor en Rust (Apache-2.0) con analizador, intérprete y rasterizador propios. En la arena se mide con el perfil predeterminado de CPU, con hasta 32 hilos. Dibuja por franjas, evalúa con SIMD las funciones de tipo 4 compatibles y reduce las imágenes RGB grandes mientras las descomprime. Usa scan-inflate (Apache-2.0) y zlib-rs (Zlib) para Flate, códecs de Hayro (MIT o Apache-2.0) para CCITT, JBIG2 y JPEG 2000, y Chrom Serif (BSD de tres cláusulas) para sustituir Times-Roman cuando no está incrustada. Cargo compila su adaptador `centollo-arena` desde el commit fijado en `medir/arena.py`.
- **[Tinta](https://github.com/ivanheral/tinta)**: visor minimalista en Rust + egui, un solo ejecutable estático. Desde la v0.3.0 trae un motor propio (el crate `tinta-engine`, un rasterizador de cobertura en Rust puro) además de MuPDF: el motor dibuja primero y ya resuelve sombreados (hasta la malla type-5), imágenes, mezclas, transparencia y XObjects; lo que no sabe pintar (texto, imágenes en línea, filtros exóticos) recae en MuPDF, y en documentos de más de 10.000 páginas va solo el motor, porque el recorrido recursivo de páginas de MuPDF se desborda. Desde la v0.3.1 su motor dibuja en paralelo por bandas de filas. Cargo lo descarga y compila desde su repositorio, en la versión fijada en `medir/arena.py`; su binario trae el modo arena integrado (`tinta --arena`), sin adaptador aparte.
- **[Teseo](https://github.com/aintoniodev/teseo)** (de [@aintonio_dev](https://x.com/aintonio_dev)): motor propio en Rust, código público (licencia MITNC-1.0: los permisos de la MIT para todos menos Anthropic y sus filiales), sin MuPDF ni PDFium y sin dependencias, que Cargo descarga y compila desde su repositorio, en el commit fijado en `medir/arena.py`; su binario `teseo` ya es el adaptador. Dibuja con todos los núcleos y, en macOS, reparte las rondas modulares de las funciones tipo 4 entre la CPU y la GPU (Metal, el del sistema); sin GPU, todo en la CPU, con el mismo dibujo.
- **[goPDF](https://github.com/antooro/goPDF)**: motor propio en Go puro, sin cgo, sin MuPDF ni PDFium, con su propio analizador, Deflate y rasterizador por área cubierta (la única dependencia es `golang.org/x/image`, de los autores de Go, para leer fuentes). Se clona en la etiqueta fijada en `medir/arena.py` y se compila con `go build`; su orden `gopdf` ya es el adaptador. Descomprime los flujos Deflate grandes con todos los núcleos, dibuja por franjas con todos los núcleos y compila a código ARM64 las funciones PostScript (tipo 4) que se evalúan por píxel.
- **[ZigZagPdf](https://github.com/Somaliadreams/ZigZagPdf)** (AGPL-3.0): motor propio en Zig 0.15.2, escrito desde la especificación, sin MuPDF ni PDFium y sin dependencias: analizador, Deflate (en paralelo para flujos enormes), intérprete, rasterizador por área, fuentes, imágenes, sombreados y transparencia. CMake lo descarga de su repositorio en la etiqueta fijada en su [adaptador](medir/adaptadores/zigzagpdf/README.md) y lo compila con Zig 0.15.2 (el del sistema o el binario oficial de ziglang.org, con su SHA-256 fijado). Dibuja con todos los núcleos. Compila las funciones PostScript (tipo 4) a un núcleo vectorial y, con un JIT propio, a código ARM64 (NEON); las cadenas modulares `(x, y) -> (y, (x + a·y² + c·y + k) mod d)` (`a` 0 o 1) las reconoce por su forma algebraica y las evalúa con aritmética entera, comprobada al compilar (si no cuadra, usa el núcleo general).
- **[reader-core](https://github.com/caviri/reader-core)** ([demo web](https://caviri.github.io/reader-core/)): motor en Rust puro (AGPL-3.0, `#![forbid(unsafe_code)]`) sobre Hayro y Vello CPU multihilo, sin MuPDF ni PDFium. Cargo lo descarga y compila desde su repositorio en la etiqueta fijada en `medir/arena.py`; su binario `reader-core` ya es el adaptador. Descomprime flujos e imágenes Flate grandes por franjas y evalúa patrones recursivos y sombreados con todos los núcleos.
- **[Cota PDF](https://github.com/robexe7/cotapdf)** (de [@Robexe_](https://x.com/Robexe_)): lector y editor de PDF con motor propio en Rust (MIT), sin MuPDF ni PDFium (usa crates puros de Rust solo para códecs y cifrado). Cargo compila su ejemplo `cota_arena` desde la etiqueta fijada en `medir/arena.py`. Dibuja con todos los núcleos, descomprime flujos Deflate grandes en paralelo y compila a VM SIMD las funciones PostScript tipo 4.
- **[parrocha](https://github.com/jesus-seijas-sp/parrocha)**: motor propio en C++23 (MIT), sin MuPDF ni PDFium y sin dependencias, que CMake descarga y compila desde su repositorio, en la versión fijada en su adaptador; se compila con las opciones de cada arquitectura (AVX2 en x86-64, `-mcpu=apple-m1` en Apple Silicon). Descomprime, analiza y dibuja con todos los núcleos, con el mismo dibujo sea cual sea su número, y compila las funciones PostScript (tipo 4) a un programa de registros con aritmética entera vectorial donde el análisis de rangos lo permite. Las fuentes sin incrustar las dibuja con la del sistema que se llame igual o, si no hay, con las URW base-35.
- **[Legio](https://github.com/CarlosCaoLopez/legio)** (AGPL-3.0): motor en C con MuPDF 1.28.7 de reserva; de MuPDF usa también la lectura del fichero, los objetos y las fuentes. Se clona en la etiqueta fijada en `medir/arena.py`, su `terceros/mupdf.sh` baja MuPDF y comprueba su SHA-256, y se compila con `make`; su binario `legio` ya es el adaptador. Antes del reloj solo crea los hilos y los contextos. Descomprime e interpreta en paralelo, leyendo el contenido según se descomprime, y dibuja por bandas. Sus rutas rápidas (rachas de puntos, rondas módulo p, recortes encadenados, árboles de páginas en cadena, rellenos con muchísimas aristas, mallas en retícula, mosaicos, guiones, rellenos, trazos y letras mucho más finos que un píxel) comprueban una propiedad de los datos y, si no se cumple, siguen el camino normal. Parte de esas condiciones están demostradas en Lean 4; el resto del C está probado, no demostrado.
- **[Solstice](https://github.com/cavearr/solstice-pdf)** (de [@cavearr](https://x.com/cavearr)): motor propio en Rust (MIT o Apache-2.0), sin MuPDF ni PDFium y sin dependencias externas, que Cargo descarga y compila desde su repositorio en la etiqueta fijada en `medir/arena.py`; su binario `solstice` ya es el adaptador. Analizador, descompresor Deflate paralelo, motor de fuentes y rasterizador analítico propios; dibuja con todos los núcleos y, en macOS, acelera las funciones PostScript tipo 4 en GPU (Metal del sistema) con respaldo equivalente en CPU.
- **[Colibrí](https://github.com/albumon/colibri-pdf)**: motor propio en Rust (MIT), sin MuPDF ni PDFium y sin dependencias, que `medir/arena.py` clona en el commit fijado y compila con Cargo; su binario `colibri-arena` ya es el adaptador. Compila las funciones de tipo 4 a código de registros que evalúa 64 puntos a la vez, reparte los sombreados y las páginas pesadas entre todos los núcleos y abandona con un error si una página pasa de 42 s o de 16 GB. Lleva dentro las tipografías de sustitución de Foxit que distribuye PDFium (BSD) y la aproximación de CMYK a RGB de pdf.js (Apache-2.0).
- **[Thorpedf](https://github.com/devruso-php-caca/pdf-arena/tree/main/medir/adaptadores/thorpedf)** (de [imadp7](https://github.com/imadp7)): motor propio en C11 (MIT), sin MuPDF ni PDFium; solo usa zlib. Su código está en `medir/adaptadores/thorpedf/`. Lleva un dibujante para cada tipo de contenido y elige uno por el tamaño y por los operadores que ve al principio de la página.
- **[Corchete](https://github.com/Gmarcoel/corchete)**: lector en Brainfuck, sin MuPDF ni PDFium: un generador en Python escribe el programa (2,5 GB), que lee el PDF, resuelve colores, fuentes y sombreados y dibuja la página, y un traductor propio lo pasa a C para ejecutarlo. Solo usa las ocho órdenes, pero no es Brainfuck puro: las multiplicaciones, las divisiones y parte de los accesos a memoria van como marcas (secuencias que en un intérprete corriente no calculan nada) que su traductor cambia por operaciones de C. El repositorio incluye el generador en Python, el Brainfuck sin comprimir en 48 trozos verificables con SHA-256 y el host. El host no analiza ni reescribe el PDF: lo pasa al motor, por la vía clásica si cabe o por rangos sobre el fichero original si es mayor. `construir.sh` monta y verifica los trozos, traduce el programa y compila el motor y el host. Se clona en el commit fijado en `medir/arena.py`.
- **[Fiuu-Boom](https://github.com/javieratomic/fiuu-boom)** (de [javieratomic](https://github.com/javieratomic)): motor propio en RPG IV (MIT), el lenguaje de los AS/400, sin MuPDF ni PDFium y sin dependencias. Como no hay compilador de RPG para macOS, el repositorio trae el suyo: `rpgc.py` traduce a C un subconjunto de RPG IV en formato libre, y lo compila clang. Se clona en la etiqueta fijada en `medir/arena.py` y su binario ya es el adaptador. Descomprime, interpreta y dibuja con todos los núcleos, sin GPU ni JIT. Las rutas rápidas (contenidos enormes, recortes encadenados, puntos en masa, mosaicos anidados, grupos repetidos, funciones PostScript con pasos repetidos y rondas modulares) comprueban sus condiciones con lo que hay en el PDF y, si no se cumplen, siguen el camino general. Abandona con un error si una página pasa de 35 s de reloj y 15 de CPU. Lleva dentro los CMaps y la lista de glifos de Adobe (BSD-3-Clause) y las codificaciones de Symbol y ZapfDingbats de pdf.js (Apache-2.0).
- **[H1st0ry PDF](https://github.com/felipe9962/h1st0ry-pdf)** (MIT o Apache-2.0): motor propio en Rust, escrito desde la especificación, sin MuPDF ni PDFium y sin dependencias (solo la biblioteca estándar): analizador, Deflate, intérprete, fuentes (Type 1, CFF, TrueType, Type 3), imágenes (JPEG, JPEG 2000, JBIG2, CCITT), color, sombreados, transparencia y rasterizador por área cubierta. Cargo lo descarga de su repositorio en la etiqueta fijada en `medir/arena.py` y lo compila; su binario `h1st0ry` ya es el adaptador. Dibuja con todos los núcleos: descomprime y lee a trozos los flujos Deflate enormes mientras dibuja, y reparte la página en bandas. Lo que queda muy por debajo del píxel (trazos, glifos, mosaicos) lo integra como tinta. Compila las funciones PostScript (tipo 4) a un núcleo vectorial (NEON en ARM64, AVX2 en x86-64). Mide mientras dibuja cuántos bordes distintos caen en los mismos píxeles y, si son muchos y la página es rápida, la repite a 4 × 4 y la reduce (como mucho 20 s entre los dos pases; si no llega, se queda con el primero). Las 14 fuentes estándar sin incrustar las dibuja con TeX Gyre, que lleva dentro.
- **[COBOL PDF](https://github.com/ddmr2811/cobol-pdf)** (de ddmr2811): motor propio en COBOL (AGPL-3.0), sin MuPDF ni PDFium ni bibliotecas de compresión, imagen, fuentes o cifrado. Se clona en la etiqueta fijada en `medir/arena.py`; su `terceros/gnucobol.sh` baja GnuCOBOL 3.2 y GMP 6.3.0, comprueba su SHA-256 y los compila en su carpeta. Su binario `cobolpdf` ya es el adaptador. Reparte las páginas pesadas entre los núcleos con procesos. Los mosaicos repetidos a menos de unos pocos píxeles los pinta con su color medio, y los grupos pequeños que se repiten muchas veces los dibuja una vez y los pega reducidos. Incluye fuentes libres (Liberation, DejaVu y Droid Sans Fallback) y los CMap de Adobe.
- **ASSCII** (de [@LarryWalters_](https://x.com/LarryWalters_)): lector de broma en C, sobre MuPDF 1.28.7, en `medir/adaptadores/asscii/`. MuPDF interpreta la página y un dispositivo propio la convierte en 80 × 40 caracteres ASCII con dos colores ANSI 256 cada uno; nunca la rasteriza. Para la arena, cada carácter se dibuja con su glifo de 8 × 8 y se amplía a 1000 px, así que todas sus pruebas salen N/A: es arte ASCII, no una imagen de la página.
<!-- arena:fin -->
