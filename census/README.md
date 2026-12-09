# The Past Forever Census

Some loops run forever and still have an answer. The census runs every small loop of ten shapes through Past Forever
and checks each answer again in plain Python. The ones that stump Past Forever are the point: come teach it.

<p align="center"><a href="https://github.com/connabyss/past-forever/blob/census/HOLDOUTS.md"><picture><source media="(max-width: 700px)" srcset="https://raw.githubusercontent.com/connabyss/past-forever/census/census-phone.svg"><img src="https://raw.githubusercontent.com/connabyss/past-forever/census/census.svg" width="800" alt="The census board: a black sun with the number of loops that stump Past Forever, how many it solved, a bar for each shape, a few of the stumpers with their answers, and the latest knockouts. Click for the full list of loops that stump it."></picture></a></p>

**[Everything that stumps it](https://github.com/connabyss/past-forever/blob/census/HOLDOUTS.md)** · every loop, shape by shape:
[square](https://github.com/connabyss/past-forever/blob/census/families/square.md) ·
[square-minus](https://github.com/connabyss/past-forever/blob/census/families/square-minus.md) ·
[cube](https://github.com/connabyss/past-forever/blob/census/families/cube.md) ·
[power](https://github.com/connabyss/past-forever/blob/census/families/power.md) ·
[tower](https://github.com/connabyss/past-forever/blob/census/families/tower.md) ·
[self-power](https://github.com/connabyss/past-forever/blob/census/families/self-power.md) ·
[line](https://github.com/connabyss/past-forever/blob/census/families/line.md) ·
[thirds](https://github.com/connabyss/past-forever/blob/census/families/thirds.md) ·
[flip](https://github.com/connabyss/past-forever/blob/census/families/flip.md) ·
[flip-over](https://github.com/connabyss/past-forever/blob/census/families/flip-over.md) ·
[the latest count](https://github.com/connabyss/past-forever/actions/workflows/census.yml)

## What each loop gets

The numbers here have digits that run forever to the left, like …918212890625. A loop **settles** when its last digits
stop changing (start at `x = 5`, then `forever: x = x × x`, and they settle on …918212890625). If they never stop, it
**never settles**.

| On the board | What it means |
|---|---|
| **Past Forever solved it** | Past Forever answered (settles or never settles), and the second checker agrees or can't tell. |
| **our checker proved it** | Past Forever says "can't see the end", but the second checker proves the answer. Past Forever has a rule to learn. These go to the [Siege](../siege/README.md), one issue per kind of loop. |
| **nobody's proved it** | Past Forever can't see the end and the second checker can't prove it either. A real holdout. |
| **a person proved it** | A holdout someone proved by hand, with the issue that shows it. |
| **the checkers disagree** | A possible break: it goes to the Siege, and a person looks. |
| **not allowed (÷ 2 or 5)** | Past Forever stops, rightly: the loop divides by something with a 2 or a 5 underneath, which no endless whole number can do. |

"Stumped" on the sun counts every loop Past Forever can't see the end of, whoever proved it.

The first count found no real holdouts. Every loop that stumps Past Forever has a textbook answer: towers
`x = a ^ x + c` settle (Carmichael's lambda), `x = c / x + 1` settles when 10 divides c (each step fixes one more digit),
and the rest never settle (a ring in the last digits). Those proofs live in the second checker. So for now the dare is
**teach the engine**. Bigger, stranger shapes are where the real unknowns will show up.

## Teach it, or crack one

- **Teach the engine**: open a pull request that adds a rule to [forever.js](../forever.js). When it merges, the census
  counts again, and every loop your rule now solves is listed under **knockouts** with your commit. The
  [referee](../tests/referee.js) still has to pass, so a new rule can never print a wrong `proved`.
- **By hand**: when a loop nobody's proved shows up, press *crack it* next to it. It opens a
  [Census crack](https://github.com/connabyss/past-forever/issues/new?template=census.yml) issue with the loop filled
  in; add your answer and why. A person checks it. If it holds, the loop goes in [cracked.json](cracked.json) with your
  name, the census shows it as proved by you, and you go in the [Hall of Fame](../HALL_OF_FAME.md) under Finds.

## The two checkers

The same two the Siege uses: the engine, [forever.js](../forever.js) through `node cli.js --json`, and
[siege/check.py](../siege/check.py), plain Python that shares no code with it. Its "never settles" is a proof (the
ring lemma). Its "settles" is a proof for towers and for `x = c / x + d` with 10 dividing c, and only a check
otherwise, so the pages show that one as a guess.

## Where things live

[families.js](families.js) lists the shapes and their ranges (only ever add to it, so every loop id keeps meaning the
same loop). [census.js](census.js) runs them all side by side, compares, paints the board and writes the pages.
[.github/workflows/census.yml](../.github/workflows/census.yml) runs it every Sunday and whenever `forever.js` or the
checker changes on main. The count, the board, the pages and the knockout history (`knockouts.jsonl`) live on the
`census` branch, replaced each time. `node tests/census.js` checks it all.

cracked.json holds one line per crack that a person checked: `{"id": "tower/a=2,c=0", "who": "their-login", "issue": 123}`.
