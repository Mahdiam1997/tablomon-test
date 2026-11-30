function seededPoints(seed, count = 30) {
  let value = seed || 1;
  const random = () => { value = (value * 16807) % 2147483647; return (value - 1) / 2147483646; };
  return Array.from({ length: count }, () => ({ x: 18 + random() * 284, y: 18 + random() * 310, r: random() > 0.9 ? 1.8 : 0.9 + random() }));
}
function dateSeed(seed = '') { return [...seed].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) % 2147483647, 7); }
function moonPath(moon) {
  if (!moon || moon.illumination < 2) return '';
  const radius = 54; const amount = moon.illumination / 100;
  const rx = Math.max(0.25, Math.abs(radius * (1 - 2 * amount)));
  const outerSweep = moon.waxing ? 1 : 0;
  const innerSweep = moon.waxing ? (amount <= 0.5 ? 0 : 1) : (amount > 0.5 ? 0 : 1);
  return `<path d="M 160 88 A ${radius} ${radius} 0 0 ${outerSweep} 160 196 A ${rx} ${radius} 0 0 ${innerSweep} 160 88 Z" fill="url(#moon-light)"/>`;
}

export function buildPreviewSvg({ designType = 'moon', date = '', city = 'تهران', moon = null } = {}) {
  const points = seededPoints(dateSeed(`${date}${city}${designType}`));
  const stars = points.map(({ x, y, r }, index) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${index % 5 === 0 ? '#ffe2a8' : '#dbe7ff'}" opacity="${index % 4 === 0 ? '.95' : '.55'}"/>`).join('');
  const constellation = points.slice(1, 9).map((point, index) => `<line x1="${points[index].x.toFixed(1)}" y1="${points[index].y.toFixed(1)}" x2="${point.x.toFixed(1)}" y2="${point.y.toFixed(1)}" stroke="#9bbcff" stroke-width=".55" opacity=".45"/>`).join('');
  const phaseGraphic = `<circle cx="160" cy="142" r="55" fill="#14284b" stroke="#c7d8ff" stroke-opacity=".45" stroke-width="1.2"/><circle cx="160" cy="142" r="51" fill="#0a1630"/>${moonPath(moon)}<circle cx="160" cy="142" r="55" fill="none" stroke="#d6e1ff" stroke-opacity=".6" stroke-width="1"/>`;
  const mapLines = '<path d="M28 63 88 38 130 74 191 48 274 82M22 124 73 100 120 139 178 113 259 145M42 198 88 171 140 213 200 181 284 207M32 264 92 236 146 273 212 245 280 276" fill="none" stroke="#83b9d8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".63"/><circle cx="164" cy="156" r="8" fill="#f2d39d"/><circle cx="164" cy="156" r="18" fill="none" stroke="#f2d39d" opacity=".55"/>';
  const memoryGraphic = '<rect x="47" y="48" width="226" height="230" rx="6" fill="#e7caa8" opacity=".2"/><path d="M74 234c18-37 43-54 76-47 22-34 64-46 98-13" fill="none" stroke="#f1d5a9" stroke-width="3"/><circle cx="159" cy="128" r="37" fill="#f0d8b7" opacity=".52"/><path d="M92 277h136" stroke="#fff" opacity=".42"/>';
  const mainArt = designType === 'city' ? mapLines : designType === 'memory' ? memoryGraphic : designType === 'stars' ? constellation : phaseGraphic;
  const safeCity = String(city).replace(/[&<>"']/g, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 340" role="img" aria-label="پیش‌نمایش طرح"><defs><linearGradient id="night" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#10244a"/><stop offset="1" stop-color="#071127"/></linearGradient><linearGradient id="moon-light" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff5d7"/><stop offset="1" stop-color="#d8bd8f"/></linearGradient></defs><rect width="320" height="340" fill="url(#night)"/>${stars}${mainArt}<text x="160" y="315" text-anchor="middle" fill="#d3def6" font-size="8" font-family="sans-serif" letter-spacing="2">${safeCity} · TABLOMON</text></svg>`;
}
