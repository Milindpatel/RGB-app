# The Great RGB Color Game

Guess which square matches the RGB value shown in the header. Plain HTML, CSS and JavaScript.

![CI](https://github.com/Milindpatel/RGB-app/actions/workflows/ci.yml/badge.svg)

## How to play

- Click the square whose color matches `rgb(r, g, b)` in the header.
- A wrong guess fades that square out; the right one turns every square (and the header) that color.
- **Easy** uses 3 squares, **Hard** uses 6. **New Colors** starts a new round.
- Works with the keyboard: <kbd>Tab</kbd> to a square and press <kbd>Enter</kbd>.

## Run

Open `index.html` in a browser. To publish, enable **Settings → Pages → Deploy from a branch** (`master`, root).

## Tests

```bash
node --test      # Node 20+
```

`colorGame-core.js` holds the game logic (unit-tested); `colorGame.js` wires it to the page.
