// CreditCoach scoring model. Each factor is 0-100; score = 300 + 6 * weighted total.
export const WEIGHTS = { payments: 0.35, usage: 0.30, age: 0.15, mix: 0.10, applications: 0.10 };
export function calculateFactors(data) {
  const limit = Number(data.limit) || 0;
  const used = Math.max(0, Number(data.used) || 0);
  const utilization = limit > 0 ? (used / limit) * 100 : 0;
  return {
    payments: Math.min(100, Math.max(0, Number(data.payments) || 0)),
    usage: utilization <= 30 ? 100 : Math.max(0, Math.min(100, ((100 - utilization) / 70) * 100)),
    age: Math.min(100, Math.max(0, ((Number(data.age) || 0) / 7) * 100)),
    mix: data.types?.length >= 3 ? 100 : data.types?.length === 2 ? 70 : data.types?.length === 1 ? 40 : 0,
    applications: Math.max(0, 100 - ((Number(data.applications) || 0) * 20))
  };
}
export function calculateScore(data) {
  const factors = calculateFactors(data);
  const weighted = Object.entries(WEIGHTS).reduce((sum, [key, weight]) => sum + factors[key] * weight, 0);
  return { score: Math.round(300 + 6 * weighted), factors, weighted };
}
export function getActions(data) {
  const { factors } = calculateScore(data);
  const actions = [
    { key: 'payments', title: 'Pay every bill on time', detail: 'Set reminders or autopay for at least the minimum payment.', gain: Math.round((100 - factors.payments) * 6 * WEIGHTS.payments) },
    { key: 'usage', title: 'Lower card utilization', detail: 'Aim to keep balances at 30% or less of your total limit.', gain: Math.round((100 - factors.usage) * 6 * WEIGHTS.usage) },
    { key: 'age', title: 'Keep old accounts open', detail: 'Avoid closing your oldest accounts when they have no annual fee.', gain: Math.round((100 - factors.age) * 6 * WEIGHTS.age) },
    { key: 'mix', title: 'Build a healthy credit mix', detail: 'A variety of account types can help over time; only borrow what you need.', gain: Math.round((100 - factors.mix) * 6 * WEIGHTS.mix) },
    { key: 'applications', title: 'Pause new applications', detail: 'Space out applications to reduce hard inquiries.', gain: Math.round((100 - factors.applications) * 6 * WEIGHTS.applications) }
  ];
  return actions.sort((a, b) => b.gain - a.gain).slice(0, 3);
}
