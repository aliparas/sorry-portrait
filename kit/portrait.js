// A picture made only of handwriting-sized words. Used by love-letter-portrait and sorry-portrait.
// Made with code by @aliparas122
import { credit, line, button, photoButton, chime, whoosh, thump, ease, clamp, mix, fonts, dotsOf, filming } from './kit.js';
export async function portrait({ phrases, art, back, tint, pen = '#fff', hint, onPainted, heart = '#ff7a9c', finish }) {
  await fonts; credit(); const cv = document.getElementById('stage'), c = cv.getContext('2d'), mk = () => document.createElement('canvas');
  let W, H, D, X, Y, dpr, grey = mk(), colour = mk(), mask = mk(), shown = mk(), words = [], rows = 0, LINE, t0 = 0, painted = 0, full = -1, flyAt = -1, source = art, last = 0, bits = [], told = false, hand = { x: -999, y: -999, on: 0 };
  const now = () => performance.now() / 1000;
  function build() {
    dpr = Math.min(2.5, devicePixelRatio || 1); const w = innerWidth, h = innerHeight; cv.width = w * dpr; cv.height = h * dpr; const a = source.width / source.height; D = Math.min(h * .80, (w * .94) / a); H = Math.round(D); W = Math.round(D * a); X = (w - W) / 2; Y = Math.max(h * .045, (h * .90 - H) / 2);
    LINE = clamp(H / 78, 5.2, 10); rows = Math.ceil(H / LINE); for (const k of [grey, colour, mask, shown]) { k.width = W * dpr; k.height = H * dpr; }
    const m = mk(); m.width = W * dpr; m.height = H * dpr; const g = m.getContext('2d'); g.scale(dpr, dpr); g.font = `700 ${LINE * 1.12}px Georgia, "Noto Serif", serif`; g.textBaseline = 'middle'; g.fillStyle = '#fff'; words = [];
    for (let r = 0; r < rows; r++) { let x = -Math.random() * 30; while (x < W) { const t = phrases[Math.random() * phrases.length | 0], tw = g.measureText(t).width + LINE * .35; g.fillText(t, x, (r + .5) * LINE); g.fillText(t, x + .3, (r + .5) * LINE); words.push({ x, y: r * LINE, w: tw, r, s: Math.random() }); x += tw; } }
    const put = (k, f) => { const q = k.getContext('2d'); q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, k.width, k.height); q.drawImage(m, 0, 0); q.globalCompositeOperation = 'source-in'; q.filter = f; q.drawImage(source, 0, 0, k.width, k.height); q.filter = 'none'; if (k === colour && tint) { q.globalCompositeOperation = 'source-atop'; q.fillStyle = tint; q.fillRect(0, 0, k.width, k.height); }
      q.globalCompositeOperation = 'destination-over'; q.globalAlpha = .30; q.filter = f; q.drawImage(source, 0, 0, k.width, k.height); q.filter = 'none'; q.globalAlpha = 1; };   // a faint picture under the words
    put(grey, 'grayscale(1) contrast(1.15) brightness(1.18)'); put(colour, 'saturate(1.25) brightness(1.22)');
  }
  function brush(x, y, size) { const g = mask.getContext('2d'), px = (x - X) * dpr, py = (y - Y) * dpr, r = size * dpr, q = g.createRadialGradient(px, py, 0, px, py, r); q.addColorStop(0, 'rgba(255,255,255,.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(px - r, py - r, r * 2, r * 2); }
  function paint(x, y) { const n = now(); hand.x = x; hand.y = y; hand.on = n; if (flyAt >= 0 || n - t0 < 3) return; brush(x, y, Math.max(46, H * .13)); painted += 1; if (painted % 9 === 0) chime(2 + painted / 9 % 9 | 0, .3); if (painted > 90 && full < 0) flood(); }
  function flood() { if (full >= 0) return; full = now(); for (let i = 0; i < 9; i++) chime(i, .4, i * .08); if (!told) { told = true; setTimeout(() => onPainted?.(api), 1700); } }
  function fly() {                                                 // the words leave the picture and make a heart
    if (flyAt >= 0) return; flood(); flyAt = now(); line(''); whoosh(.4, 2.2, 260, 2200); for (let i = 0; i < 14; i++) chime(i, .35, i * .15); const step = Math.max(1, Math.ceil(words.length / 1500)), use = words.filter((_, i) => i % step === 0);
    const path = dotsOf((x, w, h) => { x.translate(w / 2, h * .47); x.beginPath(); for (let t = 0; t < 6.3; t += .04) { const px = 16 * Math.sin(t) ** 3 * 13, py = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 13; t ? x.lineTo(px, py) : x.moveTo(px, py); } x.fill(); }, use.length, 500, 500), sz = Math.min(innerWidth * .94, innerHeight * .60);
    bits = use.map((w, i) => ({ w, x: X + w.x + w.w / 2, y: Y + w.y + LINE / 2, tx: innerWidth / 2 + path[i][0] * sz, ty: innerHeight * .40 - path[i][1] * sz, a: Math.random() * .9 + (1 - w.y / H) * .7, spin: (Math.random() - .5) * 6, bend: (Math.random() - .5) * innerWidth * .8 })); if (finish) setTimeout(() => line(finish, { place: 'end', size: 42, at: '73%' }), 3600);
  }
  function again() { t0 = now(); painted = 0; full = flyAt = -1; told = false; mask.getContext('2d').clearRect(0, 0, mask.width, mask.height); line('', { place: 'end' }); if (!filming) line(hint, { place: 'hint', size: 27, at: '88%', hold: 8 }); }
  const use = img => { const k = mk(), s = Math.min(1, 900 / Math.max(img.width, img.height)); k.width = img.width * s; k.height = img.height * s; k.getContext('2d').drawImage(img, 0, 0, k.width, k.height); source = k; build(); again(); };
  const api = { again, paint, flood, fly, line, get box() { return { X, Y, W, H }; }, get flying() { return flyAt >= 0; } };
  addEventListener('resize', () => { const g = mk(); g.width = mask.width; g.height = mask.height; if (g.width) g.getContext('2d').drawImage(mask, 0, 0); build(); if (g.width) mask.getContext('2d').drawImage(g, 0, 0, mask.width, mask.height); }); cv.addEventListener('pointermove', e => paint(e.clientX, e.clientY)); cv.addEventListener('pointerdown', e => { for (let i = 0; i < 4; i++) paint(e.clientX, e.clientY); });
  function frame() {
    requestAnimationFrame(frame); const n = now(), dt = Math.min(.05, n - last), t = n - t0; last = n; c.setTransform(dpr, 0, 0, dpr, 0, 0); back(c, innerWidth, innerHeight, n);
    if (full >= 0 && full + 2.2 > n) { const g = mask.getContext('2d'); g.fillStyle = `rgba(255,255,255,${dt * 2.6})`; g.fillRect(0, 0, mask.width, mask.height); }
    if (flyAt < 0) {
      // the words write themselves, several rows at a time
      const total = 3.6, at = t / total * (rows + 14); const rowTo = r => clamp((at - r) / 14);
      const whole = Math.max(0, Math.floor(at - 14)), hD = LINE * dpr; if (whole > 0) { const h = Math.min(grey.height, Math.round(whole * hD)); if (h > 0) c.drawImage(grey, 0, 0, grey.width, h, X, Y, W, h / dpr); }
      for (let r = whole; r < Math.min(rows, at); r++) { const k = ease(rowTo(r)), y0 = Math.round(r * hD), h = Math.min(grey.height - y0, Math.ceil(hD)); if (k <= 0 || h <= 0) continue; c.drawImage(grey, 0, y0, Math.max(1, grey.width * k), h, X, Y + y0 / dpr, W * k, h / dpr); if (k < 1) { c.fillStyle = pen; c.globalAlpha = .9; c.beginPath(); c.arc(X + W * k, Y + (r + .5) * LINE, 1.7, 0, 7); c.fill(); c.globalAlpha = .16; c.beginPath(); c.arc(X + W * k, Y + (r + .5) * LINE, 7, 0, 7); c.fill(); c.globalAlpha = 1; } }
      const s = shown.getContext('2d'); s.globalCompositeOperation = 'copy'; s.drawImage(colour, 0, 0); s.globalCompositeOperation = 'destination-in'; s.drawImage(mask, 0, 0); s.globalCompositeOperation = 'source-over'; if (painted || full >= 0) c.drawImage(shown, X, Y, W, H);
      // words near your finger lift off the paper
      const lift = Math.max(0, 1 - (n - hand.on) / .7); if (lift > 0 && t > 3) for (const w of words) { const dx = X + w.x + w.w / 2 - hand.x, dy = Y + w.y - hand.y, d = dx * dx + dy * dy; if (d > 7000) continue; const q = Math.exp(-d / 2600) * lift, sx = Math.max(0, w.x), sw = Math.min(W, w.x + w.w) - sx; if (sw <= 1 || q < .05) continue; const z = 1 + q * .55; c.save(); c.translate(hand.x + dx * (1 + q * .35), hand.y + dy * (1 + q * .35) - q * 9 * (1 + Math.sin(n * 3 + w.s * 9) * .4)); c.scale(z, z); c.drawImage(colour, sx * dpr, w.y * dpr, sw * dpr, hD, -sw / 2, -LINE / 2, sw, LINE); c.restore(); }
    } else {
      const f = n - flyAt, beat = 1 + .022 * Math.pow(Math.max(0, Math.sin(n * 2.7)), 8) * ease((f - 4) / 1);
      for (const b of bits) { const k = ease((f - b.a) / 2.3), u = 1 - k, x = u * u * b.x + 2 * u * k * (innerWidth / 2 + b.bend) + k * k * b.tx, y = u * u * b.y + 2 * u * k * (Math.min(b.y, b.ty) - 130) + k * k * b.ty, sx = Math.max(0, b.w.x), sw = Math.min(W, b.w.x + b.w.w) - sx; if (sw <= 1) continue; c.save(); c.translate(innerWidth / 2 + (x - innerWidth / 2) * beat, innerHeight * .4 + (y - innerHeight * .4) * beat); c.rotate(b.spin * Math.sin(k * 3.1416) + b.spin * .05 * k); const z = 1 - k * .26; c.scale(z, z); c.drawImage(colour, sx * dpr, b.w.y * dpr, sw * dpr, LINE * dpr, -sw / 2, -LINE / 2, sw, LINE); if (k > .5) { c.globalCompositeOperation = 'source-atop'; } c.restore(); }
      if (f > 2) { c.globalCompositeOperation = 'overlay'; c.globalAlpha = ease((f - 2) / 2) * .75; c.fillStyle = heart; c.fillRect(0, 0, innerWidth, innerHeight); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; }
    }
  }
  build(); again(); button('Write it again', again); button('Let the words go', fly); photoButton('Your photo', use); requestAnimationFrame(frame); return api;
}
