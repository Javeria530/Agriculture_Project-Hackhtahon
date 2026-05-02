import { CROPS, ACTION_PLANS } from './soilData';

export function classifySoil(n, p, k, ph) {
  const s =
    (n >= 40 ? 2 : n >= 20 ? 1 : 0) +
    (p >= 30 ? 2 : p >= 15 ? 1 : 0) +
    (k >= 40 ? 2 : k >= 20 ? 1 : 0) +
    (ph >= 6 && ph <= 7.5 ? 2 : ph >= 5.5 && ph <= 8 ? 1 : 0);
  return s >= 7 ? 'good' : s >= 4 ? 'moderate' : 'poor';
}

export function getFertilizer(n, p, k, ph) {
  const r = [];
  if (n < 30) r.push({ name: 'Urea (Nitrogen)', detail: '46% N – 2 bags per acre daalen', color: '#22c55e' });
  if (p < 20) r.push({ name: 'DAP (Phosphorus)', detail: '18% N + 46% P – 1 bag per acre', color: '#a855f7' });
  if (k < 30) r.push({ name: 'SOP (Potassium)', detail: '50% K2O – 1 bag per acre daalen', color: '#f59e0b' });
  if (ph < 6) r.push({ name: 'Agricultural Lime', detail: 'Mitti ki tezaabiyat kam karta hai – 500kg/acre', color: '#0ea5e9' });
  if (ph > 7.5) r.push({ name: 'Elemental Sulfur', detail: 'pH ko kam karta hai – 100-200 kg/acre', color: '#ef4444' });
  if (r.length === 0) r.push({ name: 'NPK Balanced (20-20-20)', detail: 'Sab kuch theek hai – maintenance ke liye', color: '#088178' });
  return r;
}

export function analyzeAndBuild(n, p, k, ph) {
  const cls = classifySoil(n, p, k, ph);
  return {
    cls,
    n,
    p,
    k,
    ph,
    crops: CROPS[cls],
    fert: getFertilizer(n, p, k, ph),
    plan: ACTION_PLANS[cls],
  };
}
