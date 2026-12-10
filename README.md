# Roman numeral generator

Converts an integer from 1 to 3999 into a Roman numeral. Works in Node.js and the browser.

```sh
npm install
npm test        # compile and run the tests
npm run bench   # compare speed with greedy subtraction
```

For the browser, run `npm run build`, and open `index.html`.

## Approach

Each decimal place follows the same pattern with its own symbols (I/V/X, X/L/C, C/D/M), so the function looks up each digit in a small hand-written table and joins the results: 1994 → `M` + `CM` + `XC` + `IV`.

## Assumptions

- Input outside 1–3999 throws a `RangeError`; anything that is not an integer throws a `TypeError`.
