import { readFileSync } from 'node:fs';
import { parse } from 'csv-parse/sync';
import { logEstimate } from '1rmscore';

const source = process.argv[2];
if (!source) {
  throw new Error('Usage: node workout-sessions.mjs sets.csv');
}

const rows = parse(readFileSync(source), {
  bom: true,
  columns: true,
  skip_empty_lines: true,
  trim: true,
});
const sessions = new Map();
const poundsPerKilogram = 2.20462262;

for (const [index, row] of rows.entries()) {
  const { date, exercise, unit, set_type: setType } = row;
  if (setType === 'warmup') continue;
  const weight = Number(row.weight);
  const weightKg = unit === 'lb' ? weight / poundsPerKilogram : weight;
  const estimate = logEstimate(weightKg, Number(row.reps));
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !exercise ||
      !['kg', 'lb'].includes(unit) || setType !== 'work' || estimate === null) {
    throw new Error(`Invalid workout set in CSV record ${index + 2}`);
  }

  const key = JSON.stringify([date, exercise]);
  const best = sessions.get(key);
  if (!best || estimate > best.estimated1rmKg) {
    sessions.set(key, { date, exercise, estimated1rmKg: estimate });
  }
}

const trend = [...sessions.values()]
  .sort((a, b) => a.date.localeCompare(b.date) || a.exercise.localeCompare(b.exercise))
  .map(row => ({ ...row, estimated1rmKg: Number(row.estimated1rmKg.toFixed(1)) }));
console.log(JSON.stringify(trend, null, 2));
