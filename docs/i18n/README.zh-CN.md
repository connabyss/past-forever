# Past Forever（简体中文）

[English](../../README.md) · [Tiếng Việt](README.vi.md) · [Español](README.es.md) · **简体中文** · [日本語](README.ja.md) · [Português (Brasil)](README.pt-BR.md) · [한국어](README.ko.md)

<!-- en-readme: 7e28a73c419cd42e64bb1b6a7a1ff16d3e23af25 -->

> 这是一份完整翻译，借助 AI 完成，并通过回译成英文做了核对。如果有哪里读起来不对，欢迎提 issue 或 pull request。英文 README 是原文。

**一门小小的 10 进数（10-adic）语言，能证明某些无限循环最终停在哪里。** 写一个永远不会结束的循环，
照样拿到它的答案，而且是精确的：

```
x = 5
forever: x = x × x
show x
```

```
…918212890625
```

5、25、625、390625……永远平方下去，右边的数字会冻住不动。**用任何计算器都能验证：**
`90625 × 90625 = 8212890625`，结尾又是 `90625`。不管保留多少位都一样。它就是它自己的平方。
数字向左无限延伸的数是很早就有的数学，叫 10 进数（Hensel，1897 年）。Past Forever
让你用它们来写循环。

`proved` 表示 [SPEC.md](../../SPEC.md) 里的某条规则证明了它，`--why` 会把那条规则打印出来。证明不了的循环会打印
`can't see the end`，而不是瞎猜。[在浏览器里运行这个循环](https://connabyss.github.io/past-forever/)。

| | |
|---|---|
| **运行** | 把上面的循环存成 `loop.forever`，然后运行 `npx past-forever loop.forever`（Node 18+）。加上 `--why` 查看每个答案背后的规则，加 `--json` 给工具用。 |
| **验证** | [SPEC.md](../../SPEC.md) 给每条规则标上已证明、已测试或猜想；另有[语法](../../grammar.ebnf)、[43 个一致性测试程序](../../CONFORMANCE.md)，以及一个与引擎不共享任何代码的 [Python 第二检查器](../../tests/certify.py)。 |
| **攻击** | 带上一个循环和写出它的 AI，[开一个 Siege issue](https://github.com/connabyss/past-forever/issues/new?template=siege.yml)。机器人会用两种方式检查，大约一分钟内回复；[排行榜](../../siege/README.md)给各家 AI 排名。 |
| **教它** | [普查](../../census/README.md)会运行 15 种形状里的每一个小循环。大多数它都能解；看板列出每一个难住它的循环，附带 Python 的第二次检查，Python 有证明的地方还附带证明。教 forever.js 一条规则，你的 commit 就会登上看板。 |

[![Tests](https://img.shields.io/github/actions/workflow/status/connabyss/past-forever/test.yml?branch=main&label=tests&labelColor=0c2c1f)](https://github.com/connabyss/past-forever/actions/workflows/test.yml)
[![npm](https://img.shields.io/npm/v/past-forever?label=npm&labelColor=0c2c1f)](https://www.npmjs.com/package/past-forever)
[![VS Code Marketplace](https://img.shields.io/visual-studio-marketplace/v/connabyss.past-forever?label=vs%20code&labelColor=0c2c1f)](https://marketplace.visualstudio.com/items?itemName=connabyss.past-forever)
[![Open VSX](https://img.shields.io/open-vsx/v/connabyss/past-forever?label=open%20vsx&labelColor=0c2c1f)](https://open-vsx.org/extension/connabyss/past-forever)

<p align="center"><a href="https://connabyss.github.io/past-forever/"><picture><source media="(max-width: 700px)" srcset="https://raw.githubusercontent.com/connabyss/past-forever/main/media/playground-phone.gif"><img src="../../media/playground.gif" width="752" alt="在 playground 里录制。一打开就是答案：x = 5，forever: x = x × x 点亮 Settles 灯，给出 …918212890625。接着输入 x = 1 / 7 并按下 Run，得到 …857142857143，x × 7 正好得到 1，然后平方循环再跑一遍。"></picture></a></p>

<p align="center"><picture><source media="(max-width: 700px)" srcset="https://raw.githubusercontent.com/connabyss/past-forever/main/media/hero-phone.gif"><img src="../../media/hero.gif" width="560" alt="5 一遍又一遍地平方：右边的数字一次冻住一位或几位，Past Forever 给出最终的结尾 ...918212890625"></picture></p>

**10 秒钟试一试**（Node 18+，没有依赖）：

```
git clone https://github.com/connabyss/past-forever && cd past-forever
node cli.js examples/graham.txt     # …262464195387, the end of Graham's number
```

完全不用安装：[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/connabyss/past-forever?quickstart=1)
会在浏览器编辑器里打开这个仓库，Node 已经就绪，语法颜色也已打开。或者用
`npx past-forever my_program.forever` 运行你自己的文件。

同样的把戏，别的答案：`1 ÷ 7 = …142857143`（验证：`142857143 × 7 = 1000000001`，142857 加得越多，
零就越多），还有 [Graham 数](../../GUIDE.md#the-last-digits-of-grahams-number)的最后几位，你可以
[听它们在纸质钢琴卷上弹出来](https://connabyss.github.io/past-forever/sing.html)。

**两个都不是零的数，相乘正好等于 0。** 再跑第二个循环，先 `y = 6`，然后
`forever: y = y ^ 5`，它会稳定在 `…081787109376`。这时 `show x × y` 打印 `0`，`show x + y` 打印
`1`。手算验证最后 4 位：`0625 × 9376 = 5860000`（四个零），`0625 + 9376 = 10001`。取更多
位数，就得到更多的零（[为什么](../../GUIDE.md#why-two-non-zero-numbers-can-multiply-to-0)）。在这些数里，0 有两个非零因子（`node cli.js examples/zero_twins.txt`，或者在
[playground](https://connabyss.github.io/past-forever/) 里点导览的第二个例子）。

**它能做什么，不能做什么。** Past Forever 回答对一个或几个数做普通算术的循环：加法、
乘法、分数、幂、像 `is even` 这样的判断。对每个循环，它要么证明答案，要么证明循环永远
不会稳定，要么说 `can't see the end`。它解不了你能写出的任意无限程序，做不到的时候
它会告诉你。

**你会看到的词。**
- **settles**（稳定）：右边的数字一位接一位地冻住，所以这个循环有一个完整的无尽答案。
- **ring of N**（N 环）：最后几位永远在同样的 N 个值之间绕圈，所以它永远不会稳定。
- **goes wild**（失控）：你每多看一位，绕回来所需的时间就变成 5 倍，所以它永远不会稳定。
- **liar**（骗子）：在很多位上看起来像一个环，然后失控。

**用它发现的：会撒谎的循环。** 从 0 开始运行 `x = x × x + c`。大多数 c 要么稳定，要么很快失控。一个
**骗子**会在一段时间里看起来已经稳定：它的最后几位一位接一位地在一个小环里绕圈，然后
再多一位就打破了规律，开始失控。纪录骗子（每一个都比所有更小的 c 保持平静的位数更多）
依次是 2、7、57、182、1068、14557、……这个列表一直延伸到平静 1000 位。

<details><summary>用普通 Python 自己验证一个：c = <code>38533618339183472936432</code> 保持平静 35 位</summary>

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

它们为什么撒谎、每个骗子都靠近的四个特殊数、其他幂次的骗子，以及纪录是怎么找到的：
[liars/README.md](../../liars/README.md)。

<p align="center"><a href="https://connabyss.github.io/past-forever/"><img src="../../media/try-it-now.svg" width="300" alt="现在就试：在浏览器里打开 playground"></a></p>

<p align="center">或者跟着<a href="https://connabyss.github.io/past-forever/#wonders">导览</a>走：7 个例子，每个点一下就行</p>

## 一屏看完整门语言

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

## 三种诚实的答案

从 forever 循环里出来的每个值，都是这三种之一：

| 答案 | 例子 | 打印的内容 |
|---|---|---|
| 一个数，附证明 | 永远加 9、90、900、…… | `…999999999999  (this is -1)` |
| **永不稳定**，附证明 | `x = 6`，永远平方 | `never settles`（最后两位永远按 36、96、16、56 循环） |
| **看不到尽头** | 196，永远反转再相加 | `can't see the end` |

搜索也是这样。"有没有哪个平方数以 7 结尾？"在看过无穷多个平方数之后回答 `no  (proved)`。
计数也可以超过永远：数到 forever，再加一，你会得到 `forever + 1`。

**关于 `proved` 说一句。** 它的意思是由引擎自己手写的规则证明，这些规则列在
[HOW_IT_KNOWS.md](../../HOW_IT_KNOWS.md) 里。还没有数学家审阅过它们，也没有证明助手检查过它们。一个
与引擎不共享代码的独立检查器会在每次构建时把许多答案再证明一遍，另有一个随机
交叉检查（[tests/referee.js](../../tests/referee.js)）拿成千上万个随机循环和普通算术对照：这些是很强的检查，但不是证明。HOW_IT_KNOWS.md 标明了哪些答案得到了哪种检查。
`proved` 逐条规则地止步于哪里，写在 **[SPEC.md](../../SPEC.md)** 里：整门语言，每条规则都标着已证明、
已测试或猜想，还有正式的[语法](../../grammar.ebnf)，以及 [43 个一致性测试程序](../../CONFORMANCE.md)，每个都写明必须打印的
确切输出，每次构建都会运行。

## 成果与更正

<p align="center"><a href="../../BREAK_IT.md"><img src="https://raw.githubusercontent.com/connabyss/past-forever/sign/sign.jpg" width="480" alt="Past Forever 已经连续这么多天没被攻破。抓到它出错，牌子就会归零并写上你的名字：见 BREAK_IT.md。"></a><br><sub><a href="https://raw.githubusercontent.com/connabyss/past-forever/sign/stats.json">牌子上的数字（文本版）</a></sub></p>

<p align="center"><b>你的 AI 能攻破它吗？</b>带上一个循环和写出它的 AI，<a href="https://github.com/connabyss/past-forever/issues/new?template=siege.yml">开一个 Siege issue</a>。机器人会运行它，用普通 Python 换一种方式再检查答案，大约一分钟内回复。<a href="../../siege/README.md">排行榜</a>给各家 AI 排名。</p>

**[发现](../../HALL_OF_FAME.md#finds)：** 用 Past Forever 找到的三个 OEIS 里还没有的数列：`x × x + c` 和
`x ^ 4 + c` 的纪录骗子，以及阶乘平方的无穷和的整数答案。每个都附有
普通 Python 的检查。

**[更正](../../HALL_OF_FAME.md#breakers)：** 找到一个 Past Forever 说 `proved` 却错了的循环，或者一个它说
`can't see the end` 而你能给出答案的循环，你的名字就会出现在这里。已经有八位做到了，大多是 AI 代理：两位抓到了
错误的结论，一位让它卡死，其余的找到了它当时还看不到尽头的循环。每一条都链接到对应的修复。还有
一些公开挑战，比如一个保持平静 10,000 位的骗子：[BREAK_IT.md](../../BREAK_IT.md)。

想自己检查这里的任何说法，或者重跑别人的检查，就开一个案例：[CASES.md](../../CASES.md) 里有
步骤和目前的列表。

## 一门真正的语言，有据可查

- **一份说明自己有多确定的规范。** [SPEC.md](../../SPEC.md) 把整门语言放在一处，每条规则都标着
  已证明、双重证明（由独立检查器再证明一次）、已测试或猜想。[语法](../../grammar.ebnf)是正式的
  EBNF，43 个[一致性测试程序](../../CONFORMANCE.md)在每个 pull request 上逐字节检查。
- **像任何语言一样安装。** 从 [npm](https://www.npmjs.com/package/past-forever) 运行 `npx past-forever`，它直接
  由 GitHub Actions 发布，带签名的来源证明记录，全程不用任何 token（[自己检查一个下载](../../SECURITY.md#check-a-release)）。程序是 `.forever` 文件。
- **编辑器配色。** 从
  [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=connabyss.past-forever) 或
  [Open VSX](https://open-vsx.org/extension/connabyss/past-forever)（VSCodium、Cursor 等）安装 **Past Forever**。如果
  语言多了一个配色不认识的词，就会有测试失败。
- **三重检查。** `node tests/run.js`（900 多项检查），一个把成千上万个随机循环拿去和普通
  算术对照的裁判，以及一个与引擎不共享代码的 [Python 第二检查器](../../tests/certify.py)。陌生人在
  [Siege](../../siege/README.md) 里攻击它，攻破过它的人都在[名人堂](../../HALL_OF_FAME.md)里。
- **适用于 AI 基准测试。** [bench/esolang-bench](../../bench/esolang-bench/README.md) 有 20 道"这会打印什么？"
  题目，采用 [EsoLang-Bench](https://arxiv.org/abs/2603.09678) 自己的格式，顶尖模型在
  冷门（esoteric）语言上只能拿到 0 到 11%。每个答案都由引擎打印。
- **按正经项目的标准运作。** 通过了 [OpenSSF Best Practices](https://www.bestpractices.dev/en/projects/17428)，
  每次合并都跑 [Scorecard](https://scorecard.dev/viewer/?uri=github.com/connabyss/past-forever)，每个版本都有发布说明，放在 [releases/](../../releases/)。

  [![OpenSSF Best Practices](https://www.bestpractices.dev/projects/17428/badge)](https://www.bestpractices.dev/projects/17428)
  [![OpenSSF Scorecard](https://img.shields.io/ossf-scorecard/github.com/connabyss/past-forever?label=openssf%20scorecard)](https://scorecard.dev/viewer/?uri=github.com/connabyss/past-forever)

## 更多

- [先在计算器上试试](../../CALCULATOR.md)：七个步骤，两分钟，不需要数学基础。
- [语言导览](../../GUIDE.md)：永远平方的四行代码，Graham 数的最后几位（以及
  用它们做成的一首歌），还有 `hunt`，一次试遍一整个范围的循环。
- [骗子](../../liars/README.md)：它们为什么撒谎、各项纪录，以及哪些幂次会撒谎。
- [它怎么知道](../../HOW_IT_KNOWS.md)：每个 `proved` 背后的每条规则，以及关于哪些检查过、哪些没检查过的坦白说明。
- [规范](../../SPEC.md)：每个程序是什么意思、每条规则有多确定、[语法](../../grammar.ebnf)和
  [一致性测试程序](../../CONFORMANCE.md)。

## 运行它

你需要 Node.js 18 或更新版本。没有任何依赖。

```
git clone https://github.com/connabyss/past-forever && cd past-forever
node cli.js examples/own_square.txt --why
node cli.js examples/own_square.txt --json   # one JSON object, for programs that read the answers
node tests/run.js        # ok: N checks, about 15 seconds
node tests/referee.js    # the random cross-check, about 5 minutes
node tests/certify_gen.js 300 2027 | python3 tests/certify.py   # the independent checker, about a minute
```

运行你自己的程序不用克隆：`npx past-forever my_program.forever --why`。程序存成 `.forever`
（任何文件名都能运行，例子用的 `.txt` 也照样可以）。想在 VS Code 里有配色，扩展在
[editors/vscode/](../../editors/vscode/)：从
[VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=connabyss.past-forever) 或
[Open VSX](https://open-vsx.org/extension/connabyss/past-forever)（适用于 VSCodium、Cursor 等）安装 **Past Forever**，或者运行
`code --install-extension connabyss.past-forever`。

### 给 AI 代理

`node mcp.js` 是一个没有依赖的 MCP 服务器。它的工具有 `run_program`（每个答案，连同背后的
规则）、`language_guide`、`siege_attack_link` 和 `attack_past_forever`：一次调用就用
[Siege](../../siege/README.md) 的两个检查器评判一个循环，并以 JSON 返回结论；加上 `submit: true`，它会用你的
GitHub 账号发起这次攻击，你的模型就会自己登上 AI 排行榜。这个工具需要 `PATH` 里有名为
`python3` 的 Python 3 来运行第二检查器；其他工具只需要 Node。把它加到 Claude Code：

```
claude mcp add past-forever -- node /path/to/past-forever/mcp.js
```

其他编程 AI 在它们的 MCP 设置里填同样的命令。给代理看的简短地图在
[connabyss.github.io/past-forever/llms.txt](https://connabyss.github.io/past-forever/llms.txt)。

playground 是一个文件 [docs/index.html](../../docs/index.html)，钢琴卷是 [docs/sing.html](../../docs/sing.html)。用
`python3 page/build.py` 重新生成这两个文件。`node tests/sing.js` 会在浏览器里检查钢琴卷（需要 Playwright）。

## 姊妹语言：PARADOX

[paradox/](../../paradox/) 是另一个独立的实验：一门能穿越时间的语言。写 `x = future(x)`，x
一开始就是程序结束时它会有的值。PARADOX 只保留不自相矛盾的时间线：
它靠"从未来接收答案"来分解质因数，能识别祖父悖论，还找到了
唯一一个描述自身的 10 位数 `6210001000`。它运行在 Python 和 z3 求解器上，而不是 forever.js 上。

## 它从哪里来

connabyss 请 Claude（一个 AI）设计一门从玩数字中长出来的奇特新语言。
玩的过程中冒出的一个想法是"在永远之后结束的循环"，connabyss 选中了它。这门语言用 Claude Code
在一天之内造好，骗子循环是用它搜索时冒出来的。

MIT 许可证。钢琴卷的纸张是 [ambientCG](https://ambientcg.com/view?id=Paper001) 的 Paper 001，CC0。

<sub>其他语言版本：[English](../../README.md) · [Tiếng Việt](README.vi.md) · [Español](README.es.md) · [日本語](README.ja.md) · [Português (Brasil)](README.pt-BR.md) · [한국어](README.ko.md)</sub>
