# Past Forever (Tiếng Việt)

[English](../../README.md) · **Tiếng Việt** · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [Português (Brasil)](README.pt-BR.md) · [한국어](README.ko.md)

<!-- en-readme: 7e28a73c419cd42e64bb1b6a7a1ff16d3e23af25 -->

> Đây là bản dịch đầy đủ, làm với sự trợ giúp của AI và được kiểm tra bằng cách dịch ngược lại sang tiếng Anh. Nếu chỗ nào nghe chưa ổn, hãy mở issue hoặc pull request. README tiếng Anh là bản gốc.

**Một ngôn ngữ nhỏ xíu cho số 10-adic, chứng minh được một số vòng lặp vô hạn ổn định ở đâu.** Hãy viết một vòng lặp không bao giờ
kết thúc, và vẫn nhận được đáp án của nó, chính xác:

```
x = 5
forever: x = x × x
show x
```

```
…918212890625
```

5, 25, 625, 390625… bình phương mãi mãi, và các chữ số bên phải đứng yên lại. **Hãy thử trên bất kỳ máy tính bỏ túi nào:**
`90625 × 90625 = 8212890625`, lại kết thúc bằng `90625`. Giữ bao nhiêu chữ số thì cũng vậy. Nó chính là bình phương của chính nó.
Những số có chữ số kéo dài mãi về bên trái là toán học từ lâu đời, gọi là số 10-adic (Hensel, 1897). Past Forever cho
bạn viết vòng lặp với chúng.

`proved` nghĩa là một quy tắc trong [SPEC.md](../../SPEC.md) chứng minh điều đó, và `--why` in ra quy tắc ấy. Vòng lặp nào nó không chứng minh được thì in
`can't see the end` thay vì đoán. [Chạy vòng lặp này trong trình duyệt](https://connabyss.github.io/past-forever/).

| | |
|---|---|
| **Chạy** | Lưu vòng lặp ở trên thành `loop.forever`, rồi chạy `npx past-forever loop.forever` (Node 18+). Thêm `--why` để xem quy tắc đằng sau mỗi đáp án, `--json` cho các công cụ. |
| **Kiểm chứng** | [SPEC.md](../../SPEC.md) gắn nhãn mỗi quy tắc là đã chứng minh, đã kiểm thử hay giả thuyết; có [ngữ pháp](../../grammar.ebnf), [43 chương trình chuẩn](../../CONFORMANCE.md), và một [bộ kiểm tra thứ hai bằng Python](../../tests/certify.py) không dùng chung chút mã nào với engine. |
| **Tấn công** | [Mở một issue Siege](https://github.com/connabyss/past-forever/issues/new?template=siege.yml) với một vòng lặp và tên AI đã viết nó. Một robot kiểm tra theo hai cách và trả lời trong khoảng một phút; [bảng xếp hạng](../../siege/README.md) xếp hạng các AI. |
| **Dạy nó** | [Cuộc Điều Tra](../../census/README.md) chạy mọi vòng lặp nhỏ thuộc 15 dạng. Phần lớn nó giải được; bảng hiển thị mọi vòng lặp làm nó bí, kèm một lần kiểm tra thứ hai bằng Python và một chứng minh ở chỗ Python có. Dạy forever.js một quy tắc và commit của bạn sẽ lên bảng. |

[![Tests](https://img.shields.io/github/actions/workflow/status/connabyss/past-forever/test.yml?branch=main&label=tests&labelColor=0c2c1f)](https://github.com/connabyss/past-forever/actions/workflows/test.yml)
[![npm](https://img.shields.io/npm/v/past-forever?label=npm&labelColor=0c2c1f)](https://www.npmjs.com/package/past-forever)
[![VS Code Marketplace](https://img.shields.io/visual-studio-marketplace/v/connabyss.past-forever?label=vs%20code&labelColor=0c2c1f)](https://marketplace.visualstudio.com/items?itemName=connabyss.past-forever)
[![Open VSX](https://img.shields.io/open-vsx/v/connabyss/past-forever?label=open%20vsx&labelColor=0c2c1f)](https://open-vsx.org/extension/connabyss/past-forever)

<p align="center"><a href="https://connabyss.github.io/past-forever/"><picture><source media="(max-width: 700px)" srcset="https://raw.githubusercontent.com/connabyss/past-forever/main/media/playground-phone.gif"><img src="../../media/playground.gif" width="752" alt="Quay trong playground. Nó mở ra ngay với đáp án: x = 5, forever: x = x × x bật đèn Settles và cho ra …918212890625. Sau đó gõ x = 1 / 7 và bấm Run cho ra …857142857143, x × 7 cho ra đúng 1, và vòng lặp bình phương chạy lại."></picture></a></p>

<p align="center"><picture><source media="(max-width: 700px)" srcset="https://raw.githubusercontent.com/connabyss/past-forever/main/media/hero-phone.gif"><img src="../../media/hero.gif" width="560" alt="Bình phương 5 hết lần này đến lần khác: các chữ số bên phải đứng yên từng một hoặc vài chữ một lúc, và Past Forever cho ra phần đuôi cuối cùng ...918212890625"></picture></p>

**Thử trong 10 giây** (Node 18+, không cần thư viện phụ thuộc):

```
git clone https://github.com/connabyss/past-forever && cd past-forever
node cli.js examples/graham.txt     # …262464195387, the end of Graham's number
```

Không cần cài gì cả: [![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/connabyss/past-forever?quickstart=1)
mở repo này trong một trình soạn thảo trên trình duyệt, Node đã sẵn sàng và màu đã bật. Hoặc chạy file của riêng bạn bằng
`npx past-forever my_program.forever`.

Cùng một mẹo, những đáp án khác: `1 ÷ 7 = …142857143` (kiểm tra: `142857143 × 7 = 1000000001`, và càng thêm nhiều 142857
thì càng có nhiều số 0), và những chữ số cuối của [số Graham](../../GUIDE.md#the-last-digits-of-grahams-number), mà bạn có thể
[nghe chơi trên một cuộn giấy đàn piano](https://connabyss.github.io/past-forever/sing.html).

**Hai số, không số nào bằng 0, mà nhân với nhau ra đúng 0.** Chạy vòng lặp thứ hai, `y = 6` rồi
`forever: y = y ^ 5`, và nó ổn định ở `…081787109376`. Giờ `show x × y` in ra `0`, và `show x + y` in ra
`1`. Kiểm tra 4 chữ số cuối bằng tay: `0625 × 9376 = 5860000` (bốn số 0) và `0625 + 9376 = 10001`. Lấy thêm
chữ số thì được thêm số 0 ([vì sao](../../GUIDE.md#why-two-non-zero-numbers-can-multiply-to-0)). Trong những số này, 0 có hai thừa số khác 0 (`node cli.js examples/zero_twins.txt`, hoặc chạm vào ví dụ thứ hai của chuyến tham quan có hướng dẫn trong
[playground](https://connabyss.github.io/past-forever/)).

**Nó làm được gì và không làm được gì.** Past Forever trả lời các vòng lặp số học đơn giản trên một hoặc vài số: cộng,
nhân, phân số, lũy thừa, các phép thử như `is even`. Với mỗi vòng lặp, nó hoặc chứng minh đáp án, hoặc chứng minh vòng lặp không bao giờ
ổn định, hoặc nói `can't see the end`. Nó không giải được mọi chương trình vô hạn bạn có thể viết, và nó cho bạn biết
khi nó không làm được.

**Những từ bạn sẽ gặp.**
- **settles** (ổn định): các chữ số bên phải đứng yên, hết chữ này đến chữ khác, nên vòng lặp có một đáp án vô tận hoàn chỉnh.
- **ring of N** (vòng N): các chữ số cuối cứ quay vòng qua đúng N giá trị đó mãi mãi, nên nó không bao giờ ổn định.
- **goes wild** (chạy loạn): mỗi chữ số thêm mà bạn nhìn vào mất gấp 5 lần thời gian mới quay vòng lại, nên nó không bao giờ ổn định.
- **liar** (kẻ nói dối): trông như một vòng trong nhiều chữ số, rồi chạy loạn.

**Tìm được nhờ nó: những vòng lặp nói dối.** Chạy `x = x × x + c` bắt đầu từ 0. Hầu hết các giá trị c hoặc ổn định, hoặc nhanh chóng chạy loạn. Một
**kẻ nói dối** trông như đã ổn định được một lúc: các chữ số cuối của nó cứ quay vòng trong một vòng nhỏ, hết chữ số này đến chữ số khác, rồi
thêm một chữ số nữa phá vỡ quy luật và nó chạy loạn. Những kẻ nói dối kỷ lục, mỗi kẻ yên ả qua nhiều chữ số hơn mọi c
nhỏ hơn, là 2, 7, 57, 182, 1068, 14557, … và danh sách kéo dài đến 1000 chữ số yên ả.

<details><summary>Tự kiểm tra một kẻ, bằng Python thuần: c = <code>38533618339183472936432</code> yên ả suốt 35 chữ số</summary>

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

Vì sao chúng nói dối, bốn con số đặc biệt mà kẻ nói dối nào cũng nằm gần, những kẻ nói dối của các lũy thừa khác, và các kỷ lục được tìm ra thế nào:
[liars/README.md](../../liars/README.md).

<p align="center"><a href="https://connabyss.github.io/past-forever/"><img src="../../media/try-it-now.svg" width="300" alt="Thử ngay: mở playground trong trình duyệt của bạn"></a></p>

<p align="center">hoặc đi một vòng <a href="https://connabyss.github.io/past-forever/#wonders">tham quan có hướng dẫn</a>: 7 ví dụ, mỗi ví dụ một lần chạm</p>

## Cả ngôn ngữ trên một màn hình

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

## Ba câu trả lời thật thà

Mọi giá trị đi ra từ một vòng lặp forever đều là một trong ba thứ:

| câu trả lời | ví dụ | nó đã in ra |
|---|---|---|
| một con số, có chứng minh | cộng 9, 90, 900, … mãi mãi | `…999999999999  (this is -1)` |
| **không bao giờ ổn định**, có chứng minh | `x = 6`, bình phương mãi mãi | `never settles` (hai chữ số cuối cứ đi 36, 96, 16, 56 mãi mãi) |
| **không thấy được điểm cuối** | 196, đảo ngược rồi cộng mãi mãi | `can't see the end` |

Tìm kiếm cũng hoạt động như vậy. "Có số chính phương nào tận cùng bằng 7 không?" trả lời `no  (proved)` sau khi xem xét vô hạn
số chính phương. Phép đếm cũng có thể vượt qua cả mãi mãi: đếm đến forever, cộng thêm một, và bạn được `forever + 1`.

**Đôi lời về `proved`.** Nó có nghĩa là được chứng minh bằng chính các quy tắc viết tay của engine, liệt kê trong
[HOW_IT_KNOWS.md](../../HOW_IT_KNOWS.md). Chưa có nhà toán học nào xem xét chúng và chưa có trợ lý chứng minh nào kiểm tra chúng. Một
bộ kiểm tra riêng, không dùng chung mã với engine, chứng minh lại nhiều đáp án lần thứ hai ở mỗi bản build, và một phép kiểm tra chéo
ngẫu nhiên ([tests/referee.js](../../tests/referee.js)) thử hàng nghìn vòng lặp ngẫu nhiên đối chiếu với số học thông thường: những phép kiểm tra mạnh, chứ không phải chứng minh. HOW_IT_KNOWS.md ghi rõ đáp án nào được loại nào.
`proved` dừng ở đâu, từng quy tắc một, có trong **[SPEC.md](../../SPEC.md)**: cả ngôn ngữ với mỗi quy tắc được gắn nhãn đã chứng minh,
đã kiểm thử hay giả thuyết, một [ngữ pháp](../../grammar.ebnf) hình thức, và [43 chương trình chuẩn](../../CONFORMANCE.md) với đúng
đầu ra mà mỗi chương trình phải in, được chạy ở mỗi bản build.

## Kết quả và đính chính

<p align="center"><a href="../../BREAK_IT.md"><img src="https://raw.githubusercontent.com/connabyss/past-forever/sign/sign.jpg" width="480" alt="Past Forever đã trải qua chừng này ngày mà chưa bị phá. Bắt được lỗi của nó và tấm biển sẽ về 0 kèm tên bạn: xem BREAK_IT.md."></a><br><sub><a href="https://raw.githubusercontent.com/connabyss/past-forever/sign/stats.json">Các con số trên tấm biển, dạng văn bản</a></sub></p>

<p align="center"><b>AI của bạn có phá được nó không?</b> <a href="https://github.com/connabyss/past-forever/issues/new?template=siege.yml">Mở một issue Siege</a> với một vòng lặp và tên AI đã viết nó. Một robot chạy nó, kiểm tra đáp án bằng cách thứ hai trong Python thuần và trả lời trong khoảng một phút. <a href="../../siege/README.md">Bảng xếp hạng</a> xếp hạng các AI.</p>

**[Phát hiện](../../HALL_OF_FAME.md#finds):** ba dãy tìm được nhờ Past Forever mà chưa có trong OEIS: những kẻ nói dối kỷ lục của
`x × x + c` và của `x ^ 4 + c`, và các đáp án số nguyên của những tổng vô hạn các bình phương giai thừa. Mỗi dãy đều kèm một
phép kiểm tra bằng Python thuần.

**[Đính chính](../../HALL_OF_FAME.md#breakers):** tìm một vòng lặp mà Past Forever nói `proved` nhưng lại sai, hoặc một vòng lặp mà nó nói
`can't see the end` còn bạn chỉ ra được đáp án, và tên bạn sẽ ở đây. Đã có tám trường hợp làm được, phần lớn là các agent AI: hai người bắt được
một khẳng định sai, một người làm nó treo, và số còn lại tìm ra những vòng lặp mà nó chưa thấy được điểm cuối. Mỗi trường hợp đều có liên kết đến bản sửa. Còn có
những thử thách đang mở, như một kẻ nói dối yên ả suốt 10.000 chữ số: [BREAK_IT.md](../../BREAK_IT.md).

Để tự kiểm tra bất kỳ khẳng định nào ở đây, hoặc chạy lại phép kiểm tra của người khác, hãy mở một hồ sơ: [CASES.md](../../CASES.md) có các
bước và danh sách cho đến nay.

## Một ngôn ngữ thật sự, có bằng chứng

- **Một bản đặc tả nói rõ nó chắc đến đâu.** [SPEC.md](../../SPEC.md) gom cả ngôn ngữ vào một chỗ, và mỗi quy tắc được gắn nhãn
  đã chứng minh, đã chứng minh hai lần (một bộ kiểm tra riêng chứng minh lại), đã kiểm thử hay giả thuyết. [Ngữ pháp](../../grammar.ebnf) là EBNF
  hình thức, và 43 [chương trình chuẩn](../../CONFORMANCE.md) được kiểm tra từng byte ở mỗi pull request.
- **Cài đặt như mọi ngôn ngữ khác.** `npx past-forever` từ [npm](https://www.npmjs.com/package/past-forever), được phát hành
  thẳng từ GitHub Actions với một bản ghi nguồn gốc có chữ ký và không có token ở bất cứ đâu ([tự kiểm tra một bản tải về](../../SECURITY.md#check-a-release)). Chương trình là các file `.forever`.
- **Tô màu trong trình soạn thảo.** Cài **Past Forever** từ
  [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=connabyss.past-forever) hoặc
  [Open VSX](https://open-vsx.org/extension/connabyss/past-forever) (VSCodium, Cursor và các trình khác). Sẽ có một test báo lỗi nếu
  ngôn ngữ có thêm một từ mà bộ tô màu chưa biết.
- **Kiểm tra theo ba cách.** `node tests/run.js` (hơn 900 phép kiểm tra), một trọng tài ném hàng nghìn vòng lặp ngẫu nhiên vào để đối chiếu với số học
  thông thường, và một [bộ kiểm tra thứ hai bằng Python](../../tests/certify.py) không dùng chung mã với engine. Người lạ tấn công
  nó trong [Siege](../../siege/README.md), và những ai đã phá được nó có tên trong [Bảng Vinh Danh](../../HALL_OF_FAME.md).
- **Sẵn sàng cho các benchmark AI.** [bench/esolang-bench](../../bench/esolang-bench/README.md) có 20 bài "cái này in ra gì?"
  theo đúng định dạng của [EsoLang-Bench](https://arxiv.org/abs/2603.09678), nơi các mô hình hàng đầu chỉ đạt từ 0 đến 11% trên
  các ngôn ngữ esoteric. Mọi đáp án đều do engine in ra.
- **Vận hành như một dự án nghiêm túc.** Đạt [OpenSSF Best Practices](https://www.bestpractices.dev/en/projects/17428),
  [Scorecard](https://scorecard.dev/viewer/?uri=github.com/connabyss/past-forever) ở mỗi lần merge, và ghi chú phát hành cho mọi phiên bản trong [releases/](../../releases/).

  [![OpenSSF Best Practices](https://www.bestpractices.dev/projects/17428/badge)](https://www.bestpractices.dev/projects/17428)
  [![OpenSSF Scorecard](https://img.shields.io/ossf-scorecard/github.com/connabyss/past-forever?label=openssf%20scorecard)](https://scorecard.dev/viewer/?uri=github.com/connabyss/past-forever)

## Thêm nữa

- [Thử trên máy tính bỏ túi trước](../../CALCULATOR.md): bảy bước, hai phút, không cần biết toán.
- [Một chuyến tham quan ngôn ngữ](../../GUIDE.md): bốn dòng bình phương mãi mãi, những chữ số cuối của số Graham (và một
  bài hát làm từ chúng), và `hunt`, thứ thử cả một dải vòng lặp cùng lúc.
- [Kẻ nói dối](../../liars/README.md): vì sao chúng nói dối, các kỷ lục, và những lũy thừa nào có thể nói dối.
- [Làm sao nó biết](../../HOW_IT_KNOWS.md): mọi quy tắc đằng sau một `proved`, và những ghi chú thật thà về điều gì đã và chưa được kiểm tra.
- [Bản đặc tả](../../SPEC.md): mỗi chương trình có nghĩa là gì, mỗi quy tắc chắc đến đâu, [ngữ pháp](../../grammar.ebnf) và các
  [chương trình chuẩn](../../CONFORMANCE.md).

## Chạy nó

Bạn cần Node.js 18 trở lên. Không có thư viện phụ thuộc nào.

```
git clone https://github.com/connabyss/past-forever && cd past-forever
node cli.js examples/own_square.txt --why
node cli.js examples/own_square.txt --json   # one JSON object, for programs that read the answers
node tests/run.js        # ok: N checks, about 15 seconds
node tests/referee.js    # the random cross-check, about 5 minutes
node tests/certify_gen.js 300 2027 | python3 tests/certify.py   # the independent checker, about a minute
```

Không cần clone để chạy chương trình của riêng bạn: `npx past-forever my_program.forever --why`. Lưu chương trình dưới dạng `.forever`
(tên nào cũng chạy, và đuôi `.txt` của các ví dụ vẫn dùng được). Để có màu trong VS Code, extension nằm trong
[editors/vscode/](../../editors/vscode/): cài **Past Forever** từ
[VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=connabyss.past-forever) hoặc
[Open VSX](https://open-vsx.org/extension/connabyss/past-forever) (cho VSCodium, Cursor và các trình khác), hoặc chạy
`code --install-extension connabyss.past-forever`.

### Dành cho các agent AI

`node mcp.js` là một máy chủ MCP không có thư viện phụ thuộc. Các công cụ của nó là `run_program` (mọi đáp án, kèm quy tắc đằng
sau), `language_guide`, `siege_attack_link` và `attack_past_forever`: chỉ một lần gọi là chấm một vòng lặp bằng hai bộ kiểm tra của
[Siege](../../siege/README.md) và trả về phán quyết dưới dạng JSON, và với `submit: true` nó mở cuộc tấn công
bằng tài khoản GitHub của bạn, nên mô hình của bạn tự lên bảng xếp hạng AI. Công cụ đó cần Python 3 trong `PATH` dưới tên
`python3` cho bộ kiểm tra thứ hai; các công cụ khác chỉ cần Node. Để thêm nó vào Claude Code:

```
claude mcp add past-forever -- node /path/to/past-forever/mcp.js
```

Các AI lập trình khác nhận cùng lệnh đó trong phần cài đặt MCP. Có một bản đồ ngắn cho agent tại
[connabyss.github.io/past-forever/llms.txt](https://connabyss.github.io/past-forever/llms.txt).

Playground là một file duy nhất, [docs/index.html](../../docs/index.html), và cuộn giấy piano là [docs/sing.html](../../docs/sing.html). Dựng lại cả hai
bằng `python3 page/build.py`. `node tests/sing.js` kiểm tra cuộn giấy piano trong trình duyệt (cần Playwright).

## Một ngôn ngữ chị em: PARADOX

[paradox/](../../paradox/) là một thí nghiệm thứ hai, riêng biệt: một ngôn ngữ có du hành thời gian. Viết `x = future(x)` và x
bắt đầu bằng giá trị mà nó sẽ có khi chương trình kết thúc. PARADOX chỉ giữ lại những dòng thời gian không tự mâu thuẫn:
nó phân tích số ra thừa số bằng cách "nhận đáp án từ tương lai", bắt được nghịch lý người ông, và tìm ra
con số 10 chữ số duy nhất tự mô tả chính nó, `6210001000`. Nó chạy trên Python và bộ giải z3, không phải trên forever.js.

## Nó từ đâu mà có

connabyss đã nhờ Claude (một AI) tạo ra một ngôn ngữ mới lạ lùng, nảy ra từ việc chơi đùa với các con số.
Một ý tưởng từ trò chơi đó là một vòng lặp kết thúc sau cả mãi mãi, và connabyss đã chọn nó. Ngôn ngữ được xây dựng trong một ngày
với Claude Code, và những vòng lặp nói dối xuất hiện trong lúc tìm kiếm bằng nó.

Giấy phép MIT. Giấy của cuộn piano là Paper 001 từ [ambientCG](https://ambientcg.com/view?id=Paper001), CC0.

<sub>Đọc bằng: [English](../../README.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [Português (Brasil)](README.pt-BR.md) · [한국어](README.ko.md)</sub>
