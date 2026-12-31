// Frame renderer. One line of script.txt = one scene of story.js, so cuts always follow the narration.
// window.renderFrame(f) draws frame f (a pure function of f). ?v=<video folder> picks the video.
import * as L from "./lib.js";

const W = 1080, H = 1920, FPS = 30, GROUND = 1250, FOCUS = 900;
const dir = new URLSearchParams(location.search).get("v");
const canvas = document.getElementById("c"), g = canvas.getContext("2d", { willReadFrequently: true });
canvas.width = W; canvas.height = H; L.bind(g);

const THEMES = { // sky top, sky bottom, hill, trees, ground light, ground dark, sun
  day: ["#3f8fd8", "#9fd6f7", "#74b3a0", "#3c8377", "#7fb573", "#4d7a4b", "#fff0b8"], teal: ["#6fb0a0", "#7dbcaa", "#72b2a1", "#3c8377", "#7fb573", "#4d7a4b", null],
  olive: ["#a9b294", "#b9c09f", "#adb796", "#3f8377", "#c9b25c", "#7d7c42", null], golden: ["#e8864a", "#f4b878", "#c98f55", "#6f7442", "#a3924f", "#655a35", "#ffe2a0"],
  dusk: ["#4a3a78", "#d88a8a", "#8a6474", "#4f5a5c", "#7d7a5a", "#3f4038", "#ffd0a0"], night: ["#0f1640", "#24356e", "#2b3d72", "#1c3d4c", "#2f5560", "#172f3c", "#e9eeff"],
  desert: ["#58b0dc", "#f6dfae", "#e2b56e", "#7c9455", "#e6bd78", "#b07f46", "#fff3c4"], snow: ["#8fb4d4", "#dfeef7", "#c9dce8", "#54808a", "#f1f7fb", "#a8c2d2", null], lab: ["#b9c8ce", "#c9d5d9", "#aab7bd", "#8d9aa1", "#98a3ab", "#646e78", null],
  purple: ["#4a3b66", "#54447a", "#3f3259", "#34294a", "#4c3d68", "#2c2340", null], wood: ["#c99a68", "#d9b183", "#b98554", "#8a5f3a", "#a06c40", "#5f3d26", null],
};
export const THEME_NAMES = Object.keys(THEMES);

const timing = await (await fetch(`../${dir}/work/timing.json`)).json();
const story = (await import(`../${dir}/story.js`)).default;
const meta = await fetch(`../${dir}/meta.json`).then((r) => (r.ok ? r.json() : {})).catch(() => ({})); // optional: series + episode for the badge
const LANG = meta.lang ?? "pt"; // "pt" (default) or "en": captions and badge. The voice must have been made in the same language:
if ((timing.lang ?? "pt") !== LANG) throw new Error(`meta.json says lang "${LANG}" but the voice was made in "${timing.lang ?? "pt"}": change a word in script.txt and push again`);
await document.fonts.load("700 40px Poppins", "ação"); await document.fonts.ready;
const { lines, frames: TOTAL } = timing;
if (story.scenes.length !== lines.length) throw new Error(`story.js has ${story.scenes.length} scenes but script.txt has ${lines.length} lines: they must match 1 to 1`);
const strip = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
const starts = lines.map((l, i) => (i ? Math.max(1, Math.round(l.words[0].t0 * FPS) - 3) : 0));
const ends = starts.map((_, i) => starts[i + 1] ?? TOTAL);

/** seconds (from the scene start) at which a word of this line is spoken. word: text (exact, any accents/case) or index */
const wordTime = (i, word) => {
  const ws = lines[i].words, w = typeof word === "number" ? ws.at(word) : ws.find((x) => strip(x.w) === strip(word));
  if (!w) throw new Error(`scene ${i + 1}: the word "${word}" is not in its script line: "${lines[i].text}"`);
  return w.t0 - starts[i] / FPS - 0.06; // reactions land just before the word
};
const helpers = (i, t) => {
  const at = (w) => (typeof w === "string" ? wordTime(i, w) : w), dur = (ends[i] - starts[i]) / FPS;
  return { t, dur, u: t / dur, at, after: (w) => t >= at(w), since: (w) => t - at(w), ramp: (w, d = 0.5) => L.smooth((t - at(w)) / d), pop: (w, d = 0.35) => (t < at(w) ? 0 : L.back((t - at(w)) / d)), once: (w, d = 0.8) => L.clamp((t - at(w)) / d), hop: (w, h = 60, d = 0.4) => { const u = (t - at(w)) / d; return u > 0 && u < 1 ? Math.sin(u * Math.PI) * h : 0; } };
};

// ---------- background ----------
// p = parallax (0 = infinitely far, 1 = the action). Every layer keeps its y = 0 on (or near) the ground line.
const inLayer = ([cx, z, cy], p, fn) => { const k = 1 + (z - 1) * p, gy = FOCUS - cy * z; g.save(); g.translate(W / 2 - cx * k * p, GROUND + (gy - GROUND) * p); g.scale(k, k); fn(); g.restore(); };
const background = (theme, place, cam, t, seed) => {
  const [s0, s1, hill, tree, gl, gd, sunC] = Array.isArray(theme) ? theme : THEMES[theme] ?? THEMES.day;
  const gr = g.createLinearGradient(0, 0, 0, 1250); gr.addColorStop(0, s0); gr.addColorStop(1, s1); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const night = theme === "night";
  if (place === "room") {
    inLayer(cam, 0.7, () => { for (let i = -8; i < 9; i++) L.rect(i * 190, -2200, 95, 2300, hill, 0, 0); L.rect(-2000, -46, 4000, 46, tree, 0, 0); });
  } else {
    if (night) for (let i = 0; i < 50; i++) L.ell(L.rnd(i) * W, L.rnd(i + 60) * 760, 2 + 2 * L.rnd(i + 9), 2 + 2 * L.rnd(i + 9), `rgba(255,255,255,${0.4 + 0.4 * Math.sin(t * 2 + i)})`, 0);
    if (sunC) inLayer(cam, 0.12, () => { const x = 230 + seed * 13 % 90, y = -880, rg = g.createRadialGradient(x, y, 40, x, y, 380); rg.addColorStop(0, sunC); rg.addColorStop(1, "rgba(255,240,180,0)"); g.globalAlpha = 0.55; g.fillStyle = rg; g.fillRect(x - 400, y - 400, 800, 800); g.globalAlpha = 1; L.ell(x, y, 66, 66, sunC, 0); });
    if (!night) inLayer(cam, 0.2, () => { for (let i = 0; i < 5; i++) { const x = ((i * 430 + seed * 70 + t * 9) % 2100) - 1050, y = -1060 + 190 * L.rnd(i + seed); for (const [a, b, r] of [[-62, 8, 60], [58, 8, 64], [0, -14, 78]]) L.ell(x + a, y + b, r, r * 0.46, "rgba(246,248,252,.94)", 2.5); } });
    inLayer(cam, 0.35, () => { // big rolling hill with thin contour lines
      const top = -640 + (seed % 3) * 60; L.curve([[-1900, 400], [-1900, top + 200], [-500, top - 90], [900, top + 160], [1900, top + 120], [1900, 400]], "rgba(42,26,51,.5)", 2.5, hill);
      for (let k = 1; k < 4; k++) L.curve([[-620 + k * 150, 0], [-480 + k * 150, top * 0.55 + k * 90], [300, top + k * 150], [1500, top + 60 + k * 130]], "rgba(42,26,51,.35)", 2);
    });
    if (place !== "sea") inLayer(cam, 0.6, () => { for (const x of [-1000, -880, -470, -330, 230, 320, 700, 960]) L.cypress(x + (seed * 41 % 90), 220 + 130 * L.rnd(x + seed), tree); });
  }
  inLayer(cam, 1, () => {
    if (place === "sea") { // open water: things float at y = 0
      L.rect(-3000, -6, 6000, 2600, night ? "#1d4468" : "#3f8fc6", 0, 0); L.line([[-3000, -6], [3000, -6]], L.INK, 4);
      for (let r = 0; r < 12; r++) for (let i = -12; i < 12; i++) L.arc(i * 130 + (r % 2) * 65 + Math.sin(t + r) * 14, 46 + r * 68, 18, 3.6, 5.8, "rgba(225,243,255,.75)", 4);
      return;
    }
    const q = g.createLinearGradient(0, 60, 0, 760); q.addColorStop(0, gl); q.addColorStop(1, gd); L.rect(-3000, 0, 6000, 2600, q, 0, 0); L.rect(-3000, 0, 6000, 62, place === "road" ? "#8a8580" : L.shade(gl, 1.08), 0, 0); L.line([[-3000, 0], [place === "shore" ? 60 : 3000, 0]], L.INK, 4);
    if (place === "room") for (let i = -12; i < 13; i++) L.line([[i * 130, 4], [i * 330, 1000]], "rgba(42,26,51,.16)", 4);
    else if (place === "shore") { // land on the left (x < 60), water on the right
      const w = night ? "#1d4468" : "#3f8fc6"; L.rect(60, 0, 4000, 2600, w, 0, 0); L.poly([[60, 0], [60, 2600], [34, 2600], [34, 0]], L.shade(gd, 0.8), 3); L.line([[60, 0], [4000, 0]], L.INK, 4);
      for (let r = 0; r < 12; r++) for (let i = 1; i < 14; i++) L.arc(i * 130 + (r % 2) * 65 + Math.sin(t + r) * 14, 76 + r * 68, 18, 3.6, 5.8, "rgba(225,243,255,.75)", 4);
    } else for (let i = 0; i < 46; i++) L.ell((L.rnd(i + seed) - 0.5) * 3200, 80 + L.rnd(i + 31) * 620, 18 + 15 * L.rnd(i + 3), 8, "rgba(255,255,235,.26)", 0);
  });
};

// ---------- captions (the word being spoken is yellow) ----------
// Spoken numbers show as digits on screen: "mil novecentos e quarenta e quatro" -> "1944", "vinte e cinco mil" -> "25.000".
// A lone small number stays a word ("dois pombos", "um navio"): only runs of 2+ number words, or a value >= 20, become digits.
const NUM = { zero: 0, um: 1, uma: 1, dois: 2, duas: 2, "três": 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12, treze: 13, catorze: 14, quatorze: 14, quinze: 15, dezesseis: 16, dezessete: 17, dezoito: 18, dezenove: 19,
  vinte: 20, trinta: 30, quarenta: 40, cinquenta: 50, sessenta: 60, setenta: 70, oitenta: 80, noventa: 90, cem: 100, cento: 100, duzentos: 200, duzentas: 200, trezentos: 300, trezentas: 300, quatrocentos: 400, quatrocentas: 400,
  quinhentos: 500, quinhentas: 500, seiscentos: 600, seiscentas: 600, setecentos: 700, setecentas: 700, oitocentos: 800, oitocentas: 800, novecentos: 900, novecentas: 900, mil: 1000, "milhão": 1e6, "milhões": 1e6 };
const bare = (w) => w.toLowerCase().replace(/[^\p{L}]/gu, "");
const digits = (ws) => {
  const out = []; let i = 0;
  while (i < ws.length) {
    let j = i, total = 0, cur = 0, n = 0, last = i;
    while (j < ws.length) {
      const b = bare(ws[j].w), v = NUM[b];
      if (v !== undefined) {
        if (v === 1000 || v === 1e6) { total += (cur || 1) * v; cur = 0; } else cur += v;
        n++; last = j; j++;
        if (/[.,;:!?…]$/.test(ws[last].w)) break; // punctuation ends the number
        if (bare(ws[j]?.w ?? "") === "e" && NUM[bare(ws[j + 1]?.w ?? "")] !== undefined) { j++; continue; }
        if (NUM[bare(ws[j]?.w ?? "")] === undefined) break;
      } else break;
    }
    const value = total + cur;
    if (n >= 2 || (n === 1 && value >= 20)) {
      const year = value >= 1000 && value < 2100 && value % 1000 !== 0; // years without a thousands dot
      const txt = year ? String(value) : value.toLocaleString("pt-BR"), tail = ws[last].w.match(/[.,;:!?…"”]+$/)?.[0] ?? "";
      out.push({ w: txt + tail, t0: ws[i].t0, t1: ws[last].t1 }); i = last + 1;
    } else { out.push(ws[i]); i++; }
  }
  return out;
};
// English: "nineteen thirty-six" -> "1936", "two hundred and fifty" -> "250", "thirty thousand" -> "30,000". Same rule for lone small numbers.
const NUM_EN = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19,
  twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, hundred: 100, thousand: 1000, million: 1e6 };
const smallEn = (p) => { // one written word below 100: "six" -> 6, "thirty-six" -> 36, otherwise undefined
  const v = p.split("-").map((x) => NUM_EN[x.replace(/[^a-z]/g, "")]);
  if (v.length === 1) return v[0] < 100 ? v[0] : undefined;
  return v.length === 2 && v[0] >= 20 && v[0] < 100 && v[1] > 0 && v[1] < 10 ? v[0] + v[1] : undefined;
};
const digitsEn = (ws) => {
  const out = []; let i = 0;
  const low = (k) => (ws[k]?.w ?? "").toLowerCase(), small = (k) => smallEn(low(k)), big = (k) => { const v = NUM_EN[bare(low(k))]; return v >= 100 ? v : undefined; };
  const stops = (k) => /[.,;:!?…]$/.test(ws[k].w);
  while (i < ws.length) {
    let value, last = i, year = false; const a = small(i);
    if (a !== undefined) {
      const b = stops(i) ? undefined : small(i + 1), oh = !stops(i) && /^(oh|o)$/.test(low(i + 1)) ? small(i + 2) : undefined;
      if (a >= 10 && a <= 20 && b >= 10) { value = a * 100 + b; last = i + 1; year = true; }
      else if (a >= 10 && a <= 20 && oh > 0 && oh < 10) { value = a * 100 + oh; last = i + 2; year = true; }
      else {
        let total = 0, cur = a, j = i + 1;
        while (j < ws.length && !stops(j - 1)) {
          const m = big(j), and = low(j) === "and" && NUM_EN[bare(low(j - 1))] >= 100 ? 1 : 0, v = small(j + and);
          if (m === 100 && cur > 0 && cur < 100) cur *= 100;
          else if (m >= 1000 && cur > 0) { total += cur * m; cur = 0; }
          else if (v !== undefined && NUM_EN[bare(low(j - 1))] >= 100) { cur += v; j += and; }
          else break;
          last = j; j++;
        }
        value = total + cur; year = value >= 1100 && value < 2100 && value % 1000 !== 0 && (value < 2000 ? last === i + 1 && value % 100 === 0 : true);
      }
    }
    if (value !== undefined && (last > i || value >= 20)) {
      const tail = ws[last].w.match(/[.,;:!?…"”]+$/)?.[0] ?? "";
      out.push({ w: (year ? String(value) : value.toLocaleString("en-US")) + tail, t0: ws[i].t0, t1: ws[last].t1 }); i = last + 1;
    } else { out.push(ws[i]); i++; }
  }
  return out;
};
const groups = [];
for (const l of lines) { let cur = []; const push = () => { if (cur.length) groups.push(cur); cur = []; };
  for (const w of (LANG === "en" ? digitsEn : digits)(l.words)) { if (cur.length && (cur.length >= 4 || [...cur, w].map((x) => x.w).join(" ").length > 20)) push(); cur.push(w); if (/[.,;:!?…]$/.test(w.w)) push(); } push(); }
const captions = (t) => {
  let i = -1; for (let k = 0; k < groups.length; k++) if (t >= groups[k][0].t0 - 0.05) i = k;
  if (i < 0) return; const ws = groups[i], end = ws.at(-1).t1; if (t > end + 0.35 && !(groups[i + 1] && groups[i + 1][0].t0 - end < 0.5)) return;
  let size = 74; const set = () => (g.font = `700 ${size}px Poppins`); set(); const sp = () => size * 0.24;
  const width = () => ws.reduce((a, w) => a + g.measureText(w.w).width, 0) + sp() * (ws.length - 1); while (width() > 960) { size -= 2; set(); }
  let active = 0; ws.forEach((w, k) => { if (t >= w.t0 - 0.04) active = k; });
  const p = L.clamp((t - ws[0].t0 + 0.05) / 0.1), y = 1496; g.save(); g.lineJoin = "round"; g.globalAlpha = 1; g.translate(W / 2, y); // always fully opaque: a faded caption is unreadable on busy backgrounds g.scale(0.94 + 0.06 * p, 0.94 + 0.06 * p); g.textAlign = "left"; g.textBaseline = "middle"; g.lineJoin = "round";
  for (const pass of [0, 1]) { let x = -width() / 2; ws.forEach((w, k) => { if (!pass) { g.lineWidth = 22; g.strokeStyle = "#2b1636"; g.strokeText(w.w, x, 0); } else { g.fillStyle = k === active ? "#ffd84a" : "#fff"; g.fillText(w.w, x, 0); } x += g.measureText(w.w).width + sp(); }); }
  g.restore();
};

// ---------- hook title (scene 1) and series badge (the rest) ----------
// story.hook: 1-4 words shown big at the top from the very first frame, so a viewer scrolling with the sound off gets the twist at once.
// meta.series + meta.episode: a small pill "SÉRIE · EP. 3" from scene 2; on the last scene it says the next episode is coming.
// Series names stay in Portuguese in meta.json and topics.md (the episode count depends on them); English videos show the translation.
const SERIES_EN = { "Animais na guerra": "Animals at war", "Olimpíadas absurdas": "Absurd Olympics", "Guerras ridículas": "Ridiculous wars", "Erros que deram certo": "Mistakes that worked", "Leis e ideias absurdas": "Absurd laws and ideas" };
const pill = (str, y, size, fill, ink) => {
  g.font = `700 ${size}px Poppins`; let w = g.measureText(str).width; if (w > 900) { size *= 900 / w; g.font = `700 ${size}px Poppins`; w = 900; }
  g.beginPath(); g.roundRect(W / 2 - w / 2 - size * 0.6, y - size * 0.78, w + size * 1.2, size * 1.56, size * 0.78); g.fillStyle = fill; g.fill();
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = ink; g.fillText(str, W / 2, y + size * 0.04);
};
const overlays = (i, t) => {
  g.save(); g.lineJoin = "round";
  if (i === 0 && story.hook) { // fully visible on frame 0, a gentle pulse after
    let size = 100; const str = String(story.hook).toUpperCase(); g.font = `700 ${size}px Poppins`; const w = g.measureText(str).width; if (w > 940) size *= 940 / w;
    const k = 1 + 0.03 * Math.sin(t * 5); g.translate(W / 2, 300); g.scale(k, k); g.rotate(-0.03); g.font = `700 ${size}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle";
    g.lineWidth = size * 0.3; g.strokeStyle = "#2b1636"; g.strokeText(str, 0, 0); g.fillStyle = "#ffd84a"; g.fillText(str, 0, 0);
  } else if (i > 0 && meta.series) {
    const ep = Number.isInteger(meta.episode) ? meta.episode : null, last = i === starts.length - 1;
    const name = (LANG === "en" ? SERIES_EN[meta.series] ?? meta.series : meta.series).toUpperCase();
    const str = last && ep ? (LANG === "en" ? `FOLLOW · ${name} EP. ${ep + 1} COMING SOON` : `SIGA · EP. ${ep + 1} DE ${name} EM BREVE`) : `${name}${ep ? ` · EP. ${ep}` : ""}`;
    g.globalAlpha = last ? L.clamp(t / 0.25) : 0.92; pill(str, 150, 40, last ? "#ffd84a" : "rgba(43,22,54,.82)", last ? "#2b1636" : "#fff");
  }
  g.restore();
};

const vig = g.createRadialGradient(W / 2, 850, 500, W / 2, 900, 1260); vig.addColorStop(0, "rgba(20,10,30,0)"); vig.addColorStop(1, "rgba(20,10,30,.42)");
window.renderFrame = (f) => {
  let i = 0; while (i < starts.length - 1 && f >= starts[i + 1]) i++;
  const sc = story.scenes[i], t = (f - starts[i]) / FPS, s = helpers(i, t); L.clock(f / FPS);
  let cam = typeof sc.cam === "function" ? sc.cam(s) : sc.cam ?? [[0, 1], [0, 1.08]];
  if (Array.isArray(cam[0])) { const a = cam[0], b = cam[1] ?? a, e = L.smooth(s.u * 1.05); cam = [0, 1, 2].map((k) => (k === 2 && a[2] === undefined && b[2] === undefined ? undefined : L.lerp(a[k] ?? -350 / a[1], b[k] ?? -350 / b[1], e))); }
  let [cx, z, cy] = cam; z *= 1 + 0.05 * (1 - L.clamp(t / 0.22)) ** 2; cy ??= -(GROUND - FOCUS) / z; // small punch on every cut; the ground stays put when zooming
  const k = (sc.shake ?? []).reduce((a, w) => { const u = s.since(w) / 0.35; return u >= 0 && u < 1 ? a + (1 - u) * 16 : a; }, 0);
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.save(); if (k) g.translate(Math.sin(f * 2.7) * k, Math.cos(f * 3.9) * k);
  background(sc.theme ?? "day", sc.place ?? "hills", [cx, z, cy], t, (sc.seed ?? i) + 1);
  g.save(); g.translate(W / 2 - cx * z, FOCUS - cy * z); g.scale(z, z); sc.draw(s, L); g.restore(); g.restore();
  g.fillStyle = vig; g.fillRect(0, 0, W, H);
  const fl = sc.flash !== undefined ? L.clamp(1 - s.since(sc.flash) / 0.25) * (s.since(sc.flash) >= 0) : 0; if (fl) { g.fillStyle = `rgba(255,255,255,${fl})`; g.fillRect(0, 0, W, H); }
  overlays(i, t); captions(f / FPS);
};
window.TOTAL = TOTAL; window.STARTS = starts;
window.CUES = story.scenes.flatMap((sc, i) => (sc.sfx ?? []).map(([name, w = 0]) => [Math.max(0, starts[i] + Math.round((typeof w === "string" ? wordTime(i, w) : w) * FPS)), name]));
window.MUSIC = { ...(story.music ?? {}), stop: starts.at(-1) };
window.ready = true;
