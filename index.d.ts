export type Unit = 'lb' | 'kg';
export type Formula = 'Epley' | 'Brzycki' | 'Lombardi' | 'Mayhew' |
  "O'Conner" | 'Wathan' | 'Lander';
export type Method = 'Consensus Median' | Formula;

export interface Estimate {
  value: number;
  low: number;
  high: number;
  estimates: [Formula, number][];
}

export const FORMULAS: readonly Method[];
export function estimate1RM(weight: number, reps: number, unit?: Unit, formula?: Method): Estimate | null;
export function logEstimate(weightKg: number, reps: number): number | null;
