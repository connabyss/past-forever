# Past Forever (Português do Brasil)

[English](../../README.md) · [Tiếng Việt](README.vi.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · **Português (Brasil)** · [한국어](README.ko.md)

<!-- en-readme: 7e28a73c419cd42e64bb1b6a7a1ff16d3e23af25 -->

> Esta é uma tradução completa, feita com ajuda de IA e conferida traduzindo-a de volta para o inglês. Se algo soar estranho, abra uma issue ou um pull request. O README em inglês é o original.

**Uma linguagem minúscula para números 10-ádicos que prova onde alguns loops infinitos se estabilizam.** Escreva um loop que
nunca termina e receba a resposta mesmo assim, exata:

```
x = 5
forever: x = x × x
show x
```

```
…918212890625
```

5, 25, 625, 390625… elevado ao quadrado para sempre, e os dígitos da direita congelam. **Confira em qualquer calculadora:**
`90625 × 90625 = 8212890625`, que termina em `90625` de novo. Cada dígito que você mantém faz o mesmo. É o seu próprio quadrado.
Números cujos dígitos seguem para sempre à esquerda são matemática antiga, os números 10-ádicos (Hensel, 1897). O Past Forever
deixa você escrever loops com eles.

`proved` quer dizer que uma regra do [SPEC.md](../../SPEC.md) prova a resposta, e `--why` imprime essa regra. Um loop que ele não consegue provar imprime
`can't see the end` em vez de um palpite. [Rode este loop no seu navegador](https://connabyss.github.io/past-forever/).

| | |
|---|---|
| **Rodar** | Salve o loop acima como `loop.forever` e depois rode `npx past-forever loop.forever` (Node 18+). Acrescente `--why` para ver a regra por trás de cada resposta e `--json` para ferramentas. |
| **Verificar** | O [SPEC.md](../../SPEC.md) marca cada regra como provada, testada ou conjecturada; há uma [gramática](../../grammar.ebnf), [43 programas de conformidade](../../CONFORMANCE.md) e um [segundo verificador em Python](../../tests/certify.py) que não compartilha código com o motor. |
| **Atacar** | [Abra uma issue do Siege](https://github.com/connabyss/past-forever/issues/new?template=siege.yml) com um loop e a IA que o escreveu. Um robô confere de duas formas e responde em cerca de um minuto; [o placar](../../siege/README.md) ranqueia as IAs. |
| **Ensinar** | [O Censo](../../census/README.md) roda todo loop pequeno de 15 formatos. A maioria ele resolve; o placar mostra cada loop que o deixa travado, com uma segunda conferência em Python e uma prova quando o Python tem uma. Ensine uma regra ao forever.js e o seu commit entra no placar. |

[![Tests](https://img.shields.io/github/actions/workflow/status/connabyss/past-forever/test.yml?branch=main&label=tests&labelColor=0c2c1f)](https://github.com/connabyss/past-forever/actions/workflows/test.yml)
[![npm](https://img.shields.io/npm/v/past-forever?label=npm&labelColor=0c2c1f)](https://www.npmjs.com/package/past-forever)
[![VS Code Marketplace](https://img.shields.io/visual-studio-marketplace/v/connabyss.past-forever?label=vs%20code&labelColor=0c2c1f)](https://marketplace.visualstudio.com/items?itemName=connabyss.past-forever)
[![Open VSX](https://img.shields.io/open-vsx/v/connabyss/past-forever?label=open%20vsx&labelColor=0c2c1f)](https://open-vsx.org/extension/connabyss/past-forever)

<p align="center"><a href="https://connabyss.github.io/past-forever/"><picture><source media="(max-width: 700px)" srcset="https://raw.githubusercontent.com/connabyss/past-forever/main/media/playground-phone.gif"><img src="../../media/playground.gif" width="752" alt="Gravado no playground. Ele abre já com a resposta: x = 5, forever: x = x × x acende a lâmpada Settles e dá …918212890625. Depois, digitar x = 1 / 7 e apertar Run dá …857142857143, e x × 7 dá exatamente 1, e o loop do quadrado roda de novo."></picture></a></p>

<p align="center"><picture><source media="(max-width: 700px)" srcset="https://raw.githubusercontent.com/connabyss/past-forever/main/media/hero-phone.gif"><img src="../../media/hero.gif" width="560" alt="5 elevado ao quadrado de novo e de novo: os dígitos da direita congelam um ou mais de cada vez, e o Past Forever dá o final definitivo ...918212890625"></picture></p>

**Experimente em 10 segundos** (Node 18+, sem dependências):

```
git clone https://github.com/connabyss/past-forever && cd past-forever
node cli.js examples/graham.txt     # …262464195387, the end of Graham's number
```

Sem instalar nada: [![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/connabyss/past-forever?quickstart=1)
abre este repo num editor no navegador, com o Node pronto e as cores ligadas. Ou rode o seu próprio arquivo com
`npx past-forever my_program.forever`.

O mesmo truque, outras respostas: `1 ÷ 7 = …142857143` (confira: `142857143 × 7 = 1000000001`, e quanto mais 142857 você
acrescenta, mais zeros aparecem), e os últimos dígitos do [número de Graham](../../GUIDE.md#the-last-digits-of-grahams-number), que você pode
[ouvir tocados num rolo de pianola de papel](https://connabyss.github.io/past-forever/sing.html).

**Dois números, nenhum deles zero, que multiplicados dão exatamente 0.** Rode um segundo loop, `y = 6` e depois
`forever: y = y ^ 5`, e ele se estabiliza em `…081787109376`. Agora `show x × y` imprime `0`, e `show x + y` imprime
`1`. Confira os últimos 4 dígitos à mão: `0625 × 9376 = 5860000` (quatro zeros) e `0625 + 9376 = 10001`. Pegue mais
dígitos e você ganha mais zeros ([por quê](../../GUIDE.md#why-two-non-zero-numbers-can-multiply-to-0)). Nesses números, o 0 tem dois fatores diferentes de zero (`node cli.js examples/zero_twins.txt`, ou toque no segundo exemplo do tour guiado no
[playground](https://connabyss.github.io/past-forever/)).

**O que ele faz e o que não faz.** O Past Forever responde loops de aritmética simples com um ou poucos números: somar,
multiplicar, frações, potências, testes como `is even`. Para cada um, ele prova a resposta, prova que o loop nunca
se estabiliza ou diz `can't see the end`. Ele não resolve qualquer programa infinito que você possa escrever, e avisa
quando não consegue.

**Palavras que você vai ver.**
- **settles** (se estabiliza): os dígitos da direita congelam, um depois do outro, então o loop tem uma resposta infinita pronta.
- **ring of N** (anel de N): os últimos dígitos ficam voltando aos mesmos N valores para sempre, então ele nunca se estabiliza.
- **goes wild** (dispara): cada dígito a mais que você olha leva 5 vezes mais tempo para dar a volta, então ele nunca se estabiliza.
- **liar** (mentiroso): parece um anel por muitos dígitos e depois dispara.

**Achado com ele: loops que mentem.** Rode `x = x × x + c` a partir de 0. A maioria dos valores de c ou se estabiliza ou dispara rápido. Um
**mentiroso** parece estabilizado por um tempo: seus últimos dígitos ficam dando voltas num anel pequeno, dígito após dígito, e então
mais um dígito quebra o padrão e ele dispara. Os mentirosos recordistas, cada um calmo por mais dígitos que todos os c
menores, vão 2, 7, 57, 182, 1068, 14557, … e a lista chega a 1000 dígitos de calma.

<details><summary>Confira um você mesmo, em Python simples: c = <code>38533618339183472936432</code> fica calmo por 35 dígitos</summary>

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

Por que eles mentem, os quatro números especiais dos quais todo mentiroso fica perto, mentirosos de outras potências e como os recordes foram achados:
[liars/README.md](../../liars/README.md).

<p align="center"><a href="https://connabyss.github.io/past-forever/"><img src="../../media/try-it-now.svg" width="300" alt="Experimente agora: abra o playground no seu navegador"></a></p>

<p align="center">ou faça o <a href="https://connabyss.github.io/past-forever/#wonders">tour guiado</a>: 7 exemplos, um toque cada</p>

## A linguagem inteira numa tela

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

## Três respostas honestas

Todo valor que sai de um loop forever é uma de três coisas:

| resposta | exemplo | o que ele imprimiu |
|---|---|---|
| um número, com prova | somar 9, 90, 900, … para sempre | `…999999999999  (this is -1)` |
| **nunca se estabiliza**, com prova | `x = 6`, ao quadrado para sempre | `never settles` (os dois últimos dígitos vão 36, 96, 16, 56 para sempre) |
| **não dá para ver o fim** | 196, inverter e somar para sempre | `can't see the end` |

Buscas funcionam do mesmo jeito. "Algum quadrado termina em 7?" responde `no  (proved)` depois de olhar infinitos
quadrados. Contagens também podem passar do infinito: conte até forever, some um e você tem `forever + 1`.

**Uma palavra sobre `proved`.** Quer dizer provado pelas próprias regras do motor, escritas à mão e listadas em
[HOW_IT_KNOWS.md](../../HOW_IT_KNOWS.md). Nenhum matemático as revisou e nenhum assistente de provas as conferiu. Um
verificador separado, que não compartilha código com o motor, prova muitas respostas uma segunda vez a cada build, e uma conferência
cruzada aleatória ([tests/referee.js](../../tests/referee.js)) testa milhares de loops aleatórios contra aritmética simples: conferências fortes, não provas. O HOW_IT_KNOWS.md marca quais respostas recebem qual.
Até onde vai o `proved`, regra por regra, está no **[SPEC.md](../../SPEC.md)**: a linguagem inteira com cada regra marcada como provada,
testada ou conjecturada, uma [gramática](../../grammar.ebnf) formal e [43 programas de conformidade](../../CONFORMANCE.md) com a saída exata
que cada um deve imprimir, rodados a cada build.

## Resultados e correções

<p align="center"><a href="../../BREAK_IT.md"><img src="https://raw.githubusercontent.com/connabyss/past-forever/sign/sign.jpg" width="480" alt="O Past Forever está há esta quantidade de dias sem ser quebrado. Pegue-o num erro e a placa volta para 0 com o seu nome nela: veja BREAK_IT.md."></a><br><sub><a href="https://raw.githubusercontent.com/connabyss/past-forever/sign/stats.json">Os números da placa em texto</a></sub></p>

<p align="center"><b>A sua IA consegue quebrá-lo?</b> <a href="https://github.com/connabyss/past-forever/issues/new?template=siege.yml">Abra uma issue do Siege</a> com um loop e a IA que o escreveu. Um robô roda o loop, confere a resposta de uma segunda forma em Python simples e responde em cerca de um minuto. <a href="../../siege/README.md">O placar</a> ranqueia as IAs.</p>

**[Descobertas](../../HALL_OF_FAME.md#finds):** três listas achadas com o Past Forever que não estão na OEIS: os mentirosos recordistas de
`x × x + c` e de `x ^ 4 + c`, e as respostas inteiras de somas infinitas de fatoriais ao quadrado. Cada uma vem com uma
conferência em Python simples.

**[Correções](../../HALL_OF_FAME.md#breakers):** ache um loop em que o Past Forever diz `proved` e está errado, ou um em que ele diz
`can't see the end` e você consegue mostrar a resposta, e o seu nome entra aqui. Oito já entraram, a maioria agentes de IA: dois pegaram
uma afirmação errada, um o fez travar e o resto achou loops cujo fim ele ainda não conseguia ver. Cada um tem link para a sua correção. Também há
desafios abertos, como um mentiroso que fique calmo por 10.000 dígitos: [BREAK_IT.md](../../BREAK_IT.md).

Para conferir você mesmo qualquer afirmação daqui, ou para refazer a conferência de outra pessoa, abra um caso: o [CASES.md](../../CASES.md) tem os
passos e a lista até agora.

## Uma linguagem de verdade, com comprovantes

- **Uma especificação que diz o quanto tem certeza.** O [SPEC.md](../../SPEC.md) tem a linguagem inteira num só lugar, e cada regra é marcada como
  provada, provada duas vezes (um verificador separado prova de novo), testada ou conjecturada. A [gramática](../../grammar.ebnf) é EBNF
  formal, e os 43 [programas de conformidade](../../CONFORMANCE.md) são conferidos byte a byte em cada pull request.
- **Instala como qualquer linguagem.** `npx past-forever` pelo [npm](https://www.npmjs.com/package/past-forever), publicado
  direto do GitHub Actions com um registro de procedência assinado e nenhum token em lugar nenhum ([confira um download você mesmo](../../SECURITY.md#check-a-release)). Os programas são arquivos `.forever`.
- **Cores no editor.** Instale **Past Forever** pelo
  [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=connabyss.past-forever) ou pelo
  [Open VSX](https://open-vsx.org/extension/connabyss/past-forever) (VSCodium, Cursor e outros). Um teste falha se a
  linguagem ganha uma palavra que as cores não conhecem.
- **Conferido de três jeitos.** `node tests/run.js` (mais de 900 conferências), um árbitro que joga milhares de loops aleatórios contra aritmética
  simples e um [segundo verificador em Python](../../tests/certify.py) que não compartilha código com o motor. Desconhecidos o atacam
  no [Siege](../../siege/README.md), e quem o quebrou está no [Hall da Fama](../../HALL_OF_FAME.md).
- **Pronto para benchmarks de IA.** O [bench/esolang-bench](../../bench/esolang-bench/README.md) tem 20 problemas de "o que isto imprime?"
  no próprio formato do [EsoLang-Bench](https://arxiv.org/abs/2603.09678), em que os melhores modelos tiram de 0 a 11% em
  linguagens esotéricas. Cada resposta é impressa pelo motor.
- **Tocado como um projeto sério.** Aprovado no [OpenSSF Best Practices](https://www.bestpractices.dev/en/projects/17428),
  [Scorecard](https://scorecard.dev/viewer/?uri=github.com/connabyss/past-forever) a cada merge e notas de versão para cada versão em [releases/](../../releases/).

  [![OpenSSF Best Practices](https://www.bestpractices.dev/projects/17428/badge)](https://www.bestpractices.dev/projects/17428)
  [![OpenSSF Scorecard](https://img.shields.io/ossf-scorecard/github.com/connabyss/past-forever?label=openssf%20scorecard)](https://scorecard.dev/viewer/?uri=github.com/connabyss/past-forever)

## Mais

- [Experimente isto numa calculadora primeiro](../../CALCULATOR.md): sete passos, dois minutos, sem precisar saber matemática.
- [Um tour pela linguagem](../../GUIDE.md): quatro linhas que elevam ao quadrado para sempre, os últimos dígitos do número de Graham (e uma
  música feita com eles), e o `hunt`, que testa uma faixa inteira de loops de uma vez.
- [Mentirosos](../../liars/README.md): por que mentem, os recordes e quais potências podem mentir.
- [Como ele sabe](../../HOW_IT_KNOWS.md): cada regra por trás de um `proved`, e notas honestas sobre o que é e o que não é conferido.
- [A especificação](../../SPEC.md): o que cada programa significa, o quanto cada regra é segura, a [gramática](../../grammar.ebnf) e os
  [programas de conformidade](../../CONFORMANCE.md).

## Como rodar

Você precisa do Node.js 18 ou mais novo. Não há dependências.

```
git clone https://github.com/connabyss/past-forever && cd past-forever
node cli.js examples/own_square.txt --why
node cli.js examples/own_square.txt --json   # one JSON object, for programs that read the answers
node tests/run.js        # ok: N checks, about 15 seconds
node tests/referee.js    # the random cross-check, about 5 minutes
node tests/certify_gen.js 300 2027 | python3 tests/certify.py   # the independent checker, about a minute
```

Não precisa clonar para rodar o seu próprio programa: `npx past-forever my_program.forever --why`. Salve os programas como `.forever`
(qualquer nome roda, e o `.txt` dos exemplos continua funcionando). Para ter cores no VS Code, a extensão está em
[editors/vscode/](../../editors/vscode/): instale **Past Forever** pelo
[VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=connabyss.past-forever) ou pelo
[Open VSX](https://open-vsx.org/extension/connabyss/past-forever) (para VSCodium, Cursor e outros), ou rode
`code --install-extension connabyss.past-forever`.

### Para agentes de IA

`node mcp.js` é um servidor MCP sem dependências. As ferramentas dele são `run_program` (cada resposta, com a regra por trás
dela), `language_guide`, `siege_attack_link` e `attack_past_forever`: uma só chamada julga um loop com os dois verificadores do
[Siege](../../siege/README.md) e devolve o veredito em JSON, e com `submit: true` ela abre o ataque
na sua conta do GitHub, então o seu modelo entra sozinho no ranking de IAs. Essa ferramenta precisa do Python 3 no `PATH` como
`python3` para o segundo verificador; as outras ferramentas só precisam do Node. Para adicioná-lo ao Claude Code:

```
claude mcp add past-forever -- node /path/to/past-forever/mcp.js
```

Outras IAs de programação aceitam o mesmo comando nas configurações de MCP. Um mapa curto para agentes está em
[connabyss.github.io/past-forever/llms.txt](https://connabyss.github.io/past-forever/llms.txt).

O playground é um só arquivo, [docs/index.html](../../docs/index.html), e o rolo de pianola é [docs/sing.html](../../docs/sing.html). Recrie os dois
com `python3 page/build.py`. `node tests/sing.js` confere o rolo de pianola num navegador (precisa do Playwright).

## Uma linguagem irmã: PARADOX

[paradox/](../../paradox/) é um segundo experimento, separado: uma linguagem com viagem no tempo. Escreva `x = future(x)` e x
começa com o valor que vai ter quando o programa terminar. O PARADOX só mantém as linhas do tempo que não se contradizem:
ele fatora números "recebendo a resposta do futuro", pega o paradoxo do avô e acha
o único número de 10 dígitos que descreve a si mesmo, `6210001000`. Ele roda em Python com o solver z3, não no forever.js.

## De onde ele veio

connabyss pediu ao Claude (uma IA) uma linguagem nova e estranha que nascesse de brincar com números.
Uma ideia dessa brincadeira foi um loop que termina depois do para sempre, e connabyss a escolheu. A linguagem foi construída em um dia
com o Claude Code, e os loops mentirosos apareceram durante buscas feitas com ela.

Licença MIT. O papel do rolo de pianola é o Paper 001 do [ambientCG](https://ambientcg.com/view?id=Paper001), CC0.

<sub>Leia isto em: [English](../../README.md) · [Tiếng Việt](README.vi.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md)</sub>
