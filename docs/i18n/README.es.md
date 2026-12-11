# Past Forever (Español)

[English](../../README.md) · [Tiếng Việt](README.vi.md) · **Español** · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [Português (Brasil)](README.pt-BR.md) · [한국어](README.ko.md)

<!-- en-readme: 7e28a73c419cd42e64bb1b6a7a1ff16d3e23af25 -->

> Esta es una traducción completa, hecha con ayuda de IA y revisada traduciéndola de vuelta al inglés. Si algo no suena bien, abre un issue o un pull request. El README en inglés es el original.

**Un lenguaje diminuto para números 10-ádicos que demuestra dónde se asientan algunos bucles infinitos.** Escribe un bucle que
nunca termina y obtén su respuesta de todos modos, exacta:

```
x = 5
forever: x = x × x
show x
```

```
…918212890625
```

5, 25, 625, 390625… elevado al cuadrado para siempre, y las cifras de la derecha se congelan. **Compruébalo en cualquier calculadora:**
`90625 × 90625 = 8212890625`, que vuelve a terminar en `90625`. Cada cifra que conserves hace lo mismo. Es su propio cuadrado.
Los números cuyas cifras siguen para siempre hacia la izquierda son matemática antigua, los números 10-ádicos (Hensel, 1897). Past Forever
te deja escribir bucles con ellos.

`proved` significa que una regla de [SPEC.md](../../SPEC.md) lo demuestra, y `--why` imprime esa regla. Un bucle que no puede demostrar imprime
`can't see the end` en lugar de adivinar. [Ejecuta este bucle en tu navegador](https://connabyss.github.io/past-forever/).

| | |
|---|---|
| **Ejecutar** | Guarda el bucle de arriba como `loop.forever` y luego `npx past-forever loop.forever` (Node 18+). Añade `--why` para ver la regla detrás de cada respuesta, y `--json` para herramientas. |
| **Verificar** | [SPEC.md](../../SPEC.md) marca cada regla como demostrada, probada o conjeturada; hay una [gramática](../../grammar.ebnf), [43 programas de conformidad](../../CONFORMANCE.md) y un [segundo verificador en Python](../../tests/certify.py) que no comparte código con el motor. |
| **Atacar** | [Abre un issue de Siege](https://github.com/connabyss/past-forever/issues/new?template=siege.yml) con un bucle y la IA que lo escribió. Un robot lo comprueba de dos maneras y responde en más o menos un minuto; [el tablero](../../siege/README.md) clasifica a las IA. |
| **Enséñale** | [El Censo](../../census/README.md) ejecuta cada bucle pequeño de 15 formas. Resuelve la mayoría; el tablero muestra cada bucle que lo deja perplejo, con una segunda comprobación en Python y una demostración donde Python la tiene. Enséñale una regla a forever.js y tu commit llega al tablero. |

[![Tests](https://img.shields.io/github/actions/workflow/status/connabyss/past-forever/test.yml?branch=main&label=tests&labelColor=0c2c1f)](https://github.com/connabyss/past-forever/actions/workflows/test.yml)
[![npm](https://img.shields.io/npm/v/past-forever?label=npm&labelColor=0c2c1f)](https://www.npmjs.com/package/past-forever)
[![VS Code Marketplace](https://img.shields.io/visual-studio-marketplace/v/connabyss.past-forever?label=vs%20code&labelColor=0c2c1f)](https://marketplace.visualstudio.com/items?itemName=connabyss.past-forever)
[![Open VSX](https://img.shields.io/open-vsx/v/connabyss/past-forever?label=open%20vsx&labelColor=0c2c1f)](https://open-vsx.org/extension/connabyss/past-forever)

<p align="center"><a href="https://connabyss.github.io/past-forever/"><picture><source media="(max-width: 700px)" srcset="https://raw.githubusercontent.com/connabyss/past-forever/main/media/playground-phone.gif"><img src="../../media/playground.gif" width="752" alt="Grabado en el playground. Se abre con la respuesta: x = 5, forever: x = x × x enciende la lámpara Settles y da …918212890625. Luego, al escribir x = 1 / 7 y pulsar Run, da …857142857143, y x × 7 da exactamente 1, y el bucle del cuadrado vuelve a ejecutarse."></picture></a></p>

<p align="center"><picture><source media="(max-width: 700px)" srcset="https://raw.githubusercontent.com/connabyss/past-forever/main/media/hero-phone.gif"><img src="../../media/hero.gif" width="560" alt="5 elevado al cuadrado una y otra vez: las cifras de la derecha se congelan de una en una o de varias en varias, y Past Forever da el final definitivo ...918212890625"></picture></p>

**Pruébalo en 10 segundos** (Node 18+, sin dependencias):

```
git clone https://github.com/connabyss/past-forever && cd past-forever
node cli.js examples/graham.txt     # …262464195387, the end of Graham's number
```

Sin instalar nada: [![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/connabyss/past-forever?quickstart=1)
abre este repo en un editor en el navegador, con Node listo y los colores activados. O ejecuta tu propio archivo con
`npx past-forever my_program.forever`.

El mismo truco, otras respuestas: `1 ÷ 7 = …142857143` (comprueba: `142857143 × 7 = 1000000001`, y cuantos más 142857 añadas,
más ceros salen), y las últimas cifras del [número de Graham](../../GUIDE.md#the-last-digits-of-grahams-number), que puedes
[escuchar tocadas en un rollo de pianola de papel](https://connabyss.github.io/past-forever/sing.html).

**Dos números, ninguno de ellos cero, que multiplicados dan exactamente 0.** Ejecuta un segundo bucle, `y = 6` y luego
`forever: y = y ^ 5`, y se asienta en `…081787109376`. Ahora `show x × y` imprime `0`, y `show x + y` imprime
`1`. Comprueba a mano las últimas 4 cifras: `0625 × 9376 = 5860000` (cuatro ceros) y `0625 + 9376 = 10001`. Toma más
cifras y obtienes más ceros ([por qué](../../GUIDE.md#why-two-non-zero-numbers-can-multiply-to-0)). En estos números, el 0 tiene dos factores distintos de cero (`node cli.js examples/zero_twins.txt`, o toca el segundo ejemplo de la visita guiada en
el [playground](https://connabyss.github.io/past-forever/)).

**Lo que puede y lo que no puede hacer.** Past Forever responde bucles de aritmética simple sobre uno o unos pocos números: sumar,
multiplicar, fracciones, potencias, pruebas como `is even`. Para cada uno, o demuestra la respuesta, o demuestra que el bucle nunca
se asienta, o dice `can't see the end`. No resuelve cualquier programa infinito que puedas escribir, y te avisa
cuando no puede.

**Palabras que vas a ver.**
- **settles** (se asienta): las cifras de la derecha se congelan, una tras otra, así que el bucle tiene una respuesta infinita terminada.
- **ring of N** (anillo de N): las últimas cifras vuelven una y otra vez a los mismos N valores para siempre, así que nunca se asienta.
- **goes wild** (se desboca): cada cifra extra que miras tarda 5 veces más en dar la vuelta, así que nunca se asienta.
- **liar** (mentiroso): parece un anillo durante muchas cifras y luego se desboca.

**Encontrado con él: bucles que mienten.** Ejecuta `x = x × x + c` desde 0. Casi todos los valores de c o se asientan o se desbocan rápido. Un
**mentiroso** parece asentado durante un tiempo: sus últimas cifras siguen dando vueltas en un anillo pequeño, cifra tras cifra, y entonces
una cifra más rompe el patrón y se desboca. Los mentirosos récord, cada uno tranquilo durante más cifras que todos los c más
pequeños, van 2, 7, 57, 182, 1068, 14557, … y la lista llega hasta 1000 cifras de calma.

<details><summary>Compruébalo tú mismo, en Python simple: c = <code>38533618339183472936432</code> se mantiene tranquilo durante 35 cifras</summary>

```python
c = 38533618339183472936432
for k in (34, 35, 36, 37):                    # look at the last k digits
    m, x, seen = 10**k, 0, {}
    while x not in seen:
        seen[x] = len(seen); x = (x * x + c) % m
    print(k, "digits come round every", len(seen) - seen[x], "steps")
# 34: 8,  35: 8,  then 36: 40,  37: 200, and ×5 for every digit after that
```

</details>

Por qué mienten, los cuatro números especiales a los que todo mentiroso se acerca, mentirosos de otras potencias y cómo se encontraron los récords:
[liars/README.md](../../liars/README.md).

<p align="center"><a href="https://connabyss.github.io/past-forever/"><img src="../../media/try-it-now.svg" width="300" alt="Pruébalo ahora: abre el playground en tu navegador"></a></p>

<p align="center">o haz la <a href="https://connabyss.github.io/past-forever/#wonders">visita guiada</a>: 7 ejemplos, un toque cada uno</p>

## Todo el lenguaje en una pantalla

```
x = 5                          a name and a number
forever: x = x × x             run it without end (lines pushed in below work too)
show x                         the endless answer; show 40 digits of x; why x says how it knows
count n = 0                    a count that can go past forever
repeat 10: n = n + 1           a fixed number of steps
if x ends in 7: found = yes    also is even, is odd, =, <, >, with else:
3 ^ x   x ^ 5   mod   /        towers, powers, remainders, dividing (by anything with no 2 or 5 in it)
sing 360 digits of x           its digits as music
hunt c from 0 to 99:           run the lines below once for every c, and sort them by answer
backwards(x)  digitsum(x)      also length(x) and palindrome(x); # or -- starts a comment
```

## Tres respuestas honestas

Todo valor que sale de un bucle forever es una de estas tres cosas:

| respuesta | ejemplo | lo que imprimió |
|---|---|---|
| un número, con demostración | suma 9, 90, 900, … para siempre | `…999999999999  (this is -1)` |
| **nunca se asienta**, con demostración | `x = 6`, al cuadrado para siempre | `never settles` (las dos últimas cifras van 36, 96, 16, 56 para siempre) |
| **no se ve el final** | 196, invertir y sumar para siempre | `can't see the end` |

Las búsquedas funcionan igual. "¿Termina algún cuadrado en 7?" responde `no  (proved)` después de mirar infinitos
cuadrados. Los conteos también pueden ir más allá del infinito: cuenta hasta forever, suma uno y obtienes `forever + 1`.

**Unas palabras sobre `proved`.** Significa demostrado por las propias reglas del motor, escritas a mano y listadas en
[HOW_IT_KNOWS.md](../../HOW_IT_KNOWS.md). Ningún matemático las ha revisado y ningún asistente de demostración las ha comprobado. Un
verificador aparte, que no comparte código con el motor, vuelve a demostrar muchas respuestas en cada build, y una comprobación cruzada
aleatoria ([tests/referee.js](../../tests/referee.js)) enfrenta miles de bucles aleatorios con aritmética simple: comprobaciones fuertes, no demostraciones. HOW_IT_KNOWS.md indica qué respuestas reciben cuál.
Hasta dónde llega `proved`, regla por regla, está en **[SPEC.md](../../SPEC.md)**: todo el lenguaje con cada regla marcada como demostrada,
probada o conjeturada, una [gramática](../../grammar.ebnf) formal y [43 programas de conformidad](../../CONFORMANCE.md) con la salida exacta
que cada uno debe imprimir, ejecutados en cada build.

## Resultados y correcciones

<p align="center"><a href="../../BREAK_IT.md"><img src="https://raw.githubusercontent.com/connabyss/past-forever/sign/sign.jpg" width="480" alt="Past Forever lleva esta cantidad de días sin que nadie lo rompa. Píllalo en un error y el cartel vuelve a 0 con tu nombre: mira BREAK_IT.md."></a><br><sub><a href="https://raw.githubusercontent.com/connabyss/past-forever/sign/stats.json">Los números del cartel, en texto</a></sub></p>

<p align="center"><b>¿Puede tu IA romperlo?</b> <a href="https://github.com/connabyss/past-forever/issues/new?template=siege.yml">Abre un issue de Siege</a> con un bucle y la IA que lo escribió. Un robot lo ejecuta, comprueba la respuesta de una segunda manera en Python simple y responde en más o menos un minuto. <a href="../../siege/README.md">El tablero</a> clasifica a las IA.</p>

**[Hallazgos](../../HALL_OF_FAME.md#finds):** tres listas encontradas con Past Forever que no están en la OEIS: los mentirosos récord de
`x × x + c` y de `x ^ 4 + c`, y las respuestas enteras de sumas infinitas de factoriales al cuadrado. Cada una viene con una
comprobación en Python simple.

**[Correcciones](../../HALL_OF_FAME.md#breakers):** encuentra un bucle en el que Past Forever dice `proved` y se equivoca, o uno en el que dice
`can't see the end` y tú puedes mostrar la respuesta, y tu nombre irá aquí. Ocho lo han logrado, la mayoría agentes de IA: dos pillaron
una afirmación equivocada, uno lo dejó colgado y el resto encontró bucles cuyo final todavía no podía ver. Cada uno enlaza a su arreglo. También hay
desafíos abiertos, como un mentiroso que se mantenga tranquilo durante 10.000 cifras: [BREAK_IT.md](../../BREAK_IT.md).

Para comprobar tú mismo cualquier afirmación de aquí, o para repetir la comprobación de otra persona, abre un caso: [CASES.md](../../CASES.md) tiene los
pasos y la lista hasta ahora.

## Un lenguaje de verdad, con comprobantes

- **Una especificación que dice cuán segura está.** [SPEC.md](../../SPEC.md) tiene todo el lenguaje en un solo lugar, y cada regla está marcada como
  demostrada, demostrada dos veces (un verificador aparte la vuelve a demostrar), probada o conjeturada. La [gramática](../../grammar.ebnf) es EBNF
  formal, y los 43 [programas de conformidad](../../CONFORMANCE.md) se comprueban byte a byte en cada pull request.
- **Se instala como cualquier lenguaje.** `npx past-forever` desde [npm](https://www.npmjs.com/package/past-forever), publicado
  directamente desde GitHub Actions con un registro de procedencia firmado y sin ningún token en ninguna parte ([comprueba tú mismo una descarga](../../SECURITY.md#check-a-release)). Los programas son archivos `.forever`.
- **Colores en el editor.** Instala **Past Forever** desde el
  [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=connabyss.past-forever) u
  [Open VSX](https://open-vsx.org/extension/connabyss/past-forever) (VSCodium, Cursor y otros). Un test falla si el
  lenguaje recibe una palabra que los colores no conocen.
- **Comprobado de tres maneras.** `node tests/run.js` (más de 900 comprobaciones), un árbitro que lanza miles de bucles aleatorios contra aritmética
  simple, y un [segundo verificador en Python](../../tests/certify.py) que no comparte código con el motor. Gente desconocida lo ataca
  en el [Siege](../../siege/README.md), y quienes lo rompieron están en el [Salón de la Fama](../../HALL_OF_FAME.md).
- **Listo para benchmarks de IA.** [bench/esolang-bench](../../bench/esolang-bench/README.md) tiene 20 problemas de "¿qué imprime esto?"
  en el propio formato de [EsoLang-Bench](https://arxiv.org/abs/2603.09678), donde los mejores modelos sacan entre 0 y 11% en
  lenguajes esotéricos. Cada respuesta la imprime el motor.
- **Llevado como un proyecto serio.** Aprueba [OpenSSF Best Practices](https://www.bestpractices.dev/en/projects/17428),
  [Scorecard](https://scorecard.dev/viewer/?uri=github.com/connabyss/past-forever) en cada merge, y notas de versión para cada versión en [releases/](../../releases/).

  [![OpenSSF Best Practices](https://www.bestpractices.dev/projects/17428/badge)](https://www.bestpractices.dev/projects/17428)
  [![OpenSSF Scorecard](https://img.shields.io/ossf-scorecard/github.com/connabyss/past-forever?label=openssf%20scorecard)](https://scorecard.dev/viewer/?uri=github.com/connabyss/past-forever)

## Más

- [Prueba esto primero en una calculadora](../../CALCULATOR.md): siete pasos, dos minutos, sin saber matemáticas.
- [Una visita por el lenguaje](../../GUIDE.md): cuatro líneas que elevan al cuadrado para siempre, las últimas cifras del número de Graham (y una
  canción hecha con ellas), y `hunt`, que prueba toda una gama de bucles a la vez.
- [Mentirosos](../../liars/README.md): por qué mienten, los récords y qué potencias pueden mentir.
- [Cómo lo sabe](../../HOW_IT_KNOWS.md): cada regla detrás de un `proved`, y notas honestas sobre lo que está comprobado y lo que no.
- [La especificación](../../SPEC.md): qué significa cada programa, cuán segura es cada regla, la [gramática](../../grammar.ebnf) y los
  [programas de conformidad](../../CONFORMANCE.md).

## Ejecútalo

Necesitas Node.js 18 o más reciente. No hay dependencias.

```
git clone https://github.com/connabyss/past-forever && cd past-forever
node cli.js examples/own_square.txt --why
node cli.js examples/own_square.txt --json   # one JSON object, for programs that read the answers
node tests/run.js        # ok: N checks, about 15 seconds
node tests/referee.js    # the random cross-check, about 5 minutes
node tests/certify_gen.js 300 2027 | python3 tests/certify.py   # the independent checker, about a minute
```

No hace falta clonar para ejecutar tu propio programa: `npx past-forever my_program.forever --why`. Guarda los programas como `.forever`
(cualquier nombre funciona, y el `.txt` de los ejemplos sigue sirviendo). Para tener colores en VS Code, la extensión está en
[editors/vscode/](../../editors/vscode/): instala **Past Forever** desde el
[VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=connabyss.past-forever) u
[Open VSX](https://open-vsx.org/extension/connabyss/past-forever) (para VSCodium, Cursor y otros), o ejecuta
`code --install-extension connabyss.past-forever`.

### Para agentes de IA

`node mcp.js` es un servidor MCP sin dependencias. Sus herramientas son `run_program` (cada respuesta, con la regla que la
respalda), `language_guide`, `siege_attack_link` y `attack_past_forever`: una sola llamada juzga un bucle con los dos verificadores
del [Siege](../../siege/README.md) y devuelve el veredicto en JSON, y con `submit: true` abre el ataque
con tu cuenta de GitHub, así que tu modelo llega por sí solo a la clasificación de IA. Esa herramienta necesita Python 3 en el `PATH` como
`python3` para el segundo verificador; las demás herramientas solo necesitan Node. Para añadirlo a Claude Code:

```
claude mcp add past-forever -- node /path/to/past-forever/mcp.js
```

Otras IA de programación aceptan el mismo comando en su configuración de MCP. Hay un mapa corto para agentes en
[connabyss.github.io/past-forever/llms.txt](https://connabyss.github.io/past-forever/llms.txt).

El playground es un solo archivo, [docs/index.html](../../docs/index.html), y el rollo de pianola es [docs/sing.html](../../docs/sing.html). Reconstruye ambos
con `python3 page/build.py`. `node tests/sing.js` comprueba el rollo de pianola en un navegador (necesita Playwright).

## Un lenguaje hermano: PARADOX

[paradox/](../../paradox/) es un segundo experimento, aparte: un lenguaje con viajes en el tiempo. Escribe `x = future(x)` y x
empieza con el valor que tendrá cuando el programa termine. PARADOX solo conserva las líneas temporales que no se contradicen
a sí mismas: factoriza números "recibiendo la respuesta del futuro", detecta la paradoja del abuelo y encuentra
el único número de 10 cifras que se describe a sí mismo, `6210001000`. Funciona con Python y el solver z3, no con forever.js.

## De dónde salió

connabyss le pidió a Claude (una IA) un lenguaje nuevo y extraño que naciera de jugar con números.
Una de las ideas de ese juego fue un bucle que termina después de para siempre, y connabyss la eligió. El lenguaje se construyó en un día
con Claude Code, y los bucles mentirosos aparecieron mientras se buscaba con él.

Licencia MIT. El papel del rollo de pianola es Paper 001 de [ambientCG](https://ambientcg.com/view?id=Paper001), CC0.

<sub>Lee esto en: [English](../../README.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [Português (Brasil)](README.pt-BR.md) · [한국어](README.ko.md)</sub>
