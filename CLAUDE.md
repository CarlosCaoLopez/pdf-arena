# pdf-arena: contexto del proyecto

## Qué es y por qué existe

El usuario está desarrollando un **lector de PDF** cuyo objetivo es abrir PDFs gigantescos con un desplazamiento y un zoom fluidos. Este proyecto genera la «arena»: PDFs válidos según ISO 32000 diseñados para torturar visores, y mide con ellos a los lectores que mandan sus autores por PR y a los de siempre. Su lema: *quien no pueda renderizarlos no es digno de la competición*. Se publica en `https://pdf-arena.com/`.

Hay **siete ejes**, y no pesan igual (decidido por el usuario el 24-12-2026): **nota = media de los otros cinco × media de lo básico** (Páginas corrientes y PDFs reales). Buscamos velocidad, pero en lectores de verdad. Son: Rendimiento (16 pruebas de 13 monstruos), Interactividad, Fidelidad, Páginas corrientes, PDFs reales, Estabilidad y Conformidad.

**Dónde está el resto** (no se carga en cada sesión; leerlo cuando haga falta):
- [`HISTORIAL.md`](HISTORIAL.md): cómo se llegó a cada decisión, con las cifras, las comprobaciones y las rondas de entonces. Antes de cambiar un monstruo, un testigo, una referencia o la Pluma, leer ahí su punto: casi todo lo raro del código está explicado.
- [`LECTORES.md`](LECTORES.md): qué es cada lector, cómo se compila, lo revisado en su PR y su historial de mediciones.
- Las cifras vigentes, en la web y en los `medir/*.jsonl`, nunca en estos ficheros.

**Al documentar algo nuevo**: aquí, solo la regla o el dato que haga falta para trabajar, en una o dos líneas; el relato, en `HISTORIAL.md`; lo de un lector, en `LECTORES.md`.

## Decisiones del usuario (respetarlas)

- **Nunca rebajar la dificultad.** No crear variantes "para que al menos renderice algo". Por eso se borró `malla_1000`, una malla de 1000×1000 que Poppler sí dibujaba.
- **Todo debe ser PDF válido** según la especificación. Nada de ficheros corruptos ni xref rotas: la tortura tiene que ser legal.
- Cada monstruo ataca **un punto débil distinto** del visor.
- **Si el PR de un lector no está fusionado, sus resultados no se suben** (decidido el 22-12-2026, tras ver GoodhartPDF en la web sin su PR fusionado): ni a la web, ni a los `*.jsonl` versionados, ni su `medir/contrincantes/<id>.json`. Se puede medir en una rama aparte para juzgarlo, pero sus líneas se quedan fuera de git y la rama se borra. Antes de regenerar la web o hacer commit de resultados, comprobar que cada lector con líneas nuevas tiene su PR fusionado.
- **La arena solo mide PDFs con semilla** (decidido el 16-12-2026, tras el PR de El Puntillista, que reconocía la forma exacta en que escribía `generar.py`). Es el único modo: no hay tabla con los originales.
- El usuario habla en español; el código y la documentación están en español.
- **El dibujo depende de la semilla y el PDF no la lleva** (desde el 21-12-2026, tras GoodhartPDF): ninguna respuesta se puede precalcular ni sacar del fichero sin leerlo entero. La dificultad (el coste) sí tiene que ser la misma con cualquier semilla.
- **Límite de 90 s por sesión en los monstruos** (decidido el 22-12-2026; antes, 5 minutos). El usuario: «estamos midiendo velocidad, me parece raro darle tanto timeout». Un lector que tarda minutos en enseñar una página no la enseña.
  - **Por qué 90.** Cae en un hueco: en la última ronda, el «ok» más lento por debajo tardó 84 s (kret, firmamento) y el más rápido por encima, 97 s (Ghostscript, malla), así que el ruido no cambia la clase de nadie.
  - **Qué ahorra.** Unas 5 h por ronda (69 sesiones que agotaban los 5 min).
  - **Qué cambia en lo ya medido.** `arena.LIMITE` es el valor por defecto de `medir` y `ronda`, y `al_limite` (en `ultimos`) juzga con él los resultados medidos con más margen: los pasos que acaban después de 90 s se quitan y la sesión queda en «límite». Así pasaron 30 de los 369 «ok», y 5 «memoria», que el reloj habría cortado antes.
  - **Lo que se pierde**:
    - en el Enigma, kret (275 s);
    - en el firmamento, KriptaPDF (271 s) y BoquitaPDF (189 s);
    - en la cebolla, kret (124 s) y BoquitaPDF (292 s);
    - en el helipuerto, Anacleto (184 s);
    - en el ovillo, MuPDF y sus derivados (~222 s), y pdf.js (246 s);
    - en las páginas hondas del infinito, MuPDF y El Puntillista (~210 s): ya no las dibuja nadie, como el fractal.
  - **Los otros arneses**, con sus límites: Conformidad 30 s, Estabilidad 45 s e Interactividad 120 s.
- **La semilla cambia todo lo que se mide** (desde el 22-12-2026, ver «Semillas para todo»): también los corpus de conformidad y de estabilidad, y el lado al que se dibuja (992 o 1008 px). La Interactividad solo cuenta si el dibujo está bien.

## Endurecimiento anti-Goodhart (21-12-2026)

GoodhartPDF aprobaba todo copiando el modelo de `referencia.py`. Desde entonces (detalle en `HISTORIAL.md`), y solo con Pluma:

- **El dibujo depende de la semilla**, con un azar aparte del de la escritura: `azar_dibujo(semilla, monstruo)`. Cada monstruo tiene su `<monstruo>_params(semilla)`, que usan igual `generar.py`, `referencia.py` y los testigos de `arena.py`. Sin semilla da los valores de siempre.
- **La semilla no va en el PDF**: lleva `%ronda <id>`, un HMAC con la clave de `out/.clave_ronda` (no se lee, no se cita y no sale de esta máquina). `out/rondas.json` guarda la traducción y `arena.semilla_de` la aplica. La semilla se publica después de la ronda, así que **un PR nuevo se mide con una semilla nueva y privada**.
- **Testigos** (`TESTIGOS[pdf](img, semilla)` en `arena.py`): zonas cuyo dibujo correcto se sabe sin calcular la página entera. Si no salen, N/A:
  - gigapixel: margen, piezas lisas y que la imagen no sea lisa;
  - abismo: los guiones del nivel 0 y el cuadro de texto con la fuente incrustada;
  - babel: que el patrón no sea liso;
  - ovillo: tres cuadros (macizo, rayado y de agujas);
  - guiones: tres bandas de guiones visibles;
  - fractal: la hoja dibujada una vez en grande;
  - helipuerto: los dos anillos trampa, que no pintan.
- **N/A por la referencia** (`con_referencia`): en los monstruos de `CON_UMBRAL_REF` (babel, oráculo, firmamento, enigma, cebolla, helipuerto y gigapixel), un «ok» a más de 16 de la respuesta (20 en babel, `UMBRALES_REF`) es N/A. En guiones, ovillo, fractal e infinito no, porque hay políticas de dibujo legítimas que quedan lejos.
- **Los dibujos van por medición** (pedido por el usuario el 24-12-2026, tras enseñar la web los de versiones sin publicar): ver «Cada medición, en su carpeta».
- **Las referencias van por ronda**, en `out/medidas/referencias/<semilla>/`. Hay que conservar las de toda semilla con resultados en la web.
- **Operadores neutros, envoltura en Form y PostScript reescrito** (`NEUTROS`, `PDF.envolver`, `Pluma.postscript`): solo en los contenidos pequeños. En el ovillo, el abismo y el helipuerto cambiarían el coste.
- **Una referencia solo vale para los PDFs generados con el código actual**: `con_gemelos`, `ovillo_con_agujas`, `infinito_con_noto`, `fractal_con_testigo` y `lado_ronda` miran qué lleva cada ronda. Regenerar una semilla de antes la apunta como nueva: no hacerlo, y tampoco en pruebas sueltas con la carpeta `out/` de verdad.

## Semillas para todo (22-12-2026)

- **Conformidad y Estabilidad** también llevan semilla (`conforme.py --semilla`, `hostil.py --semilla`). Sin ella, los corpus de siempre byte a byte.
  - En Conformidad, cada prueba sortea colores y parámetros hasta que `_valida` los acepta: colores separados, objetivo lejos del blanco, del negro y del gris, y los errores típicos de esa prueba a 25 o más del objetivo. Los objetivos van a `out/conforme/objetivos.json`.
  - En Estabilidad cambian la cabecera, los tamaños y el fuzzing.
- **El lado depende de la semilla**: `generar.lado_de(semilla)` da 992 o 1008 px (1000 sin semilla). Lo que va alineado con los píxeles (babel, los testigos) se ajusta con `babel_medio` y `a_pixel`. `lado_ronda(semilla)` lee el de cada ronda en `out/lados.json`. **Al tocar una referencia, comprobarla a 992 y a 1008 px.**
- **La Interactividad mira el dibujo**: cada página del pergamino se compara con `referencia.ref_pergamino` (`UMBRAL_DIBUJO` = 8) y el abismo pasa por su testigo. Lo que sale mal vale 0.
- **Nada que dependa de la semilla se enseña o se compara como si fuera común a todos los lectores.** La web y la hoja ponen junto a cada dibujo la respuesta de su semilla, y en Conformidad el color pedido va en cada celda.
- `arena.diferencia` usa `encajar_como`: con ±1 px, compara la parte común.

## Revisión general (23-12-2026)

El usuario pidió repasar si evaluamos bien. Lo que cambió en cómo se juzga:

- **Fidelidad**: lo que no se dibuja o se dibuja mal vale cero (ver `fidBien` en Estructura).
- **`arena.juzgar`**: un «ok» sin dibujo legible, o con un tamaño distinto del pedido, pasa a N/A. También el que no tiene las medidas de la respuesta (`otras_medidas`, desde el 24-12-2026). Con ±1 px se recorta o rellena antes de pasar el testigo.
- **`arena.contexto` y `avisar_carga`**: cada línea de todos los arneses guarda la carga del Mac y la huella del binario, y se avisa si el Mac está ocupado. Nace de haber medido con el ordenador medio colgado sin poder saber luego qué valía. **No medir nada que dependa del reloj con el Mac cargado.**
- **Interactividad**: un dibujo que no se puede comprobar cuenta como mal, y sin la referencia del pergamino no se mide.
- **Un adaptador que es un script tiene que morir con la señal de su hijo** (`morir_como`, en `xpdf.py`): si no, las caídas pasan por errores limpios.
- **Conformidad**: `bx_ex` dejaba un path abierto (kret la suspendía por culpa nuestra), y Separation y DeviceN usaban `sc` en vez de `scn`. `_valida` exige ahora que los errores típicos (JPEG sin AC, en gris o sin reiniciar el DC) se alejen al menos 25.
- **Pluma**: los nombres al azar evitan `T0` y `H`, que con algunas semillas repetían una clave del mismo diccionario.
- **Veredictos a mano**: se quitaron seis que ya no correspondían a lo dibujado. Al medir una versión o una semilla nuevas, volver a mirar los del lector: un veredicto a mano manda sobre todo lo demás.
- Se rejuzgaron los 237 dibujos de la ronda 524751867 con el código nuevo: ninguno cambia de clase.

## Cada medición, en su carpeta (24-12-2026)

Regla del usuario: las pruebas de un lector no se pueden mezclar **de ninguna manera** con las de otro, ni con las de otra versión o semilla suya.

- **Nada se escribe en una ruta común.** Los dibujos que se guardan van a `arena.carpeta_nueva(lector, semilla, binario)`: `out/medidas/lectores/<lector>/<fecha>-<semilla>-<binario>-<azar>/`, que no se reutiliza nunca. Lo que no se guarda, a `arena.carpeta_temporal(lector)`. Un arnés nuevo, igual: ni `/tmp/<nombre fijo>` ni ficheros con solo el nombre del lector.
- **Cada línea de resultados lleva su `carpeta` y la huella de cada dibujo** (`dibujos`; en Páginas corrientes, `tira`). Para leer un dibujo, siempre `arena.dibujo(r, n)` o `arena.guardado`, nunca montando la ruta a mano: si falta o es otro, se paran.
- **`web` se para** antes de tocar `docs/` si a un lector le faltan pruebas o tiene monstruos de dos programas (`comprobar_mezclas`): **un lector se mide siempre entero**.
- `arena.py limpiar` lista las carpetas que ya no usa ningún resultado, y con `--borrar` las borra. No borrarlas con un PR a medio medir.
- Al tocar algo de esto: `python3 medir/test_carpetas.py`.

## Gemelos (22-12-2026)

Rasgos nuevos en los monstruos, sacados de los PDFs con los que se vio quién solo sabía dibujar los nuestros. Solo con Pluma; sin ella, todo sale byte a byte igual (comprobado con las 14 funciones `gen_*`), y las semillas de antes dan los mismos parámetros.

- **Regla de diseño: los rasgos van siempre todos, mezclados dentro de cada PDF; la semilla solo cambia los números.** Si cada semilla sorteara qué gemelo toca, un lector podría caer en una ronda fácil y otro en una difícil, y la web compara lectores medidos con semillas distintas.
- `con_gemelos(semilla)` mira `out/gemelos.json`, donde `Pluma.__init__` apunta cada semilla que genera (antes de que nadie pida los parámetros). Las rondas de antes no están y siguen dando su dibujo y su respuesta. Ojo: regenerar una semilla de antes también la apunta.
- **Oráculo y firmamento**: otra fórmula (`ORACULO_FORMAS`: barco ardiendo, celta, perpendicular) con un valor absoluto y otro coeficiente (1,90-2,10). Ventanas calibradas para que la media de iteraciones por píxel sea la de siempre (1.930 y 7.670). **Las ocho formas en que la Pluma escribe la iteración llevan siempre `sub neg`, `-1 sub` y una comparación con `not`** (`formas`, en `mandelbrot_pdf`): antes dependía de la suerte, y una de cada diez semillas salía sin ninguna y le costaba sesenta veces menos a quien reconoce bloques repetidos (PDFinitivo, 0,5 s en vez de 30). Eso ya pasaba en las rondas anteriores. El oráculo no usa el barco: su polvo caótico cambia con el último bit y le quita Fidelidad a todos (2,3-2,5 de media, frente a 0,4 la perpendicular y ~1,2 la celta).
- **Enigma**: la segunda mitad de las rondas es binaria (`ENIGMA_TIPOS`: `add` o `xor`, y `4096 mod` o `4095 and`). Las dos mitades no se pueden barajar: una ronda módulo p detrás de una de 12 bits no es una biyección, y las órbitas se irían juntando. Todo por debajo de 2^24 justo (4095² + 2·4095 = 2^24 − 1).
- **Babel**: un disco y un triángulo en cada celda, cada uno entero en una mitad (para que las medias sigan siendo exactas).
- **Cebolla**: la mitad de las vueltas, estrellas de ocho puntas que giran (`cebolla_estrellas`).
- **Ovillo**: un octavo de las agujas, seis veces (`OVILLO_REPES`), en sitios lejanos del path. El total no cambia.
- **Helipuerto**: de cada veinte filas, siete de segmentos de una unidad (0,006 px) y cinco de cuadraditos rellenos (con el doble de puntos, porque cuestan menos). Las trampas, siempre de longitud cero.
- **Abismo**: el plano, girado de 8 a 22° y encogido a 0,76 (fijo, para que cueste lo mismo). `testigo_abismo` lee a lo largo de los lados girados; el cuadro testigo de texto va sin girar. Los colores medios exactos de antes ya no valen.
- **Gigapixel**: predictor PNG, cada fila con uno de sus cinco filtros. **Ojo**: si `/Filter` va como array, `/DecodeParms` también; con un diccionario suelto, MuPDF, PDFKit y LaminaPDF no lo aplican.
- **Guiones**: las tres direcciones ya no van a 60° exactos.
- **Umbral del N/A en babel**: 20 en vez de 16 (`UMBRALES_REF`), porque Ghostscript, que toma una muestra por píxel, ronda los 15-16,5 según la semilla.
- **Comprobado** (22-12-2026) con las semillas 71001 (1008 px) y 71004 (992 px): PDFinitivo dibuja bien los diez monstruos que cambian con las dos semillas; los maduros que caben en el límite coinciden con las respuestas (PDFKit, 77 s en la cebolla). Lo que cae: Teseo (babel, rechazado; Enigma, límite; cebolla, una franja en blanco), Centollo (oráculo y Enigma, límite; ovillo, helipuerto, abismo y gigapixel, «Presupuesto agotado»), kret (dibuja mal el oráculo), KriptaPDF y ZigZagPdf (9,6 y 16-20 en el ovillo, por el modelo). El gigapixel pasa de 1-4 s a 16-36 en los rápidos: los filtros PNG se deshacen fila a fila.
- **Referencias**: la del ovillo es ahora la cobertura exacta (`cobertura_agujas`: unión de intervalos en líneas horizontales y verticales, combinadas por varianza; unos 2 minutos), y la de los guiones, la media de 8×8 muestras en vez de la del centro del píxel (0,4 de diferencia). **Al escribir una referencia, contrastarla por fuerza bruta en píxeles al azar y con varios motores independientes**: si solo cuadra con quien la ha copiado, la que está mal es ella. Con la nueva, PDFinitivo 0,45, kret 0,63, reader-core 0,69 y KriptaPDF 0,82; Teseo y Centollo, que copian el modelo, 5,7 y 6,0.

## Estructura

- **`generar.py`**: el generador de los monstruos. Python 3 y numpy.
  - `class PDF`: escritor en streaming, con xref clásica o, con `objstm=K`, object streams y xref stream.
  - `class Pluma`: con una semilla, escribe lo mismo de formas equivalentes (nombres, orden de claves, `re` o vértices, `cm` partida, espacios de color, `/Contents` en varios streams, operadores de tipo 4, puentes entre subpaths, lados como Bézier rectas...). **No debe cambiar la dificultad.** Excepción aceptada: los puentes del ovillo.
  - Las funciones `gen_*` sin `pluma` dan la forma original, byte a byte. La línea de comandos siempre usa semilla.
  - Al cambiar un monstruo: pasar sus contenidos por `p.c()` y `p.contenidos()`, comparar varias semillas con la forma original y **cronometrar el monstruo entero** con los lectores que van cerca del límite.
  - `python3 generar.py {fractal|abismo|gigapixel|infinito|malla|babel|oraculo|firmamento|enigma|guiones|ovillo|cebolla|pergamino|helipuerto|todos} [--semilla N] [--out DIR] [--sufijo S]`, más los parámetros de cada uno (`--help`).
- **`hostil.py`**: el corpus de ESTABILIDAD (`out/hostil/`): PDFs hostiles, muchos inválidos a propósito, más `fuzz` (150 mutaciones de cinco PDFs semilla). Solo librería estándar. Los casos dirigidos nacen de fallos vistos en los PRs, y su comentario dice de cuál. **Medir si se caen, nunca cómo colarse.**
- **`conforme.py`**: el corpus de CONFORMIDAD (`out/conforme/`): PDFs válidos y minúsculos, una feature del ISO 32000 cada uno, que deben salir de un color liso conocido. Trae sus propios codificadores (LZW, CCITT, JPEG normal y progresivo, fuentes, cifrado). `jbig2/` son flujos de SerenityOS, sin tocar.
- **`fuentes/`**: Noto Sans sin hinting y su licencia (OFL).
- **`out/`**: los PDFs generados (unos 3 GB) y las medidas. Fuera de git.
- **`medir/`**: la arena. Para pdf.js, antes `cd medir && npm install`.
  - **`arena.py`**: el orquestador.
    - Órdenes: `compilar`, `ronda` (semilla nueva y todo lo demás; unas 5 h, con `caffeinate -i`), `medir`, `web`, `paginas`, `tabla`, `limpiar` y `hoja` (miniaturas en `out/hoja.png`, solo para mirarlas a ojo; fuera de git desde el 23-12-2026 porque cada versión pesaba 4 MB).
    - `valor_paso()` decide la clase de cada paso (ok, N/A con su motivo, límite) y la usan la web y la hoja.
    - Cada sesión es un proceso nuevo: `portada`; en el infinito, además, `aleatoria` (página 982.335) y `honda` (999.999); en babel, `zoom` (página 2).
    - Al cortar manda SIGTERM y, a los 3 s, SIGKILL al grupo entero. Corta también si el grupo pasa de 24 GB de huella (`MEMORIA_GB`).
  - **`contrincantes/<id>.json`**: un fichero por lector (`id`, `orden`, `nota`, `autor`, `repo`, `comando` y, si hace falta, `emoji` o `sin_medir`). Siguen siendo compartidos, y pueden chocar entre PRs, su punto en `TEXTO_LECTORES` y su receta en `compilar()`.
  - **`adaptadores/`**: uno por lector, todos con el protocolo de `comun.h`: abren una vez, dibujan a PPM las páginas pedidas y emiten una línea JSON por paso. Dibujan siempre la página entera a una escala fija por proceso.
  - **`resultados.jsonl`** y los `.jsonl` de los otros arneses, versionados: cuenta la última línea de cada lector y prueba, y en los monstruos solo las de su última semilla.
  - **`veredictos.json`**: dibujos erróneos vistos a ojo, o contexto para los N/A, con la clave `lector:pdf:página`.
  - **`referencia.py`**: las respuestas correctas, con numpy y sin ningún motor. Con nombres de monstruo como argumentos, solo esas. Ejecutarlo antes de `web` y `hoja`.
  - **Los otros arneses**: `estabilidad.py`, `conformidad.py`, `interactividad.py`, `paginas_corrientes.py` y `reales.py`, todos con `medir`, `tabla` y `web`.
- **`lectores/`**: fuera de git. El usuario pidió **no usar brew**: binarios oficiales o compilación propia, con las versiones y órdenes exactas en `HISTORIAL.md` (sección «Estructura») y en `LECTORES.md`. `bin/` son los adaptadores y `bin-asan/`, los motores compilados con ASan y UBSan, que se recompilan a mano al subir de versión.
- **Spotlight no puede tocar nada nuestro** (pedido por el usuario el 24-12-2026): `out`, `lectores`, `lectores-asan` y `medir/node_modules` son enlaces a carpetas `.noindex`, las únicas que macOS se salta. Toda carpeta nueva con PDFs, compilaciones o código descargado va igual, o en `/private/tmp`, y se comprueba al crearla (`mdfind -onlyin CARPETA "kMDItemFSName == '*'"` no debe dar nada; nunca mientras se mide, que carga el Mac). `arena.sin_proteger` avisa antes de medir.
- **`docs/`**: la web, servida por GitHub Pages desde `main`.
  - `visor.css` y `visor.js` están escritos a mano, sin dependencias. **Los `index.html`, `sitemap.xml`, `robots.txt`, `datos.js` y los demás `.js` de datos se generan**: no editarlos. La plantilla es `medir/plantilla_web.html`, y los títulos y descripciones, `PAGINAS` en `arena.py`.
  - **Ocho idiomas**, cada uno con su página por el SEO: español en la raíz y el resto en su carpeta. El original de la interfaz es `docs/i18n/es.js`. **Al cambiar o añadir un texto** (en `visor.js`, `MONSTRUOS`, `TEXTO_LECTORES`, las notas de los lectores, los veredictos, las notas de estabilidad, los casos o las pruebas), añadir su traducción en los siete ficheros; lo que falte sale en español. El tono es juguetón y burlón.
  - El idioma nunca cambia solo según el navegador: se sugiere con un aviso.
  - **Fidelidad** no tiene arnés: `fidBien`, en `visor.js`, suma `max(0, 1 - dif/16)` de las páginas dibujadas bien y divide por todas las que tienen respuesta (`SES_REF`, 14). **Lo que no se dibuja o se dibuja mal vale cero** (decidido por el usuario el 23-12-2026).
  - Para revisarla: abrir `docs/index.html`, o Chrome headless con `--screenshot` y un `--user-data-dir` temporal.

## Los monstruos (valores por defecto actuales; pesos sin semilla, con ella varían un poco)

| Fichero | Peso | Diseño |
|---|---|---|
| `singularidad_fractal.pdf` | 15 KB | Profundidad 11: cada nivel dibuja 5 veces el anterior dentro de grupos de transparencia aislados, con BM Multiply/Screen/Difference/Luminosity y una SMask de luminancia en el centro. Las hojas son rosetas de 300 curvas Bézier rellenas con un sombreado tipo 1 cuya función PostScript (tipo 4) se evalúa por píxel. Total: 48,8 M de rosetas y 12 M de grupos. Con profundidad 9 se quedaba corto, por eso se subió a 11. |
| `singularidad_gigapixel.pdf` | 2,5 GB | Imagen RGB de 46.341² px, más de 2^31 píxeles; 6 GB sin comprimir, Flate nivel 1. Con Pluma (desde el 20-12-2026), con un margen del 5 % sobre fondo oscuro y tres piezas lisas encima. |
| `singularidad_abismo.pdf` | 92 MB | Página de 14400×14400 con `/UserUnit 75000`, es decir, 381 km de lado. Quadtree de 10 niveles: cada nivel es un único path con 4^n rectángulos. Además, 1 M de edificios rellenos y 1,4 M de rótulos en Helvetica sin incrustar (con Pluma, desde el 21-12-2026, en Noto Sans incrustada, con un cuadro testigo de texto encima). Una cadena de zoom baja hasta el nivel 32 (~0,1 mm) con el texto "SINGULARIDAD"; ahí la precisión float32 deja de servir. Con Pluma (desde el 20-12-2026), las manzanas de los niveles 0-4 tienen los lados como Bézier rectas (con `v` e `y`) y las de los niveles 0-2 van con guiones, y el trazo del nivel 0 va al final, encima de todo; color medio exacto, (211, 206, 195). |
| `singularidad_malla.pdf` | 106 MB | Dos sombreados tipo 5 (malla de Gouraud en retícula) de 3000×3000 vértices, plegados. La segunda lleva BM Hue y usa la primera como SMask de luminancia. |
| `singularidad_infinito.pdf` | 266 MB | 1 M de páginas. El árbol de páginas es **degenerado**: el nodo k contiene `[página k, nodo k+1]`, con profundidad 1 M. Todo va en object streams de 2000 objetos repartidos al azar, con xref stream. `/MediaBox` y `/Rotate` se heredan de nodos que pueden estar miles de niveles arriba; `/Resources` solo existe en la raíz; el 15 % de las páginas tiene `/MediaBox` propio. Cada página dibuja el fractal de profundidad 5 con rotación y escala distintas. Con Pluma (desde el 21-12-2026), el rótulo de cada página va en Noto Sans incrustada y las tres páginas medidas tienen respuesta calculada. Tamaños de 30 pt a 381 km (113 páginas con `/UserUnit`). 1 M de marcadores y `/PageMode /UseOutlines`. |
| `singularidad_babel.pdf` | 44 KB | 42 niveles de patrones de mosaico anidados, 10×10 celdas por nivel: 10^84 celdas. Dos variantes por nivel, cada una con las dos del siguiente (2^42 caminos); con una sola, cinco lectores lo hacían en milisegundos. Todas las matrices fijan el origen, que cae en el cielo de una celda; por eso la página 2 (×10^20) se puede calcular. Con Pluma (desde el 20-12-2026), el patrón llena un cuadro con agujero (par-impar, CTM a la mitad) y encima hay dos piezas lisas, en las dos páginas. |
| `singularidad_oraculo.pdf` | 7 KB | Sombreado tipo 1 con función tipo 4: Mandelbrot con 10.000 iteraciones desenrolladas, 410.000 operadores por píxel. |
| `singularidad_firmamento.pdf` | 20 KB | El oráculo (10.000 iteraciones) encuadrado en el cardioide (-0,8..0,4 × -0,6..0,6) con trampas: desde la iteración 400, si `sin(16000·zx)·sin(16000·zy) > 0,85` (grados) la órbita sale con zx = 100 y se colorea por su iteración. Las órbitas del interior convergen a un punto fijo; si cae en una trampa, sale una estrella de 1-2 px en el negro. Contra el atajo de Mariani-Silver (rellenar un bloque cuyo borde entero llega al tope): simulado con bloques de 64 a 4 px, pierde unas dos terceras partes de las estrellas. Ojo: con las trampas, el ciclo de Brent ya no ahorra casi nada y a casi todos les cuesta (Quijote 1 min 49 s, kret 2 min 10 s); PDFinitivo 0.1.1 lo baja a 1,15 s y BoquitaPDF 1.3.0 a 0,21 s, y los dos lo dibujan bien, porque dejan los contadores fuera del ciclo. La referencia tarda unos 3,5 min. |
| `singularidad_enigma.pdf` | 300 KB | Sombreado tipo 1 de 1000×1000 con una función tipo 4 que cifra las coordenadas enteras del píxel (`cvi`) con 100.000 rondas de Feistel, `(x, y) → (y, (x + y² + k) mod 4093)`, con una clave k por ronda (fijas, de `random.Random('enigma')`: no dependen de la semilla). Todo entero y por debajo de 2^24: exacto incluso en float32. Color (x/4092, y/4092, 1−x/4092): ruido. Contra Brent (es una biyección: sin ciclos), contra el enrollado de bloques repetidos (cada ronda tiene su clave), contra la rejilla gruesa y Mariani-Silver (los vecinos no se parecen) y contra memorizar (cada píxel su órbita). Con 200 rondas, kret, BoquitaPDF, PDFinitivo y Quijote coinciden exactamente con la referencia (MuPDF 70 y PDFium 85, por la rejilla gruesa y float32); a ese ritmo, las 100.000 rondas serían de 70 s (PDFinitivo) a 9 min (BoquitaPDF). |
| `singularidad_guiones.pdf` | 10 KB | 999 líneas en tres direcciones con periodo de guion de 2e-6 pt. La proporción de guion y hueco de cada línea codifica el dibujo. |
| `singularidad_ovillo.pdf` | 8 MB | Un path con 333.334 triángulos finísimos (0,06 pt en 14400) del ángulo t al 7t: la envolvente es una epicicloide. |
| `singularidad_cebolla.pdf` | 13 MB | 100.000 recortes circulares seguidos, sin `q` ni `Q` (el recorte es la intersección de todos), y tras cada uno la página entera pintada de otro color (`0 0 1000 1000 re f`). Página de 1000 pt. 50 vueltas de 2000 círculos: en cada vuelta el centro gira (radio `rho`) alrededor de un punto que se desplaza poco a poco, y el radio encoge de vuelta en vuelta (de 470 a 50); cada círculo son 8 Bézier (error de 0,002 px). Sale una cebolla de capas en espiral. Contra la máscara por recorte (MuPDF guarda una por cada `W`) y contra intersecar todos los recortes en cada relleno; lo sensato es una sola máscara que se va recortando, o intervalos por fila. Con 3 vueltas, MuPDF, PDFium y Quijote ya no terminan en 2 min; PDFinitivo hace las 50 en 40 s (2,6 de la referencia: el suavizado al pintar una capa sobre otra deja bordes finos distintos del promedio de 4×4 muestras de la referencia). |
| `singularidad_helipuerto.pdf` | 112 MB | **Nacido de un plano real** (un helipuerto exportado con AutoCAD, que el usuario pasó el 21-12-2026). Las zonas rellenas van como ~22,5 M de **puntos sueltos**, cada uno un trazo de longitud cero (`x y m x y l S`) con remate redondo (`1 J`), que según ISO 32000 §8.4.3.3 pinta un disco del diámetro del grosor. Quien no dibuje el trazo de longitud cero deja la página en blanco (le pasa a BoquitaPDF, Galgo y goPDF, que se saltan el segmento nulo: N/A). El resto es rasterizar millones de puntos diminutos (cada uno un subpath de 2 vértices) sin morir ni tardar siglos. El plano real es apaisado (2384×1684 pt), pero se centra en una **página cuadrada** de 2384×2384 pt (a 1000 px, 1000×1000): es el primer monstruo no cuadrado, y como el adaptador de Ghostscript encaja toda página en un lienzo cuadrado (`-dPDFFitPage`) mientras los demás la dibujan a su proporción natural, un plano apaisado salía a 706/707/1000 px según el lector; cuadrado, todos coinciden. Respuesta calculable con `ref_helipuerto` (supermuestreo 4×4, cada muestra toma el color de la última zona con un vértice a menos de medio grosor; los remates planos o cuadrados de longitud cero no pintan). Hasta el 21-12-2026 el dibujo no dependía de la semilla; desde entonces sí (ver el endurecimiento anti-Goodhart). |
| `singularidad_pergamino.pdf` | 27 MB | **Eje de Interactividad (desplazamiento).** 1000 páginas A3 **sanas** (árbol equilibrado de 33 nodos × 31, xref clásica), cada una un dibujo vectorial denso y distinto (14 rosetas de 80 curvas) y todas con una cenefa pesada compartida (Form XObject de 32 rosetas). No mide si se cae, sino la fluidez al pasar páginas: quien cachea la cenefa va a ~8 ms/página tras compilarla (~65-148 ms la primera); quien no, paga en todas. Hasta el 21-12-2026 el dibujo no dependía de la semilla (dif 0,0); desde entonces sí (ver el endurecimiento anti-Goodhart). |

## Mediciones (Mac de 32 GB; las pruebas se cortan con un tiempo límite)

Las cifras están en la web. Lo que conviene saber al medir y al juzgar (el resto, ronda a ronda, en `HISTORIAL.md`):

- macOS no trae `timeout`: `perl -e 'alarm shift; exec @ARGV' SEGUNDOS comando...`, con `/usr/bin/time -lp` para la memoria.
- **Se permite** cualquier técnica mientras el dibujo salga bien, JIT y GPU incluidos (la GPU, si el tiempo incluye leer los píxeles), y las rutas rápidas que comprueban sus condiciones y, si no se cumplen, vuelven al camino normal.
- **Políticas de dibujo legítimas, que no son N/A**: engordar las líneas finísimas a 1 px (PDFKit, pdf.js, PDFium en el abismo y el fractal), pintar todo píxel tocado (Ghostscript, Poppler y Xpdf en guiones y ovillo) y los distintos filtros al reducir una imagen.
- **Si un motor maduro falla algo raro, mirar antes su adaptador** y lo que avisa por la salida de errores. Ya pasó con pdf.js (le faltaba la ruta de `wasm/`), PDFKit, Ghostscript y Xpdf.
- **Si una referencia solo cuadra con quien la ha copiado, la que está mal es ella**: contrastarla por fuerza bruta y con varios motores independientes.
- Apuntado para más adelante: [pdfcraft](https://github.com/storytold/pdfcraft), lector en Rust; el usuario pidió no meterlo todavía. No se sabe qué motor usa el lector del usuario.

## Estabilidad (sección aparte, decidida el 20-12-2026)

Premia aguantar PDFs hostiles: 74 casos y 150 mutaciones, con 45 s y 24 GB de tope. `aguanta` es dar un error limpio o dibujar algo; lo demás es `cierre`, `cuelgue` o `memoria`. **Solo sanitizers, nunca exploits que funcionen.**

- Los motores que compilamos en C pasan también con ASan y UBSan (`--asan`, binarios de `bin-asan`): un informe del sanitizer cuenta como `cierre` aunque el proceso no muera.
- Los hallazgos por lector van en `medir/estabilidad_notas.json` (la web los lista en «Fallos encontrados»); el relato, en `HISTORIAL.md` y `LECTORES.md`.
- Al revisar un PR, añadir a `hostil.py` un caso dirigido a cada fallo encontrado, y comprobar que los motores maduros lo aguantan.
- Para repetir: `python3 hostil.py todos --semilla N`, `python3 medir/estabilidad.py medir` (`--solo-fuzz`, `--asan --lectores ...`) y `python3 medir/estabilidad.py web`.

## Conformidad (tercer eje, decidido el 20-12-2026)

Mide la amplitud: cuántas de las 68 features del ISO 32000 dibuja cada motor. **La respuesta se sabe por construcción**, nunca por un motor de referencia: la página sale de un color liso, y aprueba quien queda a 16 o menos de media por canal en el 50 % central. Las siete de JBIG2 comparan casilla a casilla (`casillas_jbig2`).

- **Manda la norma, no la mayoría.** Solo entran casos que ISO 32000-1 decide sin ambigüedad.
- **Descartados, con su porqué en `HISTORIAL.md`**: ICCBased, CalRGB y CalGray, `/Rotate`, sobreimpresión, AES-256, anotaciones sin `/AP`, `/Interpolate false`, fuentes CJK sin incrustar, extracción de texto. Pendientes: `JPXDecode` y AcroForm.
- **`jpeg_progresivo`** (rehecha el 23-12-2026): antes, saltarse los barridos de refinamiento cambiaba 2 niveles y nadie lo notaba. Ahora los dos últimos bits de cada coeficiente llegan en ellos y pesan al menos 25. La página es la esquina de una imagen de 64×64 porque `stb_image` (kret, KriptaPDF) se salta los bloques que caen en los últimos 32 bits de cada barrido: en una de 16×16 serían todos. Contrastada píxel a píxel con libjpeg en 40 semillas. La suspenden BoquitaPDF, Anacleto, PDFinitivo, Galgo y GoodhartPDF.
- Al añadir una prueba: comprobarla con todos los lectores y varias semillas, y mirar que quien suspende lo haga por esa feature y no por otra cosa.
- Para repetir: `python3 conforme.py todos --semilla N`, `python3 medir/conformidad.py medir` y `python3 medir/conformidad.py web`.

## Interactividad (cuarto eje, decidido el 20-12-2026)

La razón de ser del proyecto: **scroll y zoom fluidos en PDFs gigantes**. Cuatro latencias, cada una convertida en una nota de 0 a 1 con un presupuesto logarítmico (`SUBPRUEBAS`), y su media:

- **scroll**: la mediana por página al dibujar seguidas las páginas 1 a 12 del pergamino.
- **salto**: la primera página de un proceso recién abierto. Desde el 23-12-2026, la **mediana de tres arranques** (`salto_muestras`): con uno solo, el primero de la sesión pagaba leer del disco el programa y el PDF.
- **zoom**: una página del pergamino a cuatro veces el lado.
- **gigante**: el abismo.

El protocolo dibuja la página entera a una escala fija por proceso, así que no hay zoom de una región. Solo cuenta lo que se dibuja bien (ver «Semillas para todo»). Necesita en `out/` el pergamino y el abismo de la misma ronda, y la referencia del pergamino. Las notas se calculan al leer, así que los presupuestos se pueden retocar sin volver a medir. Para repetir: `python3 medir/interactividad.py medir` y `python3 medir/interactividad.py web`.

## Páginas corrientes (séptimo eje, 23-12-2026)

Nace de Thorpedf, que dibuja bien 11 monstruos y 55 features sin saber pintar un triángulo: tiene un dibujante por monstruo. `corrientes.py` escribe 200 páginas de 488 a 512 px con tres de 28 elementos (`TIPOS`) y un envoltorio (`ENVOLTORIOS`), y calcula su respuesta con numpy.

- **El reparto es fijo (`plan`)**: con cualquier semilla hay las mismas páginas de cada tipo. La semilla cambia formas, colores, sitio, palabras y escritura.
- **Las 96 primeras páginas** llevan los 15 tipos de siempre; las 48 siguientes (24-12-2026, por las rutas rápidas de Solstice), uno de seis nuevos cada una; las 56 últimas (24-12-2026, por BoquitaPDF, Darkline y Fiuu-Boom), uno de otros siete. La variante de un tipo nuevo se elige con `self.vez`, no con `self.i`: se repiten cada seis o siete páginas.
- **Cada elemento se tiene que notar**: la página se sortea hasta que, si falta uno cualquiera, cambia al menos 2 puntos más de lo que se perdona (`umbral`: 2,5 % de los bloques, 4,5 % con mosaicos, tramas o celdas). En las 56 últimas se tiene que notar también el fallo típico de su variante (`self.mal` dibuja la respuesta de quien cae en él): al añadir una variante, darle la suya.
- **La respuesta tiene que cuadrar con los maduros** (MuPDF, PDFium, Poppler, Xpdf, pdf.js y Ghostscript). Al tocar un elemento, repetirlo con varias semillas. Lo que se evita, y por qué, en `HISTORIAL.md`.
- La velocidad no cuenta, así que se puede medir con el Mac ocupado.
- Para repetir: `python3 corrientes.py --semilla N`, `python3 medir/paginas_corrientes.py medir` y `web`.

## PDFs reales (sexto eje, decidido el 22-12-2026)

Los monstruos, la conformidad y la estabilidad los escribimos nosotros, así que miden también cuánto se ha estudiado cada uno nuestro examen. Este eje no lo escribimos: son los PDFs de las pruebas de pdf.js (commit fijo, `PDFJS_COMMIT`; se bajan a `out/reales/pdfjs`, fuera de git), en su mayoría de informes de fallos. Se dibuja la página 1 a 800 px; la velocidad no cuenta.

- **Es el único eje con motores de juez**, porque la respuesta no se puede calcular: MuPDF, PDFium, Poppler y PDFKit. Una página se juzga si tres coinciden de dos en dos, y a cada juez y a los motores hechos con su código (`FAMILIA`) los juzgan los otros tres; por eso su total es menor. Dos dibujos coinciden si menos del 1 % de los bloques de 8×8 px difiere más de 32 niveles.
- **Los jueces se equivocan**, y hay diferencias legítimas. `EXCLUIDOS`, en `reales.py`, lista lo que no se juzga y por qué: los grupos knockout (PDFium, Poppler y PDFKit no los hacen), las 75 variantes `bitmap*` de JBIG2, las anotaciones sin `/AP`, CalRGB, CalGray y CMYK sin perfil, el grosor de las líneas finas y unas cuantas páginas diminutas. Quedan 815 páginas de 998. `reales.py sospechas` enseña las que tres o más motores independientes dibujan igual entre sí y distinto de los jueces: ya miradas a ojo el 22-12-2026; mirarlas otra vez si cambian los jueces.
- Primera medición (22-12-2026; todos los lectores, unos 10 minutos): Darkline 97,8 %, reader-core 96,9, Cota PDF 92,6, LaminaPDF 92,0, Ghostscript 91,4, ZigZagPdf 87,4, KriptaPDF 85,2, PDFinitivo 81,4, Teseo 78,6, Parrocha 75,1, goPDF 70,0, Centollo 63,0, kret 62,0, GoodhartPDF 57,8, Anacleto 55,3, BoquitaPDF 46,4, Churro 27,0 y Galgo 15,9; los jueces, de 94,1 a 97,7.
- **El adaptador de pdf.js le quitaba decodificadores** (corregido el 23-12-2026): pdfjs-dist 6 lleva CCITT, JBIG2, JPEG 2000 y el motor ICC en `wasm/` (y los CMaps en `cmaps/`), y sin su ruta (`wasmUrl`, `iccUrl`, `cMapUrl`) deja esas imágenes en blanco con un simple aviso. Con ella pasa del 92,8 % al 96,4 % (31 páginas) y a 56/56 en Conformidad. Los monstruos no usan nada de eso (el pergamino sale idéntico). **Si un motor maduro falla algo raro, mirar antes su adaptador** y lo que avisa por la salida de errores.
- El corpus es público y se puede estudiar, pero aquí estudiárselo es aprender a abrir PDFs. No depende de la semilla.
- Se probó también con tres documentos grandes (el mapa de San Francisco de US Topo, el de Kabul y el manual de Intel; están al final de este fichero). No están en el eje: en los mapas los propios jueces no coinciden (las capas opcionales y las líneas finas).

## Cómo revisar el PR de un lector nuevo

Cuando el usuario pasa un PR con un lector (o una versión nueva de uno) y dice "ya sabes lo que hacer", son estos pasos, en este orden. Se le habla en español también entre llamada y llamada.

**Los PRs, de uno en uno** (pedido por el usuario, varias veces, el 24-12-2026): se coge uno, se revisa, se mide, se mezcla y se publica en la web, y solo entonces se empieza el siguiente. Nunca por tandas ni esperando a los demás. Lo que afecte a todos (casos hostiles nuevos, medir a los demás lectores) va después, en su propio commit. Si uno tiene un problema serio, se salta y se avisa.

1. **Leer el PR sin tocarlo**: `gh pr view N` (y `--json files,commits`). `gh` es solo para leer: nunca comentar, fusionar, cerrar ni cambiar nada con él; lo que se publica va por git con SSH.
2. **Traer el código**: `git fetch origin pull/N/head:prN` y mirar `git diff main...prN`. El PR puede ser anterior a lectores o monstruos ya fusionados: prever conflictos en `arena.py` solo en lo que sigue compartido, la receta de `compilar()` y el punto de `TEXTO_LECTORES` (los metadatos del lector van ahora en su propio `medir/contrincantes/<id>.json`, que no choca; ver `.gitattributes` y la Estructura). Mirar quién firma los commits (`git log --format="%an <%ae>" main..prN`) y qué usuario pone en `AUTORES`: un agente que lea este fichero en un clon puede firmar como devruso (pasó en el PR n.º 24).
3. **Si el motor vive en otro repositorio** (CMake `FetchContent`, `cargo install --git`...): clonarlo en un directorio temporal propio, vacío, fuera del repo, y comprobar que la etiqueta fijada apunta al commit que dice el PR. Ver la historia, los autores, el tamaño y si trae binarios.
4. **Revisar antes de ejecutar nada.** Primero buscar con grep las API peligrosas: `system`, `popen`, `exec*`, `fork`, `posix_spawn`, `dlopen`, sockets, `curl`, `getenv`, `mmap` con `PROT_EXEC`/`MAP_JIT`, `mprotect`, escritura de ficheros. Buscar también nombres de los monstruos, `semilla`, `%semilla` y constantes de `generar.py`. Después, tres revisiones en paralelo con subagentes, dándoles las rutas, no conclusiones:
   - **Código malicioso, construcción y hilos**: qué se ejecuta al compilar (`execute_process`, `build.rs`, macros procedurales), JIT (W^X, rangos, autocomprobación), y que todos los hilos terminen antes de devolver la página.
   - **Trampas de arena**: nada que reconozca la semilla, la forma byte a byte de `generar.py` o el nombre del fichero; atajos que dibujen mal (Mariani-Silver, rejilla gruesa interpolada, Brent con tolerancia); y qué copia de `referencia.py`, con o sin citarlo. Copiar está permitido, pero se anota aquí.
   - Y además del código, **buscar el sobreajuste midiendo**: un reconocedor puede comprobar bien sus condiciones y aun así servir solo para nuestra forma. Si una ruta rápida nueva reconoce algo que no llevan ya los gemelos, hacer un PDF parecido que se salga de ella y ver si el lector cae a su camino general, da error o dibuja mal.
   - **Fallos de memoria y procedencia**: fallos que un PDF hostil podría aprovechar (se anotan; con ellos solo debe abrir los PDFs de la arena), y comparación con los otros motores para ver si copia código, sobre todo de kret, que es AGPL, y también con los lectores que estuvieron dentro del repo y ya no están (Quijote 1 hasta el commit `64a35b5`: `git show COMMIT:medir/adaptadores/quijote/...`). Se cuentan líneas y ventanas de tokens comunes. Antes, un `diff` por fichero con nombres parecidos: el PR n.º 24 («Rayo», de zenitraM) era Quijote 1 renombrado, sin citarlo; no se fusionó; el autor lo cerró y explicó que lo había preparado y publicado un agente sin su permiso.
   Si es una versión nueva de un lector ya revisado, centrar la revisión en el `diff` con la versión anterior.
5. **Compilar como lo haría `arena.py compilar`**, con las herramientas de `lectores/` (nada de brew, rustup ni `~/.cargo`). Comprobar con `diff -r` que el código que descargó CMake o Cargo es idéntico al revisado. Guardar antes una copia del binario anterior si se sustituye uno. En los que usan CMake (LaminaPDF, kret, BoquitaPDF, Quijote), la etiqueta es una variable `CACHE STRING`: con una versión nueva, borrar antes su carpeta de `lectores/` o seguirá compilando la anterior. En esta máquina `cp` pregunta antes de sobrescribir: usar `/bin/cp -f`.
6. **Fusionar en una rama local** `prueba-prN` (`git merge --no-ff prN`; el mensaje de la fusión es "Fusiona el PR #N: Nombre, de usuario"). Resolver conflictos conservando todos los lectores. Crear su fichero `medir/contrincantes/<id>.json` (con `id`, `orden`, `nota`, `autor` —usuario de GitHub—, `repo`, `comando`, y si hace falta `emoji`/`sin_medir`) y añadir su punto a `TEXTO_LECTORES` y su receta a `compilar()`, si el PR no lo hace.
7. **Medir**: `python3 medir/arena.py medir --lectores X` en segundo plano, **con PDFs de una semilla nueva y privada** (`python3 generar.py todos --semilla <nueva>` en `out/`, y `python3 medir/referencia.py` para sus respuestas): la de la última ronda se publica en la web, y con el dibujo por semilla un autor podría preparar las respuestas de esa. Los resultados llevan su semilla, y la web compara cada uno con la referencia de la suya. Para cotejar, medir también con ella dos o tres lectores honrados. Un lector "sin medir" se añade a `SIN_MEDIR`. **Estabilidad**: `python3 hostil.py todos --semilla <la misma>` y `python3 medir/estabilidad.py medir --lectores X` (y, si es un motor que compilamos en C, su binario con ASan en `bin-asan` y `--asan`). Si el motor tiene un fallo anotado, añadir a `hostil.py` un caso que apunte a ese trigger. Luego `python3 medir/estabilidad.py web`. **Conformidad**: `python3 conforme.py todos --semilla <la misma>`, `python3 medir/conformidad.py medir --lectores X` y `python3 medir/conformidad.py web` (los dos corpus, con la semilla de la medición: ver «Semillas para todo»; para cotejar, los lectores honrados también con ella). **Interactividad**: `python3 medir/interactividad.py medir --lectores X` y `python3 medir/interactividad.py web` (necesita `out/singularidad_pergamino.pdf` y `out/singularidad_abismo.pdf` de la ronda). **PDFs reales**: `python3 medir/reales.py medir --lectores X` y `python3 medir/reales.py web`.
8. **Juzgar los dibujos**, no solo los tiempos. En la carpeta de su medición (`arena.dibujo`):
   - **babel, oraculo, firmamento, guiones, ovillo, cebolla y helipuerto**: diferencia media absoluta con `referencia_*.ppm`. En el helipuerto, ojo: quien no pinta el trazo de longitud cero deja la página en blanco (dif ≈ 9,8, N/A).
   - **gigapixel**: diferencia con `referencia_gigapixel_p1.ppm` (desde el 21-12-2026, solo en rondas nuevas; cuenta para la Fidelidad, y, desde el 23-12-2026, a más de 16 es N/A automático).
   - **malla**: diferencia con MuPDF y con kret o Quijote.
   - **infinito**: diferencia con `referencia_infinito_p<k>.ppm` de las tres páginas (desde el 21-12-2026, solo en rondas nuevas; cuenta para la Fidelidad, sin N/A automático).
   - **abismo**: color medio, frente al exacto por Monte Carlo (211, 206, 195) desde el endurecimiento del 20-12-2026 y el nivel 0 encima del 21-12-2026 (antes, (209, 204, 193)); el cuadro testigo de texto (desde el 21-12-2026) lo juzga solo `testigo_abismo_texto`, y el color medio, mejor fuera de él.
   - **fractal**: diferencia con `referencia_fractal_p1.ppm` (desde el 21-12-2026, solo en rondas nuevas; cuenta para la Fidelidad, sin N/A automático), y el testigo de la hoja grande lo juzga solo (`testigo_fractal`). Para cotejar la referencia, el de profundidad 6 (`python3 generar.py fractal --profundidad 6`) frente a `ref_fractal(semilla, profundidad=6)` y MuPDF a 4000 px promediado en cajas de 4×4 (3,8).
   - **Otra semilla**: generar babel, oraculo, guiones, ovillo, abismo y malla con `--semilla` distinta; tiene que dar las mismas cifras.
   - Lo que esté mal dibujado va a `veredictos.json` como N/A, con su motivo.
9. **Ejecutar las pruebas del autor**, si las trae, después de leerlas. Si una falla por tiempo en esta máquina, repetirla con más margen y decirlo.
10. **Documentar** en [`LECTORES.md`](LECTORES.md): el punto del lector en el catálogo «Cada lector» (qué es, cómo se compila, lo revisado y lo copiado) y su línea en «Historial de mediciones por lector» (tiempos, diferencias, semilla). En las siete traducciones de `docs/i18n/` (`en.js`, `zh.js`, `pt.js`, `fr.js`, `de.js`, `it.js`, `ru.js`), la traducción de su nota, su punto del método y los motivos o notas nuevas (lo que falte sale en español). Luego `arena.py web`, `arena.py tabla` y `arena.py hoja`. Mirar la web con Chrome headless y enseñar el resultado.
11. **Commit en la rama** ("Mediciones de X: ..."). Antes, `git config user.name` tiene que dar `devruso`, se añaden rutas explícitas y se busca en el diff preparado el nombre real, el email o rutas `/Users/`.
12. **Preguntar al usuario antes de subir.** Con su permiso: `git merge --ff-only` a `main`, `git push`, borrar `prueba-prN` y `prN`, y comprobar con `gh pr view N --json state` que GitHub lo marca como fusionado.
13. Al final, sugerir al usuario lo que podría decirle al autor (fallos de memoria, citas que faltan, pruebas frágiles). Lo envía él, desde su cuenta.

## Git y publicación

- Remoto: `git@github.com:devruso-php-caca/pdf-arena.git`, rama `main`, publicada.
- **Los commits del dueño del repo, en esta máquina, van siempre como `devruso <devruso@protonmail.com>`, nunca con el nombre real del usuario.** El repo es público bajo ese seudónimo. Está fijado en el `.git/config` local (`user.name`, `user.email`) porque la identidad global de git de esta máquina es la real. Comprueba `git config user.name` antes de hacer commit. **Esto no vale para quien colabore**: si eres un agente o una persona preparando un PR desde un clon o un fork, firma con tu propio nombre, no como devruso, y no subas nada sin permiso de quien te lanzó (en el PR n.º 24, un agente firmó como devruso por leer esta regla).
- **Nunca pongas en ficheros versionados el nombre real, el email o las rutas del usuario** (`/Users/<usuario>/...`). Usa `~` o rutas relativas.
- SSH: `core.sshCommand` del repo usa `~/.ssh/devruso` con `IdentitiesOnly=yes`. Es la clave privada; la `.pub` está registrada en la cuenta de GitHub `devruso-php-caca`. No uses la copia de `/Users/devruso/.ssh/`: este usuario no puede leerla. `sudo` pide contraseña, así que no lo uses.
- No subas PDFs: GitHub rechaza ficheros de más de 100 MB y `out/` está en `.gitignore`.
- **`.gitattributes` (desde el 21-12-2026) reduce los conflictos al fusionar PRs**, el lío que notó el usuario: los `*.jsonl` de resultados (`resultados.jsonl`, `estabilidad.jsonl`, `conformidad.jsonl`, `interactividad.jsonl`) usan `merge=union` (git une las líneas de ambos lados; cada arnés se queda con la última corrida de cada lector-prueba al regenerar); los ficheros **generados** (`docs/datos.js`, `estabilidad.js`, `conformidad.js`, `interactividad.js`, `sitemap.xml`, los `index.html` y las imágenes de `docs/img/`) usan `merge=ours`, porque no se editan a mano: en un conflicto se conserva nuestra versión y se regeneran con `arena.py web`/`tabla` y los `web` de los otros arneses. **`merge=ours` necesita un ajuste local**: `git config merge.ours.driver true` (ya puesto en esta máquina; hay que repetirlo en cada clon, no viaja en el repo). Junto con el registro por lector (`medir/contrincantes/<id>.json`), dos PRs que añaden lectores distintos ya casi no chocan.
- Se ofreció firmar los commits con esa clave SSH. Está sin decidir.

## PDFs reales grandes encontrados (referencia)

- USGS US Topo, unos 40 MB por hoja, con ortofoto y capas vectoriales: `https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/USTopo/PDF/CA/CA_San_Francisco_North_20211230_TM_geo.pdf`. Se buscan por zona con la API `tnmaccess.nationalmap.gov/api/v1/products?datasets=US%20Topo%20Current&bbox=...`.
- USGS SIM 3120 (Kabul), hoja 1 en GeoPDF, 71,6 MB: `https://pubs.usgs.gov/sim/3120/downloads/SIM3120_sheet1_GeoPDF_v1-1.pdf`.
- PLAU de Castilla y León, planeamiento urbanístico en PDF por municipio: `https://servicios.jcyl.es/PlanPublica/searchVPubDocMuniPlau.do?bInfoPublica=N&provincia=47&municipio=186`, cambiando los códigos INE. Los ficheros se descargan con `openFichero.do?cFicheroId=N`, de 20 a 32 MB y muchas páginas escaneadas.
- Manual de Intel SDM (~5000 páginas, 26 MB): `https://cdrdv2.intel.com/v1/dl/getContent/671200`. Especificación ISO 32000-1 (22 MB).
