export const SYNODIC_MONTH_DAYS = 29.5305888531;
const KNOWN_NEW_MOON_UTC = Date.UTC(2000, 0, 6, 18, 14);
const DAY_MS = 86_400_000;

function toUtcDate(value) {
  if (value instanceof Date) return value;
  if (typeof value !== 'string' || !value.trim()) return null;
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(value);
  const parsed = Date.parse(dateOnly ? `${value}T12:00:00.000Z` : value);
  return Number.isFinite(parsed) ? new Date(parsed) : null;
}

export function calculateMoonPhase(value) {
  const date = toUtcDate(value);
  if (!date || Number.isNaN(date.getTime())) return null;
  const elapsedDays = (date.getTime() - KNOWN_NEW_MOON_UTC) / DAY_MS;
  const phase = ((elapsedDays / SYNODIC_MONTH_DAYS) % 1 + 1) % 1;
  const illumination = (1 - Math.cos(2 * Math.PI * phase)) / 2;
  const labels = [
    [0.03, 'ماه نو'], [0.22, 'هلال افزاینده'], [0.28, 'تربیع اول'],
    [0.47, 'کوژ افزاینده'], [0.53, 'ماه کامل'], [0.72, 'کوژ کاهنده'],
    [0.78, 'تربیع آخر'], [0.97, 'هلال کاهنده'], [1.01, 'ماه نو'],
  ];
  const phaseLabel = labels.find(([boundary]) => phase < boundary)?.[1] ?? 'ماه نو';
  return { phase, illumination: Math.round(illumination * 100), phaseLabel, waxing: phase < 0.5, date: date.toISOString() };
}
