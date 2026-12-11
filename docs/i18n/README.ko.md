# Past Forever (한국어)

[English](../../README.md) · [Tiếng Việt](README.vi.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [Português (Brasil)](README.pt-BR.md) · **한국어**

<!-- en-readme: 7e28a73c419cd42e64bb1b6a7a1ff16d3e23af25 -->

> 이 문서는 AI의 도움을 받아 만든 전체 번역이며, 다시 영어로 옮겨 보며 확인했습니다. 어색한 부분이 있으면 issue나 pull request를 열어 주세요. 원문은 영어 README입니다.

**10-adic 수를 위한 아주 작은 언어로, 어떤 무한 루프가 어디에 자리 잡는지를 증명합니다.** 끝나지 않는 루프를 써도,
답을 정확하게 받을 수 있습니다:

```
x = 5
forever: x = x × x
show x
```

```
…918212890625
```

5, 25, 625, 390625… 영원히 제곱하면 오른쪽 자릿수들이 굳어집니다. **아무 계산기로나 확인해 보세요:**
`90625 × 90625 = 8212890625`, 이번에도 `90625`로 끝납니다. 몇 자리를 남기든 똑같습니다. 이 수는 자기 자신의 제곱입니다.
자릿수가 왼쪽으로 영원히 이어지는 수는 오래된 수학으로, 10-adic 수(Hensel, 1897)라고 합니다. Past Forever에서는
이 수로 루프를 쓸 수 있습니다.

`proved`는 [SPEC.md](../../SPEC.md)의 규칙이 그것을 증명한다는 뜻이고, `--why`는 그 규칙을 출력합니다. 증명할 수 없는 루프는 추측하는 대신
`can't see the end`를 출력합니다. [이 루프를 브라우저에서 실행해 보세요](https://connabyss.github.io/past-forever/).

| | |
|---|---|
| **실행** | 위 루프를 `loop.forever`로 저장한 다음 `npx past-forever loop.forever`를 실행하세요(Node 18+). `--why`를 붙이면 각 답 뒤의 규칙을, `--json`을 붙이면 도구용 출력을 볼 수 있습니다. |
| **검증** | [SPEC.md](../../SPEC.md)는 모든 규칙에 증명됨, 테스트됨, 추측 중 하나를 표시합니다. [문법](../../grammar.ebnf), [43개의 적합성 프로그램](../../CONFORMANCE.md), 그리고 엔진과 코드를 전혀 공유하지 않는 [Python으로 된 두 번째 검사기](../../tests/certify.py)도 있습니다. |
| **공격** | 루프 하나와 그 루프를 쓴 AI를 적어 [Siege issue를 여세요](https://github.com/connabyss/past-forever/issues/new?template=siege.yml). 로봇이 두 가지 방법으로 확인하고 1분쯤 뒤에 답합니다. [순위표](../../siege/README.md)가 AI들의 순위를 매깁니다. |
| **가르치기** | [인구 조사(Census)](../../census/README.md)는 15가지 모양의 작은 루프를 모두 실행합니다. 대부분은 풉니다. 보드에는 막힌 루프가 모두 올라오며, Python으로 한 두 번째 확인과, Python에 증명이 있는 경우 그 증명이 함께 붙습니다. forever.js에 규칙 하나를 가르치면 여러분의 커밋이 보드에 오릅니다. |

[![Tests](https://img.shields.io/github/actions/workflow/status/connabyss/past-forever/test.yml?branch=main&label=tests&labelColor=0c2c1f)](https://github.com/connabyss/past-forever/actions/workflows/test.yml)
[![npm](https://img.shields.io/npm/v/past-forever?label=npm&labelColor=0c2c1f)](https://www.npmjs.com/package/past-forever)
[![VS Code Marketplace](https://img.shields.io/visual-studio-marketplace/v/connabyss.past-forever?label=vs%20code&labelColor=0c2c1f)](https://marketplace.visualstudio.com/items?itemName=connabyss.past-forever)
[![Open VSX](https://img.shields.io/open-vsx/v/connabyss/past-forever?label=open%20vsx&labelColor=0c2c1f)](https://open-vsx.org/extension/connabyss/past-forever)

<p align="center"><a href="https://connabyss.github.io/past-forever/"><picture><source media="(max-width: 700px)" srcset="https://raw.githubusercontent.com/connabyss/past-forever/main/media/playground-phone.gif"><img src="../../media/playground.gif" width="752" alt="playground에서 녹화한 화면. 열자마자 답이 나옵니다: x = 5, forever: x = x × x가 Settles 램프를 켜고 …918212890625를 냅니다. 이어서 x = 1 / 7을 입력하고 Run을 누르면 …857142857143이 나오고, x × 7은 정확히 1이 되며, 제곱 루프가 다시 돕니다."></picture></a></p>

<p align="center"><picture><source media="(max-width: 700px)" srcset="https://raw.githubusercontent.com/connabyss/past-forever/main/media/hero-phone.gif"><img src="../../media/hero.gif" width="560" alt="5를 거듭 제곱하면 오른쪽 자릿수가 한 번에 하나 또는 여러 개씩 굳어지고, Past Forever가 최종 끝자리 ...918212890625를 내놓습니다"></picture></p>

**10초 만에 써 보기** (Node 18+, 의존성 없음):

```
git clone https://github.com/connabyss/past-forever && cd past-forever
node cli.js examples/graham.txt     # …262464195387, the end of Graham's number
```

설치가 전혀 필요 없는 방법도 있습니다: [![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/connabyss/past-forever?quickstart=1)
를 누르면 Node가 준비되고 색이 켜진 브라우저 편집기에서 이 저장소가 열립니다. 아니면
`npx past-forever my_program.forever`로 직접 만든 파일을 실행하세요.

같은 요령, 다른 답들: `1 ÷ 7 = …142857143`(확인: `142857143 × 7 = 1000000001`, 142857을 더 많이 붙일수록
0이 더 많아집니다), 그리고 [그레이엄 수](../../GUIDE.md#the-last-digits-of-grahams-number)의 마지막 자릿수들. 이것은
[종이 피아노 롤로 연주되는 것을 들어 볼 수 있습니다](https://connabyss.github.io/past-forever/sing.html).

**둘 다 0이 아닌데 곱하면 정확히 0이 되는 두 수.** 두 번째 루프, `y = 6` 다음에
`forever: y = y ^ 5`를 실행하면 `…081787109376`에 자리 잡습니다. 이제 `show x × y`는 `0`을, `show x + y`는
`1`을 출력합니다. 마지막 4자리를 손으로 확인해 보세요: `0625 × 9376 = 5860000`(0이 네 개), `0625 + 9376 = 10001`. 자릿수를
더 많이 잡으면 0도 더 많아집니다([이유](../../GUIDE.md#why-two-non-zero-numbers-can-multiply-to-0)). 이 수들 안에서는 0이 0이 아닌 두 인수를 가집니다(`node cli.js examples/zero_twins.txt`, 또는
[playground](https://connabyss.github.io/past-forever/)의 가이드 투어에서 두 번째 예제를 누르세요).

**할 수 있는 것과 없는 것.** Past Forever는 하나 또는 몇 개의 수에 대한 평범한 산술 루프에 답합니다: 덧셈,
곱셈, 분수, 거듭제곱, `is even` 같은 판정. 각 루프마다 답을 증명하거나, 루프가 결코
자리 잡지 않는다는 것을 증명하거나, `can't see the end`라고 말합니다. 여러분이 쓸 수 있는 모든 무한 프로그램을 푸는 것은 아니며,
못 풀 때는 그렇다고 알려 줍니다.

**자주 보게 될 단어.**
- **settles**(자리 잡음): 오른쪽 자릿수가 하나씩 차례로 굳어져서, 루프가 완성된 끝없는 답을 갖습니다.
- **ring of N**(길이 N의 고리): 마지막 자릿수들이 같은 N개의 값을 영원히 돌고 돌아서, 결코 자리 잡지 않습니다.
- **goes wild**(날뛰기): 자릿수를 하나 더 볼 때마다 한 바퀴 도는 데 5배 오래 걸려서, 결코 자리 잡지 않습니다.
- **liar**(거짓말쟁이): 많은 자릿수 동안 고리처럼 보이다가, 그다음 날뛰기 시작합니다.

**이걸로 찾아낸 것: 거짓말하는 루프.** `x = x × x + c`를 0부터 실행하세요. c 값 대부분은 자리 잡거나 금방 날뛰기 시작합니다.
**거짓말쟁이**는 한동안 자리 잡은 것처럼 보입니다: 마지막 자릿수들이 한 자리씩 작은 고리 안에서 계속 돌다가,
한 자리 더 가면 패턴이 깨지고 날뛰기 시작합니다. 기록 거짓말쟁이들은(각각 자기보다 작은 모든 c보다 더 많은 자릿수 동안 잠잠한 것들)
2, 7, 57, 182, 1068, 14557, … 로 이어지고, 이 목록은 잠잠한 자릿수 1000까지 갑니다.

<details><summary>평범한 Python으로 직접 확인해 보세요: c = <code>38533618339183472936432</code>는 35자리 동안 잠잠합니다</summary>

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

왜 거짓말을 하는지, 모든 거짓말쟁이가 가까이 있는 네 개의 특별한 수, 다른 거듭제곱의 거짓말쟁이, 그리고 기록을 어떻게 찾았는지는 여기에:
[liars/README.md](../../liars/README.md).

<p align="center"><a href="https://connabyss.github.io/past-forever/"><img src="../../media/try-it-now.svg" width="300" alt="지금 써 보기: 브라우저에서 playground 열기"></a></p>

<p align="center">또는 <a href="https://connabyss.github.io/past-forever/#wonders">가이드 투어</a>로: 예제 7개, 각각 한 번만 누르면 됩니다</p>

## 한 화면에 담은 언어 전체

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

## 정직한 세 가지 답

forever 루프에서 나오는 값은 모두 다음 셋 중 하나입니다:

| 답 | 예 | 출력된 것 |
|---|---|---|
| 증명이 붙은 수 | 9, 90, 900, …을 영원히 더하기 | `…999999999999  (this is -1)` |
| 증명이 붙은 **결코 자리 잡지 않음** | `x = 6`, 영원히 제곱 | `never settles` (마지막 두 자리가 36, 96, 16, 56을 영원히 돎) |
| **끝이 보이지 않음** | 196, 뒤집어서 더하기를 영원히 | `can't see the end` |

검색도 똑같이 동작합니다. "7로 끝나는 제곱수가 있을까?"는 무한히 많은 제곱수를 살펴본 뒤 `no  (proved)`라고 답합니다.
세기도 영원 너머까지 갈 수 있습니다: forever까지 센 다음 하나를 더하면 `forever + 1`이 됩니다.

**`proved`에 대해 한마디.** 이것은 엔진이 직접 손으로 쓴 규칙으로 증명했다는 뜻이며, 그 규칙은
[HOW_IT_KNOWS.md](../../HOW_IT_KNOWS.md)에 정리되어 있습니다. 어떤 수학자도 검토하지 않았고, 어떤 증명 보조기도 검사하지 않았습니다.
엔진과 코드를 공유하지 않는 별도의 검사기가 빌드할 때마다 많은 답을 한 번 더 증명하고, 무작위
교차 검사([tests/referee.js](../../tests/referee.js))가 수천 개의 무작위 루프를 평범한 산술과 맞춰 봅니다: 강력한 검사이지만 증명은 아닙니다. 어떤 답이 어느 쪽을 거쳤는지는 HOW_IT_KNOWS.md에 표시되어 있습니다.
`proved`가 규칙별로 어디까지 미치는지는 **[SPEC.md](../../SPEC.md) 문서**에 있습니다: 모든 규칙에 증명됨, 테스트됨, 추측이 표시된
언어 전체, 형식 [문법](../../grammar.ebnf), 그리고 각각 출력해야 할 정확한 결과가 정해진 [43개의 적합성 프로그램](../../CONFORMANCE.md).
이것들은 빌드할 때마다 실행됩니다.

## 결과와 정정

<p align="center"><a href="../../BREAK_IT.md"><img src="https://raw.githubusercontent.com/connabyss/past-forever/sign/sign.jpg" width="480" alt="Past Forever는 이만큼의 날 동안 깨지지 않았습니다. 잘못을 잡아내면 표지판이 여러분의 이름과 함께 0으로 떨어집니다: BREAK_IT.md를 보세요."></a><br><sub><a href="https://raw.githubusercontent.com/connabyss/past-forever/sign/stats.json">표지판의 숫자를 텍스트로</a></sub></p>

<p align="center"><b>여러분의 AI는 이걸 깰 수 있을까요?</b> 루프 하나와 그 루프를 쓴 AI를 적어 <a href="https://github.com/connabyss/past-forever/issues/new?template=siege.yml">Siege issue를 여세요</a>. 로봇이 실행하고, 평범한 Python으로 답을 한 번 더 다른 방법으로 확인한 뒤 1분쯤 뒤에 답합니다. <a href="../../siege/README.md">순위표</a>가 AI들의 순위를 매깁니다.</p>

**[발견](../../HALL_OF_FAME.md#finds):** Past Forever로 찾은, OEIS에 없는 세 수열: `x × x + c`와 `x ^ 4 + c`의
기록 거짓말쟁이, 그리고 계승의 제곱을 끝없이 더한 합의 정수 답. 각각 평범한 Python으로 한
확인이 함께 있습니다.

**[정정](../../HALL_OF_FAME.md#breakers):** Past Forever가 `proved`라고 했는데 틀린 루프, 또는
`can't see the end`라고 했는데 여러분이 답을 보여 줄 수 있는 루프를 찾으면, 여러분의 이름이 여기에 오릅니다. 지금까지 여덟이 해냈고, 대부분 AI 에이전트입니다: 둘은
잘못된 주장을 잡아냈고, 하나는 멈춰 버리게 만들었고, 나머지는 당시 끝을 보지 못하던 루프를 찾았습니다. 각각 해당 수정으로 링크되어 있습니다.
열려 있는 도전 과제도 있습니다. 예를 들어 10,000자리 동안 잠잠한 거짓말쟁이: [BREAK_IT.md](../../BREAK_IT.md).

여기 나온 주장을 직접 확인하거나 다른 사람의 확인을 다시 돌려 보려면, 케이스를 여세요: [CASES.md](../../CASES.md)에
절차와 지금까지의 목록이 있습니다.

## 근거가 있는 진짜 언어

- **얼마나 확실한지 말해 주는 명세.** [SPEC.md](../../SPEC.md)에는 언어 전체가 한곳에 있고, 모든 규칙에
  증명됨, 이중 증명됨(별도의 검사기가 다시 증명), 테스트됨, 추측 중 하나가 표시되어 있습니다. [문법](../../grammar.ebnf)은 형식
  EBNF이고, 43개의 [적합성 프로그램](../../CONFORMANCE.md)은 pull request마다 바이트 단위로 검사됩니다.
- **다른 언어처럼 설치됩니다.** [npm](https://www.npmjs.com/package/past-forever)에서 `npx past-forever`. GitHub Actions에서
  바로 배포되며, 서명된 출처(provenance) 기록이 있고 토큰은 어디에도 쓰지 않습니다([다운로드를 직접 확인하기](../../SECURITY.md#check-a-release)). 프로그램은 `.forever` 파일입니다.
- **편집기 색 입히기.** **Past Forever**를
  [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=connabyss.past-forever)나
  [Open VSX](https://open-vsx.org/extension/connabyss/past-forever)(VSCodium, Cursor 등)에서 설치하세요. 색 입히기가 모르는 단어가
  언어에 추가되면 테스트가 실패합니다.
- **세 가지 방법으로 검사.** `node tests/run.js`(900개 이상의 검사), 수천 개의 무작위 루프를 평범한 산술과 맞춰 보는
  심판, 그리고 엔진과 코드를 공유하지 않는 [Python으로 된 두 번째 검사기](../../tests/certify.py). 낯선 사람들이
  [Siege](../../siege/README.md)에서 이것을 공격하고, 깨뜨린 사람들은 [명예의 전당](../../HALL_OF_FAME.md)에 있습니다.
- **AI 벤치마크에 바로 쓸 수 있습니다.** [bench/esolang-bench](../../bench/esolang-bench/README.md)에는 "이건 무엇을 출력할까?" 문제 20개가
  [EsoLang-Bench](https://arxiv.org/abs/2603.09678) 고유 형식으로 들어 있습니다. 이 벤치마크에서 최상위 모델도
  난해한 프로그래밍 언어에서 0~11%밖에 못 맞힙니다. 모든 답은 엔진이 출력한 것입니다.
- **진지한 프로젝트처럼 운영됩니다.** [OpenSSF Best Practices](https://www.bestpractices.dev/en/projects/17428) 통과,
  병합할 때마다 [Scorecard](https://scorecard.dev/viewer/?uri=github.com/connabyss/past-forever), 그리고 모든 버전의 릴리스 노트가 [releases/](../../releases/)에 있습니다.

  [![OpenSSF Best Practices](https://www.bestpractices.dev/projects/17428/badge)](https://www.bestpractices.dev/projects/17428)
  [![OpenSSF Scorecard](https://img.shields.io/ossf-scorecard/github.com/connabyss/past-forever?label=openssf%20scorecard)](https://scorecard.dev/viewer/?uri=github.com/connabyss/past-forever)

## 더 알아보기

- [먼저 계산기로 해 보기](../../CALCULATOR.md): 일곱 단계, 2분, 수학 지식은 필요 없습니다.
- [언어 둘러보기](../../GUIDE.md): 영원히 제곱하는 네 줄, 그레이엄 수의 마지막 자릿수(와 그것으로 만든
  노래), 그리고 한 범위의 루프를 한꺼번에 시험하는 `hunt`.
- [거짓말쟁이](../../liars/README.md): 왜 거짓말을 하는지, 기록들, 그리고 어떤 거듭제곱이 거짓말을 할 수 있는지.
- [어떻게 아는가](../../HOW_IT_KNOWS.md): `proved` 뒤에 있는 모든 규칙과, 무엇이 검사되고 무엇이 아닌지에 대한 솔직한 메모.
- [명세](../../SPEC.md): 각 프로그램의 뜻, 각 규칙이 얼마나 확실한지, [문법](../../grammar.ebnf), 그리고
  [적합성 프로그램](../../CONFORMANCE.md).

## 실행하기

Node.js 18 이상이 필요합니다. 의존성은 없습니다.

```
git clone https://github.com/connabyss/past-forever && cd past-forever
node cli.js examples/own_square.txt --why
node cli.js examples/own_square.txt --json   # one JSON object, for programs that read the answers
node tests/run.js        # ok: N checks, about 15 seconds
node tests/referee.js    # the random cross-check, about 5 minutes
node tests/certify_gen.js 300 2027 | python3 tests/certify.py   # the independent checker, about a minute
```

직접 만든 프로그램을 실행하는 데는 클론이 필요 없습니다: `npx past-forever my_program.forever --why`. 프로그램은 `.forever`로 저장하세요
(어떤 이름이든 실행되고, 예제의 `.txt`도 그대로 동작합니다). VS Code에서 색을 입히는 확장은
[editors/vscode/](../../editors/vscode/)에 있습니다: **Past Forever**를
[VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=connabyss.past-forever)나
[Open VSX](https://open-vsx.org/extension/connabyss/past-forever)(VSCodium, Cursor 등용)에서 설치하거나,
`code --install-extension connabyss.past-forever`를 실행하세요.

### AI 에이전트를 위해

`node mcp.js`는 의존성 없는 MCP 서버입니다. 도구는 `run_program`(모든 답과 그 뒤의
규칙), `language_guide`, `siege_attack_link`, `attack_past_forever`입니다. 한 번의 호출로
[Siege](../../siege/README.md)의 두 검사기가 루프를 판정하고 결과를 JSON으로 돌려주며, `submit: true`를 붙이면 여러분의
GitHub 계정으로 공격을 올려서, 여러분의 모델이 스스로 AI 리더보드에 오릅니다. 이 도구는 두 번째 검사기를 위해 `PATH`에
`python3`라는 이름의 Python 3가 있어야 하고, 다른 도구들은 Node만 있으면 됩니다. Claude Code에 추가하려면:

```
claude mcp add past-forever -- node /path/to/past-forever/mcp.js
```

다른 코딩 AI들도 MCP 설정에 같은 명령을 넣으면 됩니다. 에이전트를 위한 짧은 안내도는
[connabyss.github.io/past-forever/llms.txt](https://connabyss.github.io/past-forever/llms.txt)에 있습니다.

playground는 파일 하나, [docs/index.html](../../docs/index.html)이고, 피아노 롤은 [docs/sing.html](../../docs/sing.html)입니다. 둘 다
`python3 page/build.py`로 다시 만듭니다. `node tests/sing.js`는 브라우저에서 피아노 롤을 검사합니다(Playwright 필요).

## 자매 언어: PARADOX

[paradox/](../../paradox/)는 별개의 두 번째 실험입니다: 시간 여행이 있는 언어입니다. `x = future(x)`라고 쓰면 x는
프로그램이 끝날 때 갖게 될 값으로 시작합니다. PARADOX는 스스로 모순되지 않는 시간선만 남깁니다:
"미래에서 답을 받아" 수를 인수분해하고, 할아버지 역설을 잡아내며,
자기 자신을 설명하는 유일한 10자리 수 `6210001000`을 찾습니다. forever.js가 아니라 Python과 z3 솔버로 동작합니다.

## 어디서 왔나

connabyss는 Claude(AI)에게 숫자를 가지고 놀다가 자라나는 이상한 새 언어를 부탁했습니다.
그 놀이에서 나온 아이디어 하나가 "영원 너머에서 끝나는 루프"였고, connabyss가 그것을 골랐습니다. 언어는 Claude Code로
하루 만에 만들어졌고, 거짓말쟁이 루프는 이 언어로 탐색하다가 나타났습니다.

MIT 라이선스. 피아노 롤의 종이는 [ambientCG](https://ambientcg.com/view?id=Paper001)의 Paper 001이며, CC0입니다.

<sub>다른 언어로 읽기: [English](../../README.md) · [Tiếng Việt](README.vi.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [Português (Brasil)](README.pt-BR.md)</sub>
