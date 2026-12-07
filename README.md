# 1RM Score for JavaScript

Estimate a lifter's one-rep max from a completed set. The package runs locally in Node.js or an ESM-capable browser build and has no runtime dependencies.

```sh
npm install 1rmscore
```

```js
import { estimate1RM, logEstimate } from '1rmscore';

const result = estimate1RM(100, 5, 'kg', 'Epley');
console.log(result?.value.toFixed(1)); // 116.7

// Compare sessions using a consistent Epley–Brzycki average.
const sessions = [
  { weightKg: 100, reps: 5 },
  { weightKg: 105, reps: 4 },
];
const estimates = sessions.map(({ weightKg, reps }) => logEstimate(weightKg, reps));
```

- `estimate1RM(weight, reps, unit = 'lb', formula = 'Consensus Median')` returns `{ value, low, high, estimates }`. All results use the input unit. The median weighs the seven formulas equally. `low` and `high` are the smallest and largest formula outputs, and do not represent a confidence interval.
- `logEstimate(weightKg, reps)` returns a single value in kilograms from the average of Epley and Brzycki.
- Both functions return `null` for invalid inputs. Accepted loads are above zero and up to 900 kg or 2,000 lb, with 1–30 whole reps. A completed single returns the original load. Estimates from high-rep sets can vary widely.
- `FORMULAS` lists the supported methods. JavaScript callers who pass an unknown formula get the consensus median.

Compare the same set in the [1RM Score calculator](https://1rmscore.com/) or see the [API guide](https://jiankn.github.io/1rmscore-js/).

MIT licensed.
