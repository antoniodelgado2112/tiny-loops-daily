// Drawing kit: flat 2D cartoon pieces with ink outlines. World units are pixels at zoom 1.
// x grows to the right (0 = centre), y = 0 is the ground line and NEGATIVE y is up.
// Everything breathes/blinks by itself from the clock; pass `seed` to desynchronise two similar characters.
export const INK = "#2a1a33";
let g, T = 0;
export const bind = (ctx) => { g = ctx; };
export const clock = (t) => { T = t; };
export const ctx = () => g;

// ---------- maths ----------
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (x) => { const u = clamp(x); return u * u * u * (u * (6 * u - 15) + 10); };
export const back = (x, k = 1.7) => { const u = clamp(x) - 1; return 1 + (k + 1) * u ** 3 + k * u * u; };
export const rnd = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
export const wob = (speed = 1, seed = 0) => Math.sin(T * speed * Math.PI * 2 + seed * 1.7);
export const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = (v) => Math.round(clamp(v * k, 0, 255)).toString(16).padStart(2, "0"); return "#" + f(n >> 16) + f((n >> 8) & 255) + f(n & 255); };

// ---------- primitives (use these for custom props) ----------
const paint = (fill, lw, ink = INK) => { if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = ink; g.lineJoin = g.lineCap = "round"; g.stroke(); } };
export const poly = (pts, fill, lw = 4) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); paint(fill, lw); };
export const rect = (x, y, w, h, fill, r = 6, lw = 4) => { g.beginPath(); g.roundRect(x, y, w, h, r); paint(fill, lw); };
export const ell = (x, y, rx, ry, fill, lw = 4, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, Math.PI * 2); paint(fill, lw); };
export const line = (pts, color = INK, w = 4) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.lineWidth = w; g.strokeStyle = color; g.lineJoin = g.lineCap = "round"; g.stroke(); };
export const arc = (x, y, r, a0, a1, color = INK, w = 4) => { g.beginPath(); g.arc(x, y, r, a0, a1); g.lineWidth = w; g.strokeStyle = color; g.lineCap = "round"; g.stroke(); };
/** smooth closed blob / open curve through points */
export const curve = (pts, color = INK, w = 4, fill = null) => {
  g.beginPath(); g.moveTo(...pts[0]);
  for (let i = 1; i < pts.length - 1; i++) g.quadraticCurveTo(...pts[i], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
  g.lineTo(...pts[pts.length - 1]); if (fill) { g.closePath(); } paint(fill, w, color);
};
/** centred text; shrinks to maxW so it can never overflow its sign */
export const text = (str, x, y, size = 40, color = INK, maxW = Infinity) => {
  g.font = `700 ${size}px Poppins`; const w = g.measureText(str).width; if (w > maxW) g.font = `700 ${size * maxW / w}px Poppins`;
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = color; g.fillText(str, x, y);
};
/** draw fn in a local frame: group({x, y, s: scale, r: degrees, flip, a: alpha}, () => {...}) */
export const group = ({ x = 0, y = 0, s = 1, sx = 1, sy = 1, r = 0, flip = false, a = 1 }, fn) => {
  if (a <= 0 || s === 0) return;
  g.save(); g.translate(x, y); g.rotate(r * Math.PI / 180); g.scale(s * sx * (flip ? -1 : 1), s * sy); g.globalAlpha *= a; fn(); g.restore();
};
export const shadow = (x, y, w) => ell(x, y + 3, w, w * 0.13, "rgba(30,20,50,.2)", 0);

// ---------- faces ----------
const FACES = {
  smile: ["open", 0, "smile"], laugh: ["happy", -2, "laugh"], shock: ["wide", -7, "o"], angry: ["open", "v", "frown"], sad: ["open", "a", "frown"],
  neutral: ["open", 0, "flat"], sleep: ["shut", 0, "o"], smug: ["lid", 0, "smirk"], scared: ["wide", "a", "wave"], talk: ["open", -1, "talk"],
};
export const FACE_NAMES = Object.keys(FACES);
const face = (kind, look, seed, noMouth) => {
  let [eye, brow, mouth] = FACES[kind] ?? FACES.neutral;
  const bl = (T + rnd(seed) * 3) % (2.6 + rnd(seed + 5)); if (bl < 0.13 && eye !== "happy") eye = "shut";
  const cx = look * 11;
  for (const s of [-1, 1]) {
    const x = cx + s * 14, y = -142;
    if (eye === "happy") arc(x, y + 3, 7, Math.PI * 1.15, Math.PI * 1.85, INK, 3.2);
    else if (eye === "shut") line([[x - 7, y], [x + 7, y]], INK, 3.2);
    else {
      const r = eye === "wide" ? 11 : 9; ell(x, y, r, r, "#fff", 2.2); ell(x + look * 3, y + 1, eye === "wide" ? 3.4 : 4.6, eye === "wide" ? 3.4 : 4.6, INK, 0);
      if (eye === "lid") { g.save(); g.beginPath(); g.rect(x - 12, y - 12, 24, 11); g.clip(); ell(x, y, r, r, "#e2a98a", 2.2); g.restore(); line([[x - 9, y - 1], [x + 9, y - 1]], INK, 2.4); }
    }
    if (brow === "v") line([[x - s * 9, y - 12], [x + s * 8, y - 18]], INK, 3.4);
    else if (brow === "a") line([[x - s * 8, y - 18], [x + s * 8, y - 12]], INK, 3);
    else if (brow < 0) arc(x, y - 8 + brow, 8, Math.PI * 1.2, Math.PI * 1.8, INK, 2.6);
  }
  ell(cx + 27 * (look || 1), -126, 6, 4, "rgba(240,100,90,.35)", 0);
  if (noMouth) return;
  const my = -120, mx = cx + look * 2;
  if (mouth === "smile") arc(mx, my - 5, 9, 0.2, Math.PI - 0.2, INK, 3);
  else if (mouth === "smirk") arc(mx + 3, my - 5, 9, 0.2, 1.8, INK, 3);
  else if (mouth === "frown") arc(mx, my + 8, 9, Math.PI + 0.35, -0.35, INK, 3);
  else if (mouth === "flat") line([[mx - 7, my], [mx + 7, my]], INK, 3);
  else if (mouth === "o") ell(mx, my + 2, 6, 8, "#7a1f35", 2.4);
  else if (mouth === "wave") line([[mx - 10, my], [mx - 5, my - 3], [mx, my], [mx + 5, my - 3], [mx + 10, my]], INK, 3);
  else { const o = mouth === "talk" ? 3 + 7 * Math.abs(Math.sin(T * 13 + seed)) : 13; g.beginPath(); g.ellipse(mx, my - 4, 12, o, 0, 0, Math.PI); g.closePath(); paint("#7a1f35", 2.6); }
};

// ---------- hats (origin = head) ----------
const HATS = {
  kepi: (c) => { poly([[-34, -170], [34, -170], [28, -200], [-24, -200]], c); poly([[0, -172], [48, -168], [46, -160], [0, -164]], shade(c, 0.6), 3); },
  shako: (c) => { rect(-30, -222, 60, 56, c, 4); ell(8, -198, 6, 6, "#f2c53d", 2); rect(-36, -170, 78, 8, INK, 4, 2); },
  straw: (c) => { ell(0, -166, 66, 12, c); g.beginPath(); g.ellipse(0, -168, 33, 28, 0, Math.PI, 0); g.closePath(); paint(c, 4); line([[-32, -172], [32, -172]], "#c8402f", 7); },
  helmet: (c) => { g.beginPath(); g.ellipse(0, -158, 45, 36, 0, Math.PI, 0); g.closePath(); paint(c, 4); ell(0, -158, 50, 7, shade(c, 0.85), 3); },
  crown: (c) => poly([[-32, -168], [-36, -206], [-17, -188], [0, -212], [17, -188], [36, -206], [32, -168]], c),
  cap: (c) => { g.beginPath(); g.ellipse(0, -164, 37, 24, 0, Math.PI, 0); g.closePath(); paint(c, 4); rect(8, -168, 46, 8, shade(c, 0.75), 4, 3); },
  tophat: (c) => { rect(-27, -228, 54, 62, c, 3); line([[-26, -176], [26, -176]], "#b8323f", 8); rect(-44, -170, 88, 9, c, 4, 3); },
  turban: (c) => { ell(0, -174, 43, 25, c); arc(0, -160, 30, 3.8, 5.6, shade(c, 0.75), 3); ell(0, -178, 6, 8, "#f2c53d", 2); },
  chef: (c) => { for (const x of [-22, 22, 0]) ell(x, -204, 22, 20, c); rect(-28, -196, 56, 30, c, 4); },
  roman: (c) => { curve([[-30, -186], [-36, -226], [0, -236], [38, -226], [30, -186]], INK, 4, "#c8382f"); g.beginPath(); g.ellipse(0, -156, 44, 38, 0, Math.PI, 0); g.closePath(); paint(c, 4); },
  beret: (c) => { ell(-6, -176, 44, 15, c, 4, -0.15); ell(-4, -192, 4, 4, c, 2); },
  bow: (c) => { poly([[0, -184], [-26, -200], [-26, -170]], c, 3); poly([[0, -184], [26, -200], [26, -170]], c, 3); ell(0, -184, 6, 6, c, 3); },
};
export const HAT_NAMES = Object.keys(HATS);
// arm angles in degrees: 0 = straight down, 90 = straight out to that side, 180 = straight up
const ARMS = { down: 10, out: 80, point: 92, up: 165, hip: 38, hold: 62, cheer: 148 };

/**
 * Person. { x, y=0, h=300 px tall, face, look:-1..1, flip, skin, coat, trim, pants, hair, hat:[name,color], beard, moustache, long (long hair), dress,
 *   arms:[left,right] each a name (down/out/point/up/hip/hold/cheer/wave) or degrees, hold: () => draws at the right hand, walk:true|speed, jump:px, r:lean deg, seed, sit }
 */
export const person = (o = {}) => {
  const { x = 0, y = 0, h = 300, face: f = "smile", look = 0.6, flip, skin = "#f3c39a", coat = "#3f66ad", trim = "#e8c45a", pants = "#33304a", hair = "#5b3a26",
    hat, beard, moustache, long, arms = ["down", "down"], hold, walk, jump = 0, r = 0, seed = x * 0.013 + 1, sit, alpha = 1, dance } = o;
  const s = h / 200, ph = walk ? T * (walk === true ? 1.9 : walk) * Math.PI * 2 : 0;
  const d = dance ? Math.sin(T * 9 + seed * 5) : 0, hop = jump + (walk ? Math.abs(Math.sin(ph)) * 5 : 0) + (dance ? Math.abs(d) * 14 : 0);
  if (!sit) shadow(x, y, 44 * s * (1 - clamp(hop / 400) * 0.6));
  group({ x, y: y - hop * s, s, flip, r: r + d * 7 + wob(0.3, seed) * 0.7, a: alpha }, () => {
    if (!sit) for (const k of [-1, 1]) { const st = walk ? Math.sin(ph + (k > 0 ? Math.PI : 0)) : 0; line([[k * 13, -30], [k * 13 + st * 14, -7 - Math.max(0, -st) * 8]], INK, 18); line([[k * 13, -30], [k * 13 + st * 14, -9 - Math.max(0, -st) * 8]], pants, 12); ell(k * 13 + st * 14 + 4, -5 - Math.max(0, -st) * 8, 13, 7, "#2b2230", 3); }
    const br = 1 + 0.012 * wob(0.4, seed);
    const arm = (k, pose, front) => {
      let a = typeof pose === "number" ? pose : pose === "wave" ? 150 + 18 * Math.sin(T * 11) : ARMS[pose] ?? 10;
      if (walk && pose === "down") a += 22 * Math.sin(ph + (k > 0 ? 0 : Math.PI)); if (dance) a = 120 + 45 * Math.sin(T * 9 + k + seed);
      const q = a * Math.PI / 180, sx = k * 24, sy = -88, hx = sx + k * Math.sin(q) * 48, hy = sy + Math.cos(q) * 48;
      line([[sx, sy], [hx, hy]], INK, 21); line([[sx, sy], [hx, hy]], shade(coat, 0.92), 14); ell(hx, hy, 9, 9, skin, 3.4);
      if (front && hold) group({ x: hx, y: hy }, hold);
    };
    if (long) curve([[-40, -160], [-52, -110], [-40, -82], [0, -78], [40, -82], [52, -110], [40, -160]], INK, 4, hair);
    arm(-1, arms[0]);
    group({ sx: 1 / br, sy: br }, () => {
      poly([[-25, -102], [25, -102], [o.dress ? 46 : 34, -20], [o.dress ? -46 : -34, -20]], coat);
      poly([[o.dress ? -43 : -32.5, -34], [o.dress ? 43 : 32.5, -34], [o.dress ? 45 : 33.5, -25], [o.dress ? -45 : -33.5, -25]], trim, 2);
    });
    group({ r: wob(0.23, seed + 3) * 1.6, y: -2 * br }, () => {
      ell(0, -140, 40, 45, skin);
      if (hair) { g.save(); g.beginPath(); g.rect(-60, -200, 120, 38); g.clip(); ell(0, -140, 41, 47, hair); g.restore(); line([[-35, -162], [35, -162]], INK, 3); }
      if (beard) { g.beginPath(); g.ellipse(look * 4, -126, 35, 32, 0, 0.05, Math.PI - 0.05); g.closePath(); paint(beard, 3.5); }
      face(f, look, seed);
      if (moustache) for (const k of [-1, 1]) poly([[look * 13, -129], [look * 13 + k * 17, -123], [look * 13 + k * 2, -123]], moustache, 2);
      if (hat) HATS[hat[0]]?.(hat[1] ?? "#3a3550");
    });
    arm(1, arms[1], true);
  });
};
/** crowd of varied people: crowd(n, {x, w, h, ...person options}) */
export const crowd = (n, { x = 0, w = 800, h = 230, rows = 1, ...o } = {}) => {
  const C = ["#b8404f", "#3f66ad", "#d99a2b", "#4b8f5c", "#7a53a8", "#2f8c8c"], SK = ["#f3c39a", "#e0a577", "#b87848", "#8a5634"], H = ["#5b3a26", "#2d2430", "#b9772f", "#8f8a88"];
  for (let i = 0; i < n; i++) { const r = i % rows, k = Math.floor(i / rows), m = Math.max(1, Math.ceil(n / rows) - 1);
    person({ x: x - w / 2 + (k / m) * w + rnd(i) * 24 + r * 20, y: (r - rows + 1) * 34, h: h * (0.92 + 0.14 * rnd(i + 3)), coat: C[i % 6], skin: SK[Math.floor(rnd(i + 9) * 4)], hair: H[Math.floor(rnd(i + 5) * 4)], seed: i + 2, look: rnd(i + 1) > 0.5 ? 0.6 : -0.6, ...o }); }
};

// ---------- animals ----------
const beastEye = (x, y, r, f) => { if (f === "sleep") return line([[x - r, y], [x + r, y]], INK, 3); if (f === "laugh") return arc(x, y + 3, r, 3.5, 5.9, INK, 3.4); ell(x, y, f === "shock" ? r * 1.35 : r, f === "shock" ? r * 1.35 : r, "#fff", 2.4); ell(x + 2, y, r * 0.45, r * 0.45, INK, 0); if (f === "angry") line([[x - r, y - r * 1.5], [x + r, y - r * 0.8]], INK, 4); };
const KINDS = { // colour, leg length, body rx/ry, head radius, neck [dx, dy], ears, snout
  pig: ["#f2a0b3", 34, 88, 56, 40, [84, -8], "point", "disc"], dog: ["#b87a45", 48, 74, 38, 34, [78, -42], "flop", "long"], cat: ["#8a8296", 40, 62, 34, 33, [66, -34], "point", "dot"],
  cow: ["#f4efe6", 58, 98, 58, 40, [106, -38], "horn", "wide"], horse: ["#9a6238", 92, 90, 46, 34, [112, -92], "point", "long"], sheep: ["#f6f1e6", 40, 82, 56, 30, [84, -24], "flop", "dot"],
  goat: ["#d9cfc0", 56, 74, 42, 30, [80, -54], "horn", "long"], elephant: ["#9aa1b5", 84, 134, 92, 64, [134, -48], "big", "trunk"], lion: ["#e2a848", 58, 92, 46, 42, [92, -46], "mane", "wide"], rat: ["#8d8492", 20, 54, 30, 26, [56, -4], "round", "long"],
  bear: ["#7f5130", 52, 100, 62, 46, [98, -30], "round", "wide"], rabbit: ["#e9ddd0", 22, 48, 38, 28, [42, -34], "tall", "dot"], fox: ["#dd7a36", 42, 70, 34, 32, [74, -36], "point", "long"], camel: ["#d0a164", 98, 92, 48, 30, [122, -92], "round", "long"],
};
export const ANIMAL_NAMES = Object.keys(KINDS);
/** four-legged animal facing right: { kind, x, y, s: scale, flip, face, walk, color, jump, r, hat } */
export const animal = (o = {}) => {
  const { kind = "pig", x = 0, y = 0, s = 1, flip, face: f = "smile", walk, jump = 0, r = 0, seed = 1, hat } = o;
  const K = KINDS[kind] ?? KINDS.dog, c = o.color ?? K[0], [, L, rx, ry, hr, [nx, ny], ears, snout] = K, ph = walk ? T * (walk === true ? 2.2 : walk) * 6.28 : 0, by = -L - ry * 0.75, dk = shade(c, 0.84);
  shadow(x, y, rx * s);
  group({ x, y: y - jump - (walk ? Math.abs(Math.sin(ph)) * 4 : 0), s, flip, r }, () => {
    const leg = (lx, p, col) => { const st = walk ? Math.sin(ph + p) * 0.3 * L : 0; line([[lx, by + ry * 0.4], [lx + st, -8]], INK, 25); line([[lx, by + ry * 0.4], [lx + st, -9]], col, 17); };
    leg(-rx * 0.45, 0, dk); leg(rx * 0.7, 3.14, dk);
    const tw = wob(1.1, seed) * 10;
    if (kind === "pig") curve([[-rx, by], [-rx - 14, by - 18], [-rx - 24, by - 2], [-rx - 14, by + 6], [-rx - 32, by - 14]], INK, 4); else { line([[-rx + 8, by - 8], [-rx - 28, by - 26 + tw]], INK, 16); line([[-rx + 8, by - 8], [-rx - 28, by - 26 + tw]], c, 9); }
    if (Math.abs(ny) > 50) { line([[rx * 0.6, by], [nx - 4, by + ny]], INK, 46); line([[rx * 0.6, by], [nx - 4, by + ny]], c, 38); }
    if (kind === "camel") ell(0, by - ry * 0.8, 34, 30, c);
    if (kind === "sheep") for (let i = 0; i < 10; i++) ell(Math.cos(i * 0.63) * rx * 0.82, by + Math.sin(i * 0.63) * ry * 0.75, 25, 25, c);
    ell(0, by, rx, ry * (1 + 0.015 * wob(0.5, seed)), c, kind === "sheep" ? 0 : 4);
    if (kind === "cow") { ell(-20, by - 14, 27, 19, "#4a3a44", 0); ell(42, by + 14, 19, 14, "#4a3a44", 0); }
    leg(-rx * 0.68, 3.14, c); leg(rx * 0.48, 0, c);
    group({ x: nx, y: by + ny + wob(0.4, seed) * 2 }, () => {
      if (ears === "mane") for (let i = 0; i < 12; i++) ell(Math.cos(i * 0.524) * hr, Math.sin(i * 0.524) * hr, 20, 20, "#a85f26", 3);
      if (ears === "big") ell(-hr * 0.75, 4, hr * 0.72, hr * 1.0, dk);
      const E = { point: () => { for (const k of [-0.62, 0.14]) poly([[hr * k - 11, -hr * 0.7], [hr * k + 13, -hr * 0.82], [hr * k - 2, -hr * 1.5]], c); }, round: () => { for (const k of [-0.6, 0.35]) ell(hr * k, -hr * 0.85, hr * 0.32, hr * 0.32, c); }, tall: () => { for (const k of [-0.4, 0.15]) ell(hr * k, -hr * 1.65, 9, 30, c); }, horn: () => { for (const k of [-0.5, 0.3]) curve([[hr * k, -hr * 0.8], [hr * k - 2, -hr * 1.4], [hr * k + 12, -hr * 1.7]], "#efe3c4", 9); } };
      E[ears]?.(); ell(0, 0, hr, hr * 0.96, kind === "sheep" ? "#5a4a52" : c);
      if (ears === "flop") ell(-hr * 0.6, 0, hr * 0.28, hr * 0.62, dk, 4, 0.2);
      beastEye(hr * 0.22, -hr * 0.22, hr * 0.26, f);
      if (snout === "disc") { ell(hr * 0.86, hr * 0.14, hr * 0.32, hr * 0.38, shade(c, 0.93)); for (const k of [-5, 5]) ell(hr * 0.88 + k, hr * 0.14, 2.6, 4.5, INK, 0); }
      else if (snout === "long") { ell(hr * 0.95, hr * 0.28, hr * 0.56, hr * 0.36, shade(c, 1.1)); ell(hr * 1.4, hr * 0.14, 6, 5, INK, 0); }
      else if (snout === "wide") { ell(hr * 0.72, hr * 0.34, hr * 0.46, hr * 0.38, "#eac8ae"); ell(hr * 0.96, hr * 0.14, 8, 6, INK, 0); }
      else if (snout === "trunk") { const tr = [[hr * 0.8, 8], [hr * 1.35, 34], [hr * 1.35, 88], [hr * 1.7 + tw, 112]]; curve(tr, INK, 36); curve(tr, c, 28); }
      else ell(hr * 0.9, hr * 0.1, 5, 4, INK, 0);
      arc(hr * 0.62, hr * 0.48, 8, 0.2, 2.2, INK, 3);
      if (hat) group({ y: 152 - hr * 0.72, s: hr / 46 }, () => group({ y: 0 }, () => HATS[hat[0]]?.(hat[1])));
    });
  });
};
/** bird facing right: { x, y, s, color, neck: 0..120, legs: 10..90, beak, fly, walk, face }  (emu: neck 95 legs 85; pigeon: neck 12 legs 14) */
export const bird = ({ x = 0, y = 0, s = 1, color = "#8f97ab", neck = 14, legs = 16, beak = "#f0a63a", fly, walk, flip, face: f = "smile", seed = 1 } = {}) => {
  const ph = walk ? T * (walk === true ? 2.6 : walk) * 6.28 : 0; if (!fly) shadow(x, y, 42 * s);
  group({ x, y: y - (walk ? Math.abs(Math.sin(ph)) * 8 : 0), s, flip }, () => {
    if (!fly) for (const k of [0, Math.PI]) { const st = walk ? Math.sin(ph + k) * legs * 0.45 : k ? 9 : -9; line([[0, -legs - 14], [st, -2], [st + 13, -2]], "#b87a35", 6); }
    const by = -legs - 34; poly([[-34, by - 10], [-76, by - 16], [-70, by + 10], [-32, by + 12]], shade(color, 0.8)); ell(0, by, 48, 36, color);
    const hx = 34 + neck * 0.18, hy = by - 24 - neck; line([[28, by - 10], [hx, hy]], INK, 25); line([[28, by - 10], [hx, hy]], color, 17);
    poly([[hx + 16, hy - 7], [hx + 46, hy + 2], [hx + 16, hy + 9]], beak); ell(hx, hy, 22, 21, color); beastEye(hx + 6, hy - 4, 7, f);
    const w = fly ? Math.sin(T * 17 + seed) : 0; if (fly) poly([[-18, by - 8], [22, by - 8], [-12, by - 18 - 64 * w]], shade(color, 0.86)); else ell(-8, by, 30, 18, shade(color, 0.86), 3.4, 0.2);
  });
};

// ---------- scenery props (x = centre, y = ground) ----------
export const sign = (lines, { x = 0, y = 0, w = 250, h = 60 + 62 * lines.length, post = 130, color = "#c99a5b", r = -1.5 } = {}) => group({ x, y, r }, () => { rect(-7, -post - 10, 14, post + 10, "#7a4f30", 2); rect(-w / 2, -post - h, w, h, color, 14); lines.forEach((l, i) => text(l, 0, -post - h + (h / lines.length) * (i + 0.5), 56, "#3d2618", w - 34)); });
export const house = ({ x = 0, y = 0, w = 250, h = 300, wall = "#f1e0bd", roof = "#c04a35", beams = true } = {}) => group({ x, y }, () => {
  rect(-w / 2, -h, w, h, wall, 2); poly([[-w / 2 - 22, -h], [w / 2 + 22, -h], [0, -h - w * 0.52]], roof);
  if (beams) { line([[-w / 2, -h * 0.5], [w / 2, -h * 0.5]], "#6b4528", 8); line([[-w / 2, -h * 0.5], [-w * 0.15, -h]], "#6b4528", 8); }
  rect(-w * 0.36, -h * 0.4, w * 0.26, h * 0.4, "#6b4528", 12); for (const k of [0.04, 0.27]) rect(w * k, -h * 0.82, w * 0.17, h * 0.17, "#4a6d94", 3); rect(w * 0.1, -h * 0.32, w * 0.22, h * 0.17, "#4a6d94", 3);
});
export const cypress = (x, h = 260, color = "#3c8377", y = 0) => ell(x, y - h / 2, h * 0.15, h / 2, color, 0);
export const bush = (x, s = 1, color = "#4f9a48", y = 0) => group({ x, y, s }, () => { for (const [a, b, r] of [[-34, -22, 28], [34, -22, 28], [0, -34, 36]]) ell(a, b, r, r * 0.9, color); });
/** waving flag. stripes = colours (dir "h" or "v"); or pass emblem: (w, h) => {...} drawn on top */
export const flag = ({ x = 0, y = 0, pole = 380, w = 190, h = 118, stripes = ["#fff", "#c8302c"], dir = "h", emblem } = {}) => group({ x, y }, () => {
  rect(-5, -pole, 10, pole, "#d8d3cc", 2, 3); const n = 12, dy = (i) => Math.sin(T * 4 - i * 0.6) * 7 * (i / n);
  group({ x: 5, y: -pole }, () => {
    stripes.forEach((c, k) => { if (dir === "h") { const p = []; for (let i = 0; i <= n; i++) p.push([i * w / n, dy(i) + h * k / stripes.length]); for (let i = n; i >= 0; i--) p.push([i * w / n, dy(i) + h * (k + 1) / stripes.length]); poly(p, c, 0); } else { const a = k * n / stripes.length, b = (k + 1) * n / stripes.length; poly([[a * w / n, dy(a)], [b * w / n, dy(b)], [b * w / n, dy(b) + h], [a * w / n, dy(a) + h]], c, 0); } });
    if (emblem) group({ y: dy(6) }, () => emblem(w, h));
    const p = []; for (let i = 0; i <= n; i++) p.push([i * w / n, dy(i)]); for (let i = n; i >= 0; i--) p.push([i * w / n, dy(i) + h]); poly(p, null, 4);
  });
});
export const table = ({ x = 0, y = 0, w = 320, h = 130, color = "#a8713f" } = {}) => group({ x, y }, () => { for (const k of [-1, 1]) rect(k * (w / 2 - 30) - 9, -h, 18, h, shade(color, 0.8), 2); rect(-w / 2, -h - 12, w, 24, color, 5); });
export const crate = ({ x = 0, y = 0, s = 1, label = "", r = 0 } = {}) => group({ x, y, s, r }, () => { rect(-60, -90, 120, 90, "#b98a52", 4); line([[-58, -88], [58, -2]], "#8a6236", 5); line([[58, -88], [-58, -2]], "#8a6236", 5); if (label) { rect(-46, -66, 92, 42, "#f1e3c2", 4, 3); text(label, 0, -44, 30, INK, 82); } });
export const barrel = ({ x = 0, y = 0, s = 1, color = "#9a6238" } = {}) => group({ x, y, s }, () => { curve([[-34, -104], [-50, -52], [-34, 0], [34, 0], [50, -52], [34, -104]], INK, 4, color); for (const k of [-80, -26]) line([[-39, k], [39, k]], "#4d4656", 8); });
export const tent = ({ x = 0, y = 0, s = 1, color = "#e2d3b0" } = {}) => group({ x, y, s }, () => { poly([[-130, 0], [0, -170], [130, 0]], color); poly([[-34, 0], [0, -140], [34, 0]], shade(color, 0.6)); });
export const cannon = ({ x = 0, y = 0, s = 1, flip, r = -6 } = {}) => group({ x, y, s, flip }, () => { line([[-30, -40], [-120, -6]], INK, 24); line([[-30, -40], [-120, -6]], "#8a5a34", 16); group({ y: -62, r }, () => rect(-70, -26, 210, 48, "#454350", 20)); ell(0, -44, 44, 44, "#a8713f"); ell(0, -44, 9, 9, INK, 0); for (let i = 0; i < 4; i++) line([[Math.cos(i * 0.785) * 40, -44 + Math.sin(i * 0.785) * 40], [-Math.cos(i * 0.785) * 40, -44 - Math.sin(i * 0.785) * 40]], "#5f3d22", 5); });
export const ship = ({ x = 0, y = 0, s = 1, flip, color = "#6b4226", sail = "#fbf1d8" } = {}) => group({ x, y: y + wob(0.3) * 7, s, flip, r: wob(0.22) * 1.6 }, () => { for (const m of [-110, 0, 110]) { line([[m, -60], [m, -380]], "#4a2f1d", 10); for (let k = 0; k < 3; k++) curve([[m - 52, -150 - k * 80], [m, -164 - k * 80], [m + 52, -150 - k * 80], [m + 62, -112 - k * 80], [m + 52, -84 - k * 80], [m, -94 - k * 80], [m - 52, -84 - k * 80], [m - 42, -116 - k * 80]], INK, 4, sail); } poly([[-230, -84], [240, -84], [190, 12], [-180, 12]], color); line([[-210, -52], [218, -52]], "#f1dfb4", 12); for (let i = -4; i < 5; i++) rect(i * 44 - 8, -60, 16, 16, INK, 1, 0); });
/** 20th-century steel ship */
export const warship = ({ x = 0, y = 0, s = 1, flip, color = "#77818f" } = {}) => group({ x, y: y + wob(0.3) * 6, s, flip, r: wob(0.22) * 1.2 }, () => { line([[-30, -150], [-30, -290]], INK, 8); rect(-92, -132, 150, 84, shade(color, 1.12), 6); rect(-62, -184, 84, 56, shade(color, 1.2), 6); for (const k of [-46, -22, 2]) rect(k, -170, 14, 14, "#2f3a4c", 2, 2); rect(64, -138, 40, 84, shade(color, 0.8), 4); smoke(84, -150, (T * 0.35) % 1, 0.45, "90,90,100"); for (const k of [-1, 1]) { rect(k * 155 - 34, -82, 68, 32, shade(color, 1.1), 10); line([[k * 168, -72], [k * 232, -92]], INK, 13); } poly([[-262, -54], [282, -62], [206, 16], [-212, 16]], color); line([[-232, -8], [226, -8]], "#a8403a", 12); }, 1);
export const paper = ({ x = 0, y = 0, w = 300, h = 380, lines = [], r = 2, s = 1, color = "#fdf6e6" } = {}) => group({ x, y, r, s }, () => { rect(-w / 2, -h, w, h, color, 6); lines.forEach((l, i) => text(l, 0, -h + 56 + i * 56, i ? 34 : 44, INK, w - 40)); });
export const coin = ({ x = 0, y = 0, s = 1, label = "$", spin } = {}) => group({ x, y, s, sx: spin ? Math.cos(T * 6) || 0.01 : 1 }, () => { ell(0, 0, 40, 40, "#f2c53d"); ell(0, 0, 29, 29, null, 3); text(label, 0, 3, 42, "#8a5a14"); });
export const bulb = ({ x = 0, y = 0, s = 1 } = {}) => group({ x, y, s }, () => { for (let i = 0; i < 8; i++) { const a = i * 0.785 + T; line([[Math.cos(a) * 50, Math.sin(a) * 50 - 6], [Math.cos(a) * 68, Math.sin(a) * 68 - 6]], "#ffd84a", 7); } ell(0, -6, 32, 34, "#ffe27a"); rect(-14, 24, 28, 22, "#8f8a99", 4); });
export const bubble = (str, { x = 0, y = -400, w = 300, size = 48, s = 1, flip } = {}) => group({ x, y, s }, () => { rect(-w / 2, -56, w, 112, "#fff", 46); poly([[flip ? -30 : 10, 53], [flip ? 10 : 50, 53], [flip ? -50 : 64, 98]], "#fff", 4); rect(-w / 2 + 12, 34, w - 24, 18, "#fff", 8, 0); text(str, 0, 3, size, INK, w - 50); });
export const arrow = (x0, y0, x1, y1, color = "#d8392f", u = 1) => { const a = Math.atan2(y1 - y0, x1 - x0), x = lerp(x0, x1, u), y = lerp(y0, y1, u); if (u <= 0) return; line([[x0, y0], [x, y]], INK, 22); line([[x0, y0], [x, y]], color, 14); group({ x, y, r: a * 57.3 }, () => poly([[-6, -27], [40, 0], [-6, 27]], color)); };

// ---------- effects: pass u = 0..1 progress (nothing is drawn outside it) unless noted ----------
export const smoke = (x, y, u, s = 1, color = "235,222,205") => { if (u <= 0 || u >= 1) return; for (let i = 0; i < 14; i++) { const a = rnd(i) * 6.28, d = (30 + 170 * rnd(i + 7)) * smooth(u * 1.4) * s; ell(x + Math.cos(a) * d, y - Math.abs(Math.sin(a)) * d * 0.8 - u * 60, (28 + 52 * rnd(i + 3)) * s * (0.5 + u), (28 + 52 * rnd(i + 3)) * s * (0.5 + u), `rgba(${color},${0.75 * (1 - u)})`, 0); } };
export const burst = (x, y, u, s = 1, color = "#ffd84a") => { if (u <= 0 || u >= 1) return; const p = []; for (let i = 0; i < 24; i++) { const r = (i % 2 ? 70 : 150) * s * back(u * 2.2) * (1 - u ** 4); p.push([x + Math.cos(i * 0.2618) * r, y + Math.sin(i * 0.2618) * r]); } poly(p, color, 5); };
/** always on (no u): confetti / rain / snow over the view; notes / zzz / steam rise from a point */
export const confetti = (t, n = 60) => { const C = ["#e5483f", "#ffd84a", "#4fa3e3", "#66b558", "#fff"]; for (let i = 0; i < n; i++) { const y = -1200 + ((rnd(i) * 1200 + t * (260 + 200 * rnd(i + 2))) % 1300); group({ x: (rnd(i + 5) - 0.5) * 1100 + Math.sin(t * 2 + i) * 26, y, r: t * 200 + i * 40 }, () => rect(-9, -5, 18, 10, C[i % 5], 1, 0)); } };
export const rain = (n = 90, color = "rgba(190,215,255,.55)") => { for (let i = 0; i < n; i++) { const x = (rnd(i) - 0.5) * 1500, y = -1400 + ((rnd(i + 4) * 1400 + T * 1700) % 1400); line([[x, y], [x - 9, y + 46]], color, 4); } };
export const snow = (n = 80) => { for (let i = 0; i < n; i++) ell((rnd(i) - 0.5) * 1300 + Math.sin(T + i) * 30, -1300 + ((rnd(i + 4) * 1300 + T * (90 + 80 * rnd(i + 1))) % 1300), 4 + 5 * rnd(i + 2), 4 + 5 * rnd(i + 2), "#fff", 0); };
const rising = (n, fn) => { for (let i = 0; i < n; i++) { const u = (T * 0.45 + i / n) % 1; group({ a: Math.sin(u * Math.PI) }, () => fn(u, i)); } };
export const notes = (x, y, s = 1) => rising(3, (u, i) => group({ x: x + Math.sin(u * 6 + i) * 34 + i * 26, y: y - u * 190, s }, () => { ell(-10, 12, 12, 9, INK, 0); line([[0, 10], [0, -30], [20, -24]], INK, 6); }));
export const zzz = (x, y, s = 1) => rising(3, (u) => text("Z", x + u * 90, y - u * 150, (30 + 46 * u) * s, "#f3f3ff"));
export const steam = (x, y, s = 1, color = "#fff6e0") => rising(4, (u, i) => { const p = []; for (let k = 0; k < 8; k++) p.push([x + (i - 1.5) * 26 * s + Math.sin(k * 0.8 + T * 3 + i) * 13 * s, y - (u * 110 + k * 15) * s]); g.save(); g.globalAlpha *= 0.65; curve(p, color, 13 * s); g.restore(); });
export const fire = (x, y, s = 1) => group({ x, y, s }, () => { for (const [c, k] of [["#e8562c", 1], ["#ffb13a", 0.62], ["#fff0a0", 0.3]]) { const f = (i) => 1 + 0.14 * Math.sin(T * 13 + i * 2 + k * 5); curve([[-46 * k, 0], [-56 * k, -50 * k], [-22 * k, -84 * k * f(1)], [0, -150 * k * f(2)], [24 * k, -86 * k * f(3)], [56 * k, -46 * k], [46 * k, 0]], INK, k === 1 ? 4 : 0, c); } });
