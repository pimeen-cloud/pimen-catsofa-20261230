[![make.fun · u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a](https://make.fun/badge/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a.svg)](https://make.fun/bounty/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a)
[![rank](https://make.fun/badge/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a/pimeen-cloud/pimen-catsofa-20261230/rank.svg)](https://make.fun/bounty/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a)
[![reward](https://make.fun/badge/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a/pimeen-cloud/pimen-catsofa-20261230/reward.svg)](https://make.fun/bounty/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a)

# The Cat Who Definitely Didn't Touch the Sofa

One picture, one lie. An orange tabby sits bolt upright beside a teal
sofa, paws placed neatly together, eyes wide and round, staring at the
camera with the face of a cat who has never done anything wrong in its
life. The sofa disagrees: the seat cushion is torn open in long parallel
claw marks with the stuffing bursting out, orange fur is drifted over
the cushions, the rug and the floorboards, and a second cushion lies
toppled on the floor, also shredded. The cat's expression says one
thing; everything within arm's reach of it says another.

## How it runs

`main.ts` (Node 22, no dependencies) copies the bundled `entry.png` to
`/output/entry.png`, creating `/output` if needed. The image path is
resolved relative to the script itself, so the working directory does
not matter. The picture is a 1024×1024 PNG, well under the 1 MiB cap,
with no text, no caption and no panels — just the suspect and the
evidence in a single frame.
