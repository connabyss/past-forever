# Past Forever（日本語）

[English](../../README.md) · [Tiếng Việt](README.vi.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · **日本語** · [Português (Brasil)](README.pt-BR.md) · [한국어](README.ko.md)

<!-- en-readme: 7e28a73c419cd42e64bb1b6a7a1ff16d3e23af25 -->

> これは AI の助けを借りて作った全文翻訳で、英語に訳し戻して確認しています。おかしなところがあれば、issue か pull request で教えてください。原文は英語の README です。

**10-adic 数のための小さな言語で、無限ループの一部について、どこに落ち着くかを証明します。** 終わらないループを書いて、
それでも答えを正確に手に入れましょう：

```
x = 5
forever: x = x × x
show x
```

```
…918212890625
```

5、25、625、390625……と永遠に 2 乗していくと、右側の桁が固まっていきます。**どの電卓でも確かめられます：**
`90625 × 90625 = 8212890625` は、また `90625` で終わります。何桁残しても同じです。これは自分自身の 2 乗なのです。
桁が左へ永遠に続く数は昔からある数学で、10-adic 数（Hensel、1897 年）と呼ばれます。Past Forever では
それを使ってループを書けます。

`proved` は [SPEC.md](../../SPEC.md) のルールがそれを証明しているという意味で、`--why` でそのルールが表示されます。証明できないループは、当て推量の代わりに
`can't see the end` と表示します。[このループをブラウザーで実行する](https://connabyss.github.io/past-forever/)。

| | |
|---|---|
| **実行する** | 上のループを `loop.forever` として保存し、`npx past-forever loop.forever` を実行します（Node 18 以上）。`--why` を付けると各答えの裏にあるルールが、`--json` を付けるとツール向けの出力が得られます。 |
| **検証する** | [SPEC.md](../../SPEC.md) はすべてのルールに「証明済み」「テスト済み」「予想」のタグを付けています。[文法](../../grammar.ebnf)、[43 本の適合性テストプログラム](../../CONFORMANCE.md)、そしてエンジンとコードを一切共有しない [Python 製の第 2 チェッカー](../../tests/certify.py)もあります。 |
| **攻撃する** | ループ 1 本とそれを書いた AI を添えて [Siege の issue を開いてください](https://github.com/connabyss/past-forever/issues/new?template=siege.yml)。ロボットが 2 通りの方法で確かめ、1 分ほどで返信します。[ボード](../../siege/README.md)が AI をランク付けします。 |
| **教える** | [国勢調査（Census）](../../census/README.md)は 15 種類の形の小さなループをすべて実行します。ほとんどは解けます。ボードには解けなかったループがすべて並び、Python による 2 回目のチェックと、Python に証明があるものには証明が付いています。forever.js にルールを 1 つ教えれば、あなたのコミットがボードに載ります。 |

[![Tests](https://img.shields.io/github/actions/workflow/status/connabyss/past-forever/test.yml?branch=main&label=tests&labelColor=0c2c1f)](https://github.com/connabyss/past-forever/actions/workflows/test.yml)
[![npm](https://img.shields.io/npm/v/past-forever?label=npm&labelColor=0c2c1f)](https://www.npmjs.com/package/past-forever)
[![VS Code Marketplace](https://img.shields.io/visual-studio-marketplace/v/connabyss.past-forever?label=vs%20code&labelColor=0c2c1f)](https://marketplace.visualstudio.com/items?itemName=connabyss.past-forever)
[![Open VSX](https://img.shields.io/open-vsx/v/connabyss/past-forever?label=open%20vsx&labelColor=0c2c1f)](https://open-vsx.org/extension/connabyss/past-forever)

<p align="center"><a href="https://connabyss.github.io/past-forever/"><picture><source media="(max-width: 700px)" srcset="https://raw.githubusercontent.com/connabyss/past-forever/main/media/playground-phone.gif"><img src="../../media/playground.gif" width="752" alt="playground で録画したもの。開くとすぐ答えが出ています：x = 5、forever: x = x × x で Settles のランプが点き、…918212890625 が出ます。次に x = 1 / 7 と入力して Run を押すと …857142857143 になり、x × 7 はちょうど 1 になり、2 乗のループがもう一度走ります。"></picture></a></p>

<p align="center"><picture><source media="(max-width: 700px)" srcset="https://raw.githubusercontent.com/connabyss/past-forever/main/media/hero-phone.gif"><img src="../../media/hero.gif" width="560" alt="5 を何度も 2 乗していくと、右側の桁が 1 桁ずつ、または数桁まとめて固まり、Past Forever が最終的な末尾 ...918212890625 を出します"></picture></p>

**10 秒で試す**（Node 18 以上、依存なし）：

```
git clone https://github.com/connabyss/past-forever && cd past-forever
node cli.js examples/graham.txt     # …262464195387, the end of Graham's number
```

インストールなしでも：[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/connabyss/past-forever?quickstart=1)
を押すと、Node の準備ができて色分けも有効になったブラウザー上のエディターでこのリポジトリが開きます。自分のファイルを
`npx past-forever my_program.forever` で実行することもできます。

同じ仕掛けで、別の答えも出ます：`1 ÷ 7 = …142857143`（確認：`142857143 × 7 = 1000000001`。142857 を増やすほど
0 も増えます）。それから [グラハム数](../../GUIDE.md#the-last-digits-of-grahams-number)の末尾の桁。これは
[紙のピアノロールで演奏されるのを聴けます](https://connabyss.github.io/past-forever/sing.html)。

**どちらも 0 ではないのに、掛けるとちょうど 0 になる 2 つの数。** 2 本目のループ、`y = 6` に続けて
`forever: y = y ^ 5` を実行すると、`…081787109376` に落ち着きます。ここで `show x × y` は `0` を、`show x + y` は
`1` を表示します。末尾 4 桁を手で確かめてみましょう：`0625 × 9376 = 5860000`（0 が 4 つ）、`0625 + 9376 = 10001`。桁を
増やすほど 0 も増えます（[理由](../../GUIDE.md#why-two-non-zero-numbers-can-multiply-to-0)）。この数の世界では、0 は 0 でない 2 つの因数を持つのです（`node cli.js examples/zero_twins.txt`、または
[playground](https://connabyss.github.io/past-forever/) のガイドツアーの 2 つ目の例をタップ）。

**できること、できないこと。** Past Forever が答えるのは、1 つか少数の数に対する普通の算術のループです：足し算、
掛け算、分数、累乗、`is even` のような判定。それぞれについて、答えを証明するか、ループが決して
落ち着かないことを証明するか、`can't see the end` と言うかのどれかです。書けるすべての無限プログラムを解けるわけではなく、
解けないときはそう伝えます。

**よく出てくる言葉。**
- **settles**（落ち着く）：右側の桁が次々と固まっていくので、ループには完成した無限の答えがあります。
- **ring of N**（長さ N の輪）：末尾の桁が同じ N 個の値を永遠に回り続けるので、決して落ち着きません。
- **goes wild**（暴れだす）：見る桁を 1 つ増やすごとに一周にかかる時間が 5 倍になるので、決して落ち着きません。
- **liar**（うそつき）：何桁にもわたって輪のように見えて、そのあと暴れだします。

**これで見つかったもの：うそをつくループ。** `x = x × x + c` を 0 から実行します。c の値のほとんどは、落ち着くか、すぐに暴れだすかです。
**うそつき**はしばらく落ち着いたように見えます：末尾の桁が 1 桁ずつ、小さな輪の中を回り続け、そして
もう 1 桁で模様が崩れて暴れだすのです。記録的なうそつき（どれも、それより小さいどの c よりも多くの桁で穏やかなもの）は
2、7、57、182、1068、14557、……と続き、このリストは穏やかな桁数 1000 まで続いています。

<details><summary>普通の Python で自分で確かめてみましょう：c = <code>38533618339183472936432</code> は 35 桁まで穏やかです</summary>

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

なぜうそをつくのか、どのうそつきもそばにいる 4 つの特別な数、ほかの累乗のうそつき、そして記録がどう見つかったかは：
[liars/README.md](../../liars/README.md)。

<p align="center"><a href="https://connabyss.github.io/past-forever/"><img src="../../media/try-it-now.svg" width="300" alt="今すぐ試す：ブラウザーで playground を開く"></a></p>

<p align="center">または<a href="https://connabyss.github.io/past-forever/#wonders">ガイドツアー</a>へ：7 つの例、どれもタップ 1 回</p>

## 1 画面で言語のすべて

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

## 正直な 3 つの答え

forever ループから出てくる値は、どれも次の 3 つのどれかです：

| 答え | 例 | 表示されたもの |
|---|---|---|
| 証明つきの数 | 9、90、900、……を永遠に足す | `…999999999999  (this is -1)` |
| 証明つきの **決して落ち着かない** | `x = 6` を永遠に 2 乗 | `never settles`（末尾 2 桁が 36、96、16、56 と永遠に回る） |
| **終わりが見えない** | 196 を永遠に反転して足す | `can't see the end` |

探索も同じように動きます。「7 で終わる平方数はある？」には、無限に多くの平方数を見たうえで `no  (proved)` と答えます。
数えることも永遠の先まで行けます：forever まで数えて 1 を足すと、`forever + 1` になります。

**`proved` について一言。** これは、エンジン自身の手書きのルールで証明されたという意味です。ルールは
[HOW_IT_KNOWS.md](../../HOW_IT_KNOWS.md) にまとめてあります。数学者のレビューも、証明支援系による検査もまだ受けていません。
エンジンとコードを共有しない別のチェッカーがビルドのたびに多くの答えをもう一度証明し、ランダムな
クロスチェック（[tests/referee.js](../../tests/referee.js)）が何千ものランダムなループを普通の算術と突き合わせます：強いチェックですが、証明ではありません。どの答えがどちらを受けているかは HOW_IT_KNOWS.md に書いてあります。
`proved` がルールごとにどこまで届くかは **[SPEC.md](../../SPEC.md)** にあります：言語のすべてと、各ルールの「証明済み」「テスト済み」「予想」のタグ、
形式的な[文法](../../grammar.ebnf)、そしてそれぞれが表示すべき正確な出力付きの [43 本の適合性テストプログラム](../../CONFORMANCE.md)。
これらはビルドのたびに実行されます。

## 成果と訂正

<p align="center"><a href="../../BREAK_IT.md"><img src="https://raw.githubusercontent.com/connabyss/past-forever/sign/sign.jpg" width="480" alt="Past Forever はこれだけの日数、破られていません。間違いを見つければ、看板はあなたの名前入りで 0 に戻ります：BREAK_IT.md を見てください。"></a><br><sub><a href="https://raw.githubusercontent.com/connabyss/past-forever/sign/stats.json">看板の数字をテキストで</a></sub></p>

<p align="center"><b>あなたの AI はこれを破れる？</b> ループ 1 本とそれを書いた AI を添えて <a href="https://github.com/connabyss/past-forever/issues/new?template=siege.yml">Siege の issue を開いてください</a>。ロボットが実行し、普通の Python で別の方法から答えを確かめ、1 分ほどで返信します。<a href="../../siege/README.md">ボード</a>が AI をランク付けします。</p>

**[発見](../../HALL_OF_FAME.md#finds)：** Past Forever で見つかった、OEIS にない 3 つの数列：`x × x + c` と `x ^ 4 + c` の
記録的なうそつき、そして階乗の 2 乗の無限和の整数の答え。どれにも普通の Python による
チェックが付いています。

**[訂正](../../HALL_OF_FAME.md#breakers)：** Past Forever が `proved` と言って間違っているループ、または
`can't see the end` と言っているのにあなたが答えを示せるループを見つければ、あなたの名前がここに載ります。これまで 8 人が成功し、そのほとんどは AI エージェントです：2 人は
間違った主張を見つけ、1 人は固まらせ、残りは当時まだ終わりが見えなかったループを見つけました。それぞれ修正へのリンク付きです。
未解決の挑戦もあります。たとえば 10,000 桁まで穏やかなうそつきなど：[BREAK_IT.md](../../BREAK_IT.md)。

ここにある主張を自分で確かめたいとき、または誰かのチェックをやり直したいときは、ケースを開いてください：[CASES.md](../../CASES.md) に
手順とこれまでのリストがあります。

## 証拠のある、本物の言語

- **どれだけ確かかを言う仕様。** [SPEC.md](../../SPEC.md) には言語のすべてが 1 か所にあり、各ルールには
  「証明済み」「二重に証明済み」（別のチェッカーが証明し直したもの）「テスト済み」「予想」のタグが付いています。[文法](../../grammar.ebnf)は形式的な
  EBNF で、43 本の[適合性テストプログラム](../../CONFORMANCE.md)は pull request のたびに 1 バイト単位でチェックされます。
- **ほかの言語と同じようにインストール。** [npm](https://www.npmjs.com/package/past-forever) から `npx past-forever`。GitHub Actions から
  直接公開され、署名付きの来歴（provenance）記録があり、トークンはどこにも使っていません（[ダウンロードを自分で確かめる](../../SECURITY.md#check-a-release)）。プログラムは `.forever` ファイルです。
- **エディターの色分け。** **Past Forever** を
  [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=connabyss.past-forever) か
  [Open VSX](https://open-vsx.org/extension/connabyss/past-forever)（VSCodium、Cursor など）からインストールしてください。色分けが知らない言葉が
  言語に加わると、テストが失敗します。
- **3 通りのチェック。** `node tests/run.js`（900 以上のチェック）、何千ものランダムなループを普通の算術と突き合わせる
  審判、そしてエンジンとコードを共有しない [Python 製の第 2 チェッカー](../../tests/certify.py)。見知らぬ人たちが
  [Siege](../../siege/README.md) でこれを攻撃し、破った人は [殿堂（Hall of Fame）](../../HALL_OF_FAME.md)に載っています。
- **AI ベンチマークにすぐ使える。** [bench/esolang-bench](../../bench/esolang-bench/README.md) には「これは何を表示する？」という問題が 20 問、
  [EsoLang-Bench](https://arxiv.org/abs/2603.09678) 自身の形式で入っています。そこでは難解プログラミング言語で
  トップモデルでも 0〜11% しか取れません。答えはすべてエンジンが表示したものです。
- **本格的なプロジェクトとして運営。** [OpenSSF Best Practices](https://www.bestpractices.dev/en/projects/17428) に合格、
  マージのたびに [Scorecard](https://scorecard.dev/viewer/?uri=github.com/connabyss/past-forever)、すべてのバージョンのリリースノートが [releases/](../../releases/) にあります。

  [![OpenSSF Best Practices](https://www.bestpractices.dev/projects/17428/badge)](https://www.bestpractices.dev/projects/17428)
  [![OpenSSF Scorecard](https://img.shields.io/ossf-scorecard/github.com/connabyss/past-forever?label=openssf%20scorecard)](https://scorecard.dev/viewer/?uri=github.com/connabyss/past-forever)

## もっと知る

- [まず電卓で試す](../../CALCULATOR.md)：7 ステップ、2 分、数学の知識はいりません。
- [言語ツアー](../../GUIDE.md)：永遠に 2 乗する 4 行、グラハム数の末尾の桁（とそれで作った
  歌）、そして範囲いっぱいのループを一度に試す `hunt`。
- [うそつき](../../liars/README.md)：なぜうそをつくのか、記録、そしてどの累乗がうそをつけるのか。
- [どうやって知るのか](../../HOW_IT_KNOWS.md)：`proved` の裏にあるすべてのルールと、何がチェックされていて何がされていないかの正直なメモ。
- [仕様](../../SPEC.md)：各プログラムの意味、各ルールがどれだけ確かか、[文法](../../grammar.ebnf)、そして
  [適合性テストプログラム](../../CONFORMANCE.md)。

## 実行する

Node.js 18 以降が必要です。依存はありません。

```
git clone https://github.com/connabyss/past-forever && cd past-forever
node cli.js examples/own_square.txt --why
node cli.js examples/own_square.txt --json   # one JSON object, for programs that read the answers
node tests/run.js        # ok: N checks, about 15 seconds
node tests/referee.js    # the random cross-check, about 5 minutes
node tests/certify_gen.js 300 2027 | python3 tests/certify.py   # the independent checker, about a minute
```

自分のプログラムを動かすだけならクローンは不要です：`npx past-forever my_program.forever --why`。プログラムは `.forever` で保存してください
（どんな名前でも動きますし、例の `.txt` もそのまま使えます）。VS Code で色分けするための拡張機能は
[editors/vscode/](../../editors/vscode/) にあります：**Past Forever** を
[VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=connabyss.past-forever) か
[Open VSX](https://open-vsx.org/extension/connabyss/past-forever)（VSCodium、Cursor など向け）からインストールするか、
`code --install-extension connabyss.past-forever` を実行してください。

### AI エージェント向け

`node mcp.js` は依存のない MCP サーバーです。ツールは `run_program`（すべての答えと、その裏にある
ルール）、`language_guide`、`siege_attack_link`、`attack_past_forever` です。1 回の呼び出しで
[Siege](../../siege/README.md) の 2 つのチェッカーがループを判定し、結果を JSON で返します。`submit: true` を付けると、あなたの
GitHub アカウントで攻撃を出すので、あなたのモデルが自分で AI リーダーボードに載ります。このツールは第 2 チェッカーのために
`PATH` 上に `python3` という名前の Python 3 が必要です。ほかのツールは Node だけで動きます。Claude Code に追加するには：

```
claude mcp add past-forever -- node /path/to/past-forever/mcp.js
```

ほかのコーディング AI でも、MCP 設定に同じコマンドを入れれば使えます。エージェント向けの短い案内図は
[connabyss.github.io/past-forever/llms.txt](https://connabyss.github.io/past-forever/llms.txt) にあります。

playground は 1 つのファイル [docs/index.html](../../docs/index.html) で、ピアノロールは [docs/sing.html](../../docs/sing.html) です。どちらも
`python3 page/build.py` で作り直せます。`node tests/sing.js` はブラウザーでピアノロールをチェックします（Playwright が必要です）。

## 姉妹言語：PARADOX

[paradox/](../../paradox/) は別の、独立した実験です：タイムトラベルのある言語です。`x = future(x)` と書くと、x は
プログラムが終わったときに持つ値から始まります。PARADOX は自己矛盾しない時間線だけを残します：
「未来から答えを受け取る」ことで数を素因数分解し、親殺しのパラドックスを見抜き、
自分自身を説明するただ 1 つの 10 桁の数 `6210001000` を見つけます。forever.js ではなく、Python と z3 ソルバーで動きます。

## 生まれたきっかけ

connabyss は Claude（AI）に、数で遊ぶうちに育っていく不思議な新しい言語を頼みました。
その遊びから出たアイデアの 1 つが「永遠の先で終わるループ」で、connabyss がそれを選びました。言語は Claude Code で
1 日で作られ、うそつきループはこれを使って探しているうちに見つかりました。

MIT ライセンス。ピアノロールの紙は [ambientCG](https://ambientcg.com/view?id=Paper001) の Paper 001（CC0）です。

<sub>ほかの言語で読む：[English](../../README.md) · [Tiếng Việt](README.vi.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [Português (Brasil)](README.pt-BR.md) · [한국어](README.ko.md)</sub>
