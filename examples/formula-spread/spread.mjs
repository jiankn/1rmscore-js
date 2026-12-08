const form = document.querySelector('#controls');
const load = document.querySelector('#load');
const unit = document.querySelector('#unit');
const limit = document.querySelector('#limit');
const summary = document.querySelector('#summary');
const results = document.querySelector('#results');
const tbody = results.querySelector('tbody');

try {
  const { estimate1RM } = await import('https://cdn.jsdelivr.net/npm/1rmscore@0.1.0/index.mjs');
  const format = new Intl.NumberFormat('en', { maximumFractionDigits: 1 });

  function render() {
    const weight = load.valueAsNumber;
    const count = limit.valueAsNumber;
    const selectedUnit = unit.value;
    if (!form.reportValidity()) return;

    const rows = Array.from({ length: count }, (_, index) => {
      const reps = index + 1;
      const { low, value, high, estimates } = estimate1RM(weight, reps, selectedUnit);
      const min = estimates.find(([, estimate]) => estimate === low)[0];
      const max = estimates.find(([, estimate]) => estimate === high)[0];
      const cells = [reps, low, value, high, high - low].map(n => format.format(n));
      cells.push(high === low ? 'All formulas agree' : `${min} / ${max}`);

      const row = document.createElement('tr');
      for (const cell of cells) row.insertCell().textContent = cell;
      return row;
    });

    tbody.replaceChildren(...rows);
    results.hidden = false;
    const { low, high } = estimate1RM(weight, count, selectedUnit);
    summary.textContent = `Estimates use ${selectedUnit}. At ${count} rep(s), the spread is ${format.format(high - low)} ${selectedUnit}.`;
  }

  unit.addEventListener('change', () => {
    load.max = unit.value === 'kg' ? '900' : '2000';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    render();
  });
  render();
} catch {
  summary.textContent = 'The published module could not load. Reload the page or open the online calculator below.';
}
