const maxLift = unit => unit === 'kg' ? 900 : 2000;
const validWeight = (weight, unit) => Number.isFinite(weight) && weight > 0 && weight <= maxLift(unit);
const validReps = (reps, max = 30) => Number.isInteger(reps) && reps >= 1 && reps <= max;

const formulas = {
  Epley: (w, r) => w * (1 + r / 30),
  Brzycki: (w, r) => w * 36 / (37 - r),
  Lombardi: (w, r) => w * r ** 0.10,
  Mayhew: (w, r) => 100 * w / (52.2 + 41.9 * Math.exp(-0.055 * r)),
  "O'Conner": (w, r) => w * (1 + 0.025 * r),
  Wathan: (w, r) => 100 * w / (48.8 + 53.8 * Math.exp(-0.075 * r)),
  Lander: (w, r) => 100 * w / (101.3 - 2.67123 * r),
};

export const FORMULAS = Object.freeze(['Consensus Median', ...Object.keys(formulas)]);

export function estimate1RM(weight, reps, unit = 'lb', formula = FORMULAS[0]) {
  if ((unit !== 'lb' && unit !== 'kg') || !validWeight(weight, unit) || !validReps(reps)) return null;
  const estimates = Object.entries(formulas).map(([name, calculate]) =>
    [name, reps === 1 ? weight : calculate(weight, reps)]);
  const sorted = estimates.map(([, value]) => value).sort((a, b) => a - b);
  return {
    value: estimates.find(([name]) => name === formula)?.[1] ?? sorted[3],
    low: sorted[0],
    high: sorted.at(-1),
    estimates,
  };
}

export function logEstimate(weightKg, reps) {
  if (!validWeight(weightKg, 'kg') || !validReps(reps)) return null;
  if (reps === 1) return weightKg;
  return (formulas.Epley(weightKg, reps) + formulas.Brzycki(weightKg, reps)) / 2;
}
