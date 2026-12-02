// Umumiy yordamçi funksiyalar: slayderlar va oddiy çiziq/ustun grafik
const $ = id => document.getElementById(id);
const fmt = (x, d = 1) => { const p = Math.abs(+x).toFixed(d).split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' '); return (x < 0 ? '−' : '') + p.join(','); };
function bindSliders(ids, cb) { ids.forEach(id => { const el = $(id), out = $(id + 'v'); const f = () => { if (out) out.textContent = el.value.replace('.', ','); cb(); }; el.addEventListener('input', f); }); ids.forEach(id => { const out = $(id + 'v'); if (out) out.textContent = $(id).value.replace('.', ','); }); cb(); }
function plot(cv, o) { // o: {xs, series:[{ys,color,label,bar}], xlab, ylab, ymin, ymax, vlines:[{x,color,label}], hlines:[{y,color,label}]}
  const lab = o.xs; o = Object.assign({}, o, { xs: lab.map((x, i) => typeof x === 'number' ? x : i) });
  const g = cv.getContext('2d'), W = cv.width, H = cv.height, L = 64, R = 16, T = 16, B = 46;
  const all = o.series.flatMap(s => s.ys).concat((o.hlines || []).map(h => h.y));
  const ymin = o.ymin ?? Math.min(0, ...all), ymax = o.ymax ?? (Math.max(...all) * 1.1 || 1);
  const bars = o.series.some(s => s.bar), x0 = Math.min(...o.xs) - (bars ? 0.5 : 0), x1 = Math.max(...o.xs) + (bars ? 0.5 : 0);
  const X = x => L + (x - x0) / ((x1 - x0) || 1) * (W - L - R), Y = y => H - B - (y - ymin) / (ymax - ymin) * (H - T - B);
  g.clearRect(0, 0, W, H); g.font = '14px system-ui'; g.fillStyle = '#333'; g.strokeStyle = '#333'; g.lineWidth = 1;
  g.beginPath(); g.moveTo(L, T); g.lineTo(L, H - B); g.lineTo(W - R, H - B); g.stroke();
  for (let k = 0; k <= 5; k++) { const v = ymin + (ymax - ymin) * k / 5; g.fillText(fmt(v, Math.abs(ymax) < 10 ? 1 : 0), 4, Y(v) + 5); g.strokeStyle = '#eef'; g.beginPath(); g.moveTo(L, Y(v)); g.lineTo(W - R, Y(v)); g.stroke(); }
  const step = Math.ceil(o.xs.length / 10); o.xs.forEach((x, i) => { if (i % step === 0) g.fillText(lab[i], X(x) - 10, H - B + 18); });
  if (o.xlab) g.fillText(o.xlab, W / 2 - 40, H - 6);
  (o.hlines || []).forEach(h => { g.setLineDash([6, 4]); g.strokeStyle = h.color || '#999'; g.beginPath(); g.moveTo(L, Y(h.y)); g.lineTo(W - R, Y(h.y)); g.stroke(); g.setLineDash([]); g.fillStyle = h.color || '#666'; g.fillText(h.label || '', L + 6, Y(h.y) - 4); });
  (o.vlines || []).forEach(v => { g.setLineDash([6, 4]); g.strokeStyle = v.color || '#c55a11'; g.beginPath(); g.moveTo(X(v.x), T); g.lineTo(X(v.x), H - B); g.stroke(); g.setLineDash([]); g.fillStyle = v.color || '#c55a11'; g.fillText(v.label || '', X(v.x) + 4, T + 14); });
  o.series.forEach(s => { g.strokeStyle = g.fillStyle = s.color; g.lineWidth = 3;
    if (s.bar) { const bw = Math.max(6, (W - L - R) / o.xs.length * 0.6); o.xs.forEach((x, i) => g.fillRect(X(x) - bw / 2, Y(Math.max(0, s.ys[i])), bw, Math.abs(Y(0) - Y(s.ys[i])))); }
    else { g.beginPath(); o.xs.forEach((x, i) => i ? g.lineTo(X(x), Y(s.ys[i])) : g.moveTo(X(x), Y(s.ys[i]))); g.stroke(); } });
  g.lineWidth = 1;
}
