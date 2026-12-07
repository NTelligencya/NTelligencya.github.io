# How AI Reads a Handwritten Number

Page: `/simulations/how-ai-reads-a-number/index.html`
Built 7 December 2026. Last changed 7 December 2026.

## What it teaches and for whom

Shows how a machine reads a handwritten number: a picture becomes numbers, a filter finds edges, and a trained model gives each number from 0 to 9 a score. Written for students with no machine learning background, including NT community and workforce students and CDU TAFE ICT students. It also states where the machine goes wrong and why a person checks the result.

## What it covers

- **What the machine has to do, and why it matters:** a computer stores a picture as numbers; machine learning defined; the link to a car camera reading a speed sign.
- **The figure:** an interactive isometric "reading bench" with five steps. Ink (the card as written), Numbers (784 pixels, a pin as tall as each value from 0 to 255), Edges (a probe that reads nine pixels and a dial that swings at an edge), Untrained (every score 10%), Trained (the post for 2 stands tallest).
- **The five steps in the figure:** each step in plain words, with the terms pixel, edge, filter, score and training defined.
- **Try it yourself:** four practice tasks.
- **What the machine gets wrong:** the test accuracy, the fact that the scores always add up to 100%, and why a person checks.
- **What is real in this figure:** a table separating the real data from the invented bench.
- **Sources used.**

Controls: five step buttons and a dark and light view button under the figure (44 px high); keys 1 to 5 for steps, arrow keys to move the probe, T for the view; pointing at or tapping the pins moves the probe in the Numbers and Edges steps. The figure plays through the steps by itself until someone uses it, then resumes after 14 seconds without input. It stops when scrolled out of view and stays still under reduced motion.

## Data and where it came from

- The handwritten 2 is MNIST test image index 1 (the second of 10,000). Its 784 pixel values are used unchanged. In dark view the ink is drawn light on a dark card.
- Edge readings: a 3 by 3 Sobel filter over those values, shown from 0 to 100 as a share of the strongest edge on this card.
- Scores: a small model trained for this page on 7 December 2026 on the 60,000 MNIST training images. It is a fixed Sobel edge layer (four directions, 2 by 2 average pooled, 676 features) followed by one trained scoring step (softmax regression, 6,770 weights, 30 passes, seeded). Results of that run: 97.29% correct on the 10,000 test images (271 wrong); this card scored as a 2 at over 99.9%.
- The untrained scores (10% each) are what the same model gives with every weight at zero.
- MNIST files were copied on 6 December 2026 from the mirror at github.com/fgnt/mnist.
- Every number on the page is read from one `MODEL` object, built from `reader_model.json`.

## Sources

- LeCun, Y., Cortes, C. and Burges, C. J. C. (1998). The MNIST database of handwritten digits.
- LeCun, Y., Bottou, L., Bengio, Y. and Haffner, P. (1998). Gradient-based learning applied to document recognition. Proceedings of the IEEE, 86(11), 2278 to 2324.
- Figure drawn with the open-source anatomy kit (github.com/wheresryan22/anatomy, MIT licence), commit 1482e8469b0a9e0d8cc18ea2740a01423d29ae80.

## How to edit the content

The page is generated. Do not hand-edit `index.html`; change the build files and rebuild. They are beside the repo in `ntworldink-LIVE/how-ai-reads-a-number-build/`:

- `build.mjs`: the figure geometry, the live script and all page text. The site page text is in the last block, under the comment "ntworldink.com page". The last-updated date is the `UPDATED` constant there.
- `reader_model.json`: the pixel values, edge values, scores and accuracy.
- `train_model.py`: retrains the model and rewrites `reader_model.json` (numpy only). To use a different handwritten number, change `K`.

Rebuild:

```
git clone https://github.com/wheresryan22/anatomy kit && git -C kit checkout 1482e8469b0a9e0d8cc18ea2740a01423d29ae80
node build.mjs kit reader_model.json out
```

Copy `out/site/index.html` over this folder's `index.html`, then run `node tools/add-meta.js` from the repo root, because a rebuild removes the social tags that script writes into the head.

## Links in and out

- In: card in the AI Workshop group of `/simulations/index.html`.
- Out: brand link to the home page; "Simulation Tools" link back to `/simulations/`.
- Related tools in the same group: How AI Predicts the Next Word, How Image Generation Works, How AI Training Works: Turn the Knobs.
