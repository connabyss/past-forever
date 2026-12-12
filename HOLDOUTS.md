# What stumps Past Forever

Some loops run forever and still have an answer. The numbers here have digits that run forever to the left, like
…918212890625, and a loop **settles** when its last digits stop changing (start at `x = 5`, then `forever: x = x × x`,
and they settle on …918212890625). If they never stop, it **never settles**.

Past Forever solved 2,335 of the 2,629 loops in the census. **15 stump it**: it says "can't see the end".
Counted 2026-12-12 ([the run](https://github.com/connabyss/past-forever/actions/runs/48938270376)).

Crack one and your name goes on it, in the census and in the [Hall of Fame](https://github.com/connabyss/past-forever/blob/main/HALL_OF_FAME.md) under Finds:

- **Prove it by hand**: press *crack it* and show the answer with your reasoning. A person checks it.
- **Teach the engine**: a pull request that adds a rule to forever.js which solves it. The next count lists it under
  knockouts with your commit. The referee checks a big sample of loops, which catches most wrong rules but isn't a
  guarantee, so the pull request also shows why the rule is right.

## Undecided (15)

Past Forever can't see the end, and our checker ([siege/check.py](https://github.com/connabyss/past-forever/blob/main/siege/check.py)) can't prove an answer either.

| loop | Past Forever | our checker | |
|---|---|---|---|
| `x = 1; forever: x = 16 / x + 2` | can't see the end | can't read it: dividing by a number with a 2 or 5 in it | [run it](https://connabyss.github.io/past-forever/#code=x%20%3D%201%0Aforever%3A%20x%20%3D%2016%20%2F%20x%20%2B%202%0Ashow%20x%0Awhy%20x) · [crack it](https://github.com/connabyss/past-forever/issues/new?template=census.yml&title=Census%3A+fraction%2Fa%3D2%2Cc%3D16&loop=x+%3D+1%0Aforever%3A+x+%3D+16+%2F+x+%2B+2%0Ashow+x) |
| `x = 1; forever: x = 24 / x + 2` | can't see the end | can't read it: dividing by a number with a 2 or 5 in it | [run it](https://connabyss.github.io/past-forever/#code=x%20%3D%201%0Aforever%3A%20x%20%3D%2024%20%2F%20x%20%2B%202%0Ashow%20x%0Awhy%20x) · [crack it](https://github.com/connabyss/past-forever/issues/new?template=census.yml&title=Census%3A+fraction%2Fa%3D2%2Cc%3D24&loop=x+%3D+1%0Aforever%3A+x+%3D+24+%2F+x+%2B+2%0Ashow+x) |
| `x = 1; forever: x = 2 / x + 4` | can't see the end | can't read it: dividing by a number with a 2 or 5 in it | [run it](https://connabyss.github.io/past-forever/#code=x%20%3D%201%0Aforever%3A%20x%20%3D%202%20%2F%20x%20%2B%204%0Ashow%20x%0Awhy%20x) · [crack it](https://github.com/connabyss/past-forever/issues/new?template=census.yml&title=Census%3A+fraction%2Fa%3D4%2Cc%3D2&loop=x+%3D+1%0Aforever%3A+x+%3D+2+%2F+x+%2B+4%0Ashow+x) |
| `x = 1; forever: x = 10 / x + 4` | can't see the end | can't read it: dividing by a number with a 2 or 5 in it | [run it](https://connabyss.github.io/past-forever/#code=x%20%3D%201%0Aforever%3A%20x%20%3D%2010%20%2F%20x%20%2B%204%0Ashow%20x%0Awhy%20x) · [crack it](https://github.com/connabyss/past-forever/issues/new?template=census.yml&title=Census%3A+fraction%2Fa%3D4%2Cc%3D10&loop=x+%3D+1%0Aforever%3A+x+%3D+10+%2F+x+%2B+4%0Ashow+x) |
| `x = 1; forever: x = 14 / x + 4` | can't see the end | can't read it: dividing by a number with a 2 or 5 in it | [run it](https://connabyss.github.io/past-forever/#code=x%20%3D%201%0Aforever%3A%20x%20%3D%2014%20%2F%20x%20%2B%204%0Ashow%20x%0Awhy%20x) · [crack it](https://github.com/connabyss/past-forever/issues/new?template=census.yml&title=Census%3A+fraction%2Fa%3D4%2Cc%3D14&loop=x+%3D+1%0Aforever%3A+x+%3D+14+%2F+x+%2B+4%0Ashow+x) |
| `x = 1; forever: x = 22 / x + 4` | can't see the end | can't read it: dividing by a number with a 2 or 5 in it | [run it](https://connabyss.github.io/past-forever/#code=x%20%3D%201%0Aforever%3A%20x%20%3D%2022%20%2F%20x%20%2B%204%0Ashow%20x%0Awhy%20x) · [crack it](https://github.com/connabyss/past-forever/issues/new?template=census.yml&title=Census%3A+fraction%2Fa%3D4%2Cc%3D22&loop=x+%3D+1%0Aforever%3A+x+%3D+22+%2F+x+%2B+4%0Ashow+x) |
| `x = 1; forever: x = 24 / x + 4` | can't see the end | can't read it: dividing by a number with a 2 or 5 in it | [run it](https://connabyss.github.io/past-forever/#code=x%20%3D%201%0Aforever%3A%20x%20%3D%2024%20%2F%20x%20%2B%204%0Ashow%20x%0Awhy%20x) · [crack it](https://github.com/connabyss/past-forever/issues/new?template=census.yml&title=Census%3A+fraction%2Fa%3D4%2Cc%3D24&loop=x+%3D+1%0Aforever%3A+x+%3D+24+%2F+x+%2B+4%0Ashow+x) |
| `x = 1; forever: x = 30 / x + 4` | can't see the end | can't read it: dividing by a number with a 2 or 5 in it | [run it](https://connabyss.github.io/past-forever/#code=x%20%3D%201%0Aforever%3A%20x%20%3D%2030%20%2F%20x%20%2B%204%0Ashow%20x%0Awhy%20x) · [crack it](https://github.com/connabyss/past-forever/issues/new?template=census.yml&title=Census%3A+fraction%2Fa%3D4%2Cc%3D30&loop=x+%3D+1%0Aforever%3A+x+%3D+30+%2F+x+%2B+4%0Ashow+x) |
| `x = 1; forever: x = 6 / x + 8` | can't see the end | can't read it: dividing by a number with a 2 or 5 in it | [run it](https://connabyss.github.io/past-forever/#code=x%20%3D%201%0Aforever%3A%20x%20%3D%206%20%2F%20x%20%2B%208%0Ashow%20x%0Awhy%20x) · [crack it](https://github.com/connabyss/past-forever/issues/new?template=census.yml&title=Census%3A+fraction%2Fa%3D8%2Cc%3D6&loop=x+%3D+1%0Aforever%3A+x+%3D+6+%2F+x+%2B+8%0Ashow+x) |
| `x = 1; forever: x = 10 / x + 8` | can't see the end | can't read it: dividing by a number with a 2 or 5 in it | [run it](https://connabyss.github.io/past-forever/#code=x%20%3D%201%0Aforever%3A%20x%20%3D%2010%20%2F%20x%20%2B%208%0Ashow%20x%0Awhy%20x) · [crack it](https://github.com/connabyss/past-forever/issues/new?template=census.yml&title=Census%3A+fraction%2Fa%3D8%2Cc%3D10&loop=x+%3D+1%0Aforever%3A+x+%3D+10+%2F+x+%2B+8%0Ashow+x) |
| `x = 1; forever: x = 18 / x + 8` | can't see the end | can't read it: dividing by a number with a 2 or 5 in it | [run it](https://connabyss.github.io/past-forever/#code=x%20%3D%201%0Aforever%3A%20x%20%3D%2018%20%2F%20x%20%2B%208%0Ashow%20x%0Awhy%20x) · [crack it](https://github.com/connabyss/past-forever/issues/new?template=census.yml&title=Census%3A+fraction%2Fa%3D8%2Cc%3D18&loop=x+%3D+1%0Aforever%3A+x+%3D+18+%2F+x+%2B+8%0Ashow+x) |
| `x = 1; forever: x = 20 / x + 8` | can't see the end | can't read it: dividing by a number with a 2 or 5 in it | [run it](https://connabyss.github.io/past-forever/#code=x%20%3D%201%0Aforever%3A%20x%20%3D%2020%20%2F%20x%20%2B%208%0Ashow%20x%0Awhy%20x) · [crack it](https://github.com/connabyss/past-forever/issues/new?template=census.yml&title=Census%3A+fraction%2Fa%3D8%2Cc%3D20&loop=x+%3D+1%0Aforever%3A+x+%3D+20+%2F+x+%2B+8%0Ashow+x) |
| `x = 1; forever: x = 26 / x + 8` | can't see the end | can't read it: dividing by a number with a 2 or 5 in it | [run it](https://connabyss.github.io/past-forever/#code=x%20%3D%201%0Aforever%3A%20x%20%3D%2026%20%2F%20x%20%2B%208%0Ashow%20x%0Awhy%20x) · [crack it](https://github.com/connabyss/past-forever/issues/new?template=census.yml&title=Census%3A+fraction%2Fa%3D8%2Cc%3D26&loop=x+%3D+1%0Aforever%3A+x+%3D+26+%2F+x+%2B+8%0Ashow+x) |
| `x = 1; forever: x = 28 / x + 8` | can't see the end | can't read it: dividing by a number with a 2 or 5 in it | [run it](https://connabyss.github.io/past-forever/#code=x%20%3D%201%0Aforever%3A%20x%20%3D%2028%20%2F%20x%20%2B%208%0Ashow%20x%0Awhy%20x) · [crack it](https://github.com/connabyss/past-forever/issues/new?template=census.yml&title=Census%3A+fraction%2Fa%3D8%2Cc%3D28&loop=x+%3D+1%0Aforever%3A+x+%3D+28+%2F+x+%2B+8%0Ashow+x) |
| `x = 1; forever: x = 30 / x + 8` | can't see the end | can't read it: dividing by a number with a 2 or 5 in it | [run it](https://connabyss.github.io/past-forever/#code=x%20%3D%201%0Aforever%3A%20x%20%3D%2030%20%2F%20x%20%2B%208%0Ashow%20x%0Awhy%20x) · [crack it](https://github.com/connabyss/past-forever/issues/new?template=census.yml&title=Census%3A+fraction%2Fa%3D8%2Cc%3D30&loop=x+%3D+1%0Aforever%3A+x+%3D+30+%2F+x+%2B+8%0Ashow+x) |

## Our checker proved these, Past Forever can't yet (0)

The answer is known (the proof is in the table), so here the job is teaching forever.js the rule.

None right now.

## A person proved these (0)

Holdouts someone cracked by hand, each with the issue that shows the proof.

None yet.

Shape by shape: [square](families/square.md) · [square-minus](families/square-minus.md) · [cube](families/cube.md) · [power](families/power.md) · [tower](families/tower.md) · [self-power](families/self-power.md) · [line](families/line.md) · [thirds](families/thirds.md) · [flip](families/flip.md) · [flip-over](families/flip-over.md) · [tower-plus](families/tower-plus.md) · [tower-times](families/tower-times.md) · [power-up](families/power-up.md) · [self-power-plus](families/self-power-plus.md) · [fraction](families/fraction.md). How it works: [census/README.md](https://github.com/connabyss/past-forever/blob/main/census/README.md).
