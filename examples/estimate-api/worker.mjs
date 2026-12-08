import { estimate1RM, FORMULAS } from '../../index.mjs';

const jsonHeaders = { 'Access-Control-Allow-Origin': '*' };

export default {
  fetch(request) {
    const url = new URL(request.url);
    if (url.pathname !== '/v1/estimate') {
      return new Response('Not found', { status: 404 });
    }
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: { ...jsonHeaders, 'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS' },
      });
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return Response.json({ error: 'Use GET or HEAD.' }, {
        status: 405,
        headers: { ...jsonHeaders, Allow: 'GET, HEAD, OPTIONS' },
      });
    }

    const weight = Number(url.searchParams.get('weight'));
    const reps = Number(url.searchParams.get('reps'));
    const unit = url.searchParams.get('unit') ?? 'kg';
    const formula = url.searchParams.get('formula') ?? FORMULAS[0];
    const estimate = FORMULAS.includes(formula) && estimate1RM(weight, reps, unit, formula);
    const payload = estimate
      ? { weight, reps, unit, formula, ...estimate }
      : { error: 'Use a positive weight up to 900 kg or 2,000 lb, 1–30 whole reps, and a supported formula.' };
    const status = estimate ? 200 : 400;
    if (request.method === 'HEAD') {
      return new Response(null, {
        status,
        headers: { ...jsonHeaders, 'Content-Type': 'application/json' },
      });
    }
    return Response.json(payload, { status, headers: jsonHeaders });
  },
};
