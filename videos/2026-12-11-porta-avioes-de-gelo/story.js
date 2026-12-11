import { smooth, person, crowd, sign, table, paper, bulb, bubble, burst, smoke, steam, snow, zzz, text, rect, ell, line, poly, arc, curve, group, lerp, wob, rnd, shade, INK } from "../../engine/lib.js";

const ICE = "#d9f1fb", ICE2 = "#a9d8ee", PYK = "#d8c7a4", STEEL = "#77818f";

// ---------- people ----------
const pyke = (o) => person({ h: 330, coat: "#7a6a52", trim: "#c99a5b", pants: "#4a4038", hair: "#6a4a30", beard: "#6a4a30", seed: 3, ...o });
const mountbatten = (o) => person({ h: 330, coat: "#1f2a48", trim: "#e8c45a", pants: "#1f2a48", hair: "#2d2430", hat: ["cap", "#f4f4f4"], seed: 5, ...o });
const churchill = (o) => person({ h: 300, coat: "#2f2f40", trim: "#c8302c", pants: "#2f2f40", hair: null, skin: "#f5c6a6", seed: 7, ...o });
const officer = (o) => person({ coat: "#5a6248", trim: "#e8c45a", pants: "#4a5038", hat: ["cap", "#5a6248"], moustache: "#5a3b26", ...o });
const cigar = () => { line([[0, 0], [30, -6]], "#7a4a28", 9); ell(32, -6, 4, 4, "#e8562c", 0); };

// ---------- props ----------
/** ice block: w x h, sitting on y, with cracks (0..1) */
const block = ({ x = 0, y = 0, w = 200, h = 150, c = ICE, cracks = 0, speck = false, s = 1 } = {}) => group({ x, y, s }, () => {
  rect(-w / 2, -h, w, h, c, 10, 5); poly([[-w / 2 + 6, -h + 6], [w / 2 - 6, -h + 6], [w / 2 - 30, -h + 30], [-w / 2 + 30, -h + 30]], "rgba(255,255,255,.55)", 0);
  if (speck) for (let i = 0; i < 26; i++) ell(-w / 2 + 16 + rnd(i) * (w - 32), -h + 40 + rnd(i + 9) * (h - 56), 5, 3, "#9a7448", 0, rnd(i + 3) * 3);
  else { line([[-w / 2 + 24, -h * 0.6], [-w / 2 + 60, -h * 0.75]], "#fff", 6); line([[w / 2 - 50, -h * 0.35], [w / 2 - 22, -h * 0.5]], "#fff", 6); }
  if (cracks > 0) { const p = [[0, -h], [-18, -h * 0.7], [14, -h * 0.5], [-10, -h * 0.25], [8, 0]]; line(p.slice(0, 1 + Math.ceil(cracks * 4)), INK, 5); if (cracks > 0.5) { line([[14, -h * 0.5], [w * 0.35, -h * 0.62]], INK, 4); line([[-18, -h * 0.7], [-w * 0.35, -h * 0.82]], INK, 4); } }
});
/** WWII propeller plane facing right */
const plane = ({ x = 0, y = 0, s = 1, flip, r = 0, color = "#6b7a5a" } = {}) => group({ x, y, s, flip, r }, () => {
  poly([[-90, -10], [-120, -46], [-100, -46], [-70, -10]], shade(color, 0.85)); ell(0, 0, 100, 20, color); ell(30, -14, 22, 12, "#bfe0f2", 3);
  rect(-30, -4, 70, 14, shade(color, 0.8), 6, 3); ell(-10, 2, 9, 9, "#e8e4d8", 2); ell(-10, 2, 4, 4, "#c8302c", 0);
  const p = Math.sin(wob(6) * 3) * 30; line([[102, -p], [102, p]], INK, 6);
});
/** the ice carrier: flat deck, ice island; `ice` 0 = grey steel look, 1 = ice */
const carrier = ({ x = 0, y = 0, s = 1, ice = 1, planes = 0, melt = 0 } = {}) => group({ x, y: y + wob(0.25) * 5, s, r: wob(0.2) * 0.8 }, () => {
  const hull = [[-470, -150], [470, -150], [430, 24], [-440, 24]];
  poly(hull, STEEL); group({ a: ice }, () => { poly(hull, ICE, 5); for (let i = 0; i < 7; i++) line([[-400 + i * 130, -130], [-430 + i * 130, 0]], ICE2, 8); });
  rect(-480, -168, 960, 22, ice > 0.5 ? "#eef9fd" : "#5f6878", 6);
  line([[-420, -157], [420, -157]], ice > 0.5 ? "#8cc4dc" : "#e9e4d8", 3);
  group({ x: 300, y: -168 }, () => { rect(-50, -150, 100, 150, ice > 0.5 ? ICE : "#8f99a6", 8); rect(-30, -126, 60, 30, "#3f5a7a", 4, 3); line([[0, -150], [0, -220]], INK, 5); });
  for (let i = 0; i < planes; i++) plane({ x: -330 + i * 190, y: -190, s: 0.62 });
});
/** surfaced U-boat facing right */
const sub = ({ x = 0, y = 0, s = 1 } = {}) => group({ x, y: y + wob(0.3) * 4, s }, () => {
  ell(0, 12, 260, 38, "#5f6670"); rect(-50, -84, 100, 80, "#6b737e", 10); line([[20, -84], [20, -150], [44, -150]], INK, 7); rect(140, -14, 40, 10, "#4a505a", 3, 2);
});
/** steam cargo ship facing left; tilt in degrees */
const freighter = ({ x = 0, y = 0, s = 1, r = 0, sink = 0 } = {}) => group({ x, y: y + sink * 160 + wob(0.3) * 5, s, r }, () => {
  rect(-150, -170, 90, 80, "#e9e4d8", 6); rect(-130, -240, 34, 74, "#c8302c", 4); for (const k of [-40, 60]) { rect(k, -150, 80, 60, "#b98a52", 4); line([[k + 40, -150], [k + 40, -230]], "#4a2f1d", 7); }
  poly([[-260, -94], [250, -94], [210, 16], [-200, 16]], "#4a5a6e"); line([[-240, -60], [236, -60]], "#e9e4d8", 10);
});
const pistol = () => { rect(0, -12, 64, 18, "#3a3a44", 4, 3); rect(4, -2, 16, 30, "#6b4a30", 5, 3); };
const motor = ({ x = 0, y = 0, s = 1, t = 0 } = {}) => group({ x, y, s }, () => {
  rect(-46, -60, 92, 60, "#c8302c", 8); ell(0, -30, 20, 20, "#e8e4d8", 3); const a = t * 14; line([[-Math.cos(a) * 16, -30 - Math.sin(a) * 16], [Math.cos(a) * 16, -30 + Math.sin(a) * 16]], INK, 5);
  line([[46, -20], [110, -20]], "#8f99a6", 12); rect(-40, -76, 28, 18, "#3a3a44", 3, 3);
});
const flake = (x, y, s = 1) => group({ x, y, s }, () => { for (let i = 0; i < 3; i++) { const a = i * 1.047; line([[-Math.cos(a) * 30, -Math.sin(a) * 30], [Math.cos(a) * 30, Math.sin(a) * 30]], "#ffffff", 8); } });
const sun = (x, y, s = 1) => group({ x, y, s }, () => { for (let i = 0; i < 10; i++) { const a = i * 0.628; line([[Math.cos(a) * 62, Math.sin(a) * 62], [Math.cos(a) * 86, Math.sin(a) * 86]], "#ffb13a", 9); } ell(0, 0, 50, 50, "#ffd84a"); });
const beam = (x, y, w = 260) => { rect(x - w / 2, y - 60, w, 14, "#8f99a6", 2, 3); rect(x - w / 2, y - 14, w, 14, "#8f99a6", 2, 3); rect(x - w / 2 + 6, y - 48, w - 12, 36, "#6f7884", 0, 3); };
const stamp = (str, x, y, u, color = "#c8302c", w = 440) => { if (u <= 0) return; group({ x, y, r: -10, s: lerp(2, 1, u) }, () => { rect(-w / 2, -48, w, 96, "rgba(255,255,255,.65)", 10, 0); rect(-w / 2, -48, w, 96, null, 10, 8); text(str, 0, 4, 52, color, w - 30); }); };
/** the Canadian prototype: wooden boathouse roof over an ice hull, `k` = remaining size 0..1 */
const model = ({ x = 0, y = 0, s = 1, k = 1, roof = true } = {}) => group({ x, y, s }, () => {
  const w = 360 * k, h = 130 * k;
  rect(-w / 2, -h * 0.75, w, h, ICE, 14, 5); line([[-w / 2 + 20, -h * 0.4], [w / 2 - 20, -h * 0.4]], ICE2, 6);
  if (roof && k > 0.45) { rect(-w / 2 + 10, -h * 0.75 - 110 * k, w - 20, 110 * k, "#b98a52", 4); poly([[-w / 2, -h * 0.75 - 110 * k], [w / 2, -h * 0.75 - 110 * k], [0, -h * 0.75 - 190 * k]], "#8a6236"); for (let i = 1; i < 5; i++) line([[-w / 2 + 10 + i * (w - 20) / 5, -h * 0.75 - 110 * k], [-w / 2 + 10 + i * (w - 20) / 5, -h * 0.75]], "#8a6236", 3); }
});
const pine = (x, s = 1) => group({ x, s }, () => { rect(-12, -60, 24, 60, "#6b4a30", 3); for (let i = 0; i < 3; i++) poly([[-80 + i * 14, -50 - i * 70], [80 - i * 14, -50 - i * 70], [0, -160 - i * 70]], "#2f6a5a"); });

export default {
  music: { bpm: 108, key: 47 },
  scenes: [
    // 1 hook: a steel-looking carrier turns into ice
    { theme: "day", place: "sea", cam: [[0, 1.08], [30, 1.14]], flash: "gelo", sfx: [["whoosh", 0.2], ["ting", "gelo"]], draw(s) {
      const ice = s.ramp("gelo", 0.4);
      carrier({ x: 0, s: 0.95, ice, planes: 3 });
      plane({ x: lerp(-700, -80, s.ramp(0, 2)), y: lerp(-760, -560, s.ramp(0, 2)), s: 0.9, r: 4 });
      if (s.after("gelo")) { burst(0, -260, s.once("gelo", 0.5), 0.9, "#ffffff"); for (let i = 0; i < 6; i++) flake(-380 + i * 150, -330 - 40 * Math.sin(s.t * 3 + i), 0.6 * s.pop("gelo")); }
    } },
    // 2 U-boats sink ships far from any plane
    { theme: "dusk", place: "sea", cam: [[0, 1.1], [-20, 1.15]], shake: ["afundavam"], sfx: [["splash", "submarinos"], ["crash", "afundavam"], ["whoosh", "aviões"]], draw(s) {
      const hit = s.after("afundavam"), sk = s.ramp("afundavam", 1.6);
      freighter({ x: 260, s: 0.85, r: hit ? -14 * sk : 0, sink: sk * 0.5 });
      sub({ x: lerp(-330, -220, s.ramp(0, 1.2)), s: 0.85 });
      if (s.after("submarinos") && !hit) { const u = s.ramp(s.at("submarinos") + 0.3, Math.max(0.3, s.at("afundavam") - s.at("submarinos") - 0.3)); line([[-60, 30], [lerp(-60, 140, u), 30]], "rgba(255,255,255,.8)", 8); }
      if (hit) { burst(180, -80, s.once("afundavam", 0.6), 0.8, "#ff8a3a"); smoke(180, -160, (s.since("afundavam") * 0.5) % 1, 0.8, "70,70,80"); }
      if (s.after("aviões")) { const u = s.ramp("aviões", 1.2); group({ x: lerp(-480, -280, u), y: -640 }, () => { plane({ s: 1, flip: u > 0.6, r: u > 0.6 ? -8 : 6 }); }); group({ x: -300, y: -880, s: s.pop(s.at("aviões") + 0.5) }, () => bubble("?", { x: 0, y: 0, w: 120, size: 70 })); }
    } },
    // 3 Pyke has the idea
    { theme: "wood", place: "room", cam: [[0, 1.3], [20, 1.4]], sfx: [["ting", "propôs"], ["brush", "pista"]], draw(s) {
      table({ x: 150, w: 380 });
      pyke({ x: -220, face: s.after("propôs") ? "laugh" : "smug", arms: ["down", s.after("propôs") ? "point" : "hip"] });
      if (s.after("inventor")) bulb({ x: -220, y: -470, s: s.pop("propôs") });
      group({ x: 150, y: -142, s: s.pop("pista") }, () => { paper({ w: 360, h: 230, color: "#3f6fa8", r: -3 }); group({ y: -100 }, () => { line([[-140, 10], [140, 10]], "#fff", 5); poly([[-140, 10], [140, 10], [110, 50], [-110, 50]], null, 3); }); text("GELO", 0, -190, 40, "#fff", 200); });
      if (s.after("flutuante")) for (let i = 0; i < 3; i++) arc(150, -220, 30 + i * 14, 0.2, 2.9, "#fff", 4);
    } },
    // 4 pure ice cracks at a tap
    { theme: "lab", place: "room", cam: [[0, 1.45], [0, 1.5]], shake: ["racha"], sfx: [["ting", "puro"], ["snap", "racha"]], draw(s) {
      table({ x: 120, w: 340 });
      block({ x: 120, y: -142, w: 230, h: 170, cracks: s.once("racha", 0.4) });
      const tap = s.hop("racha", 40, 0.3);
      person({ x: -200, coat: "#f3f0ea", trim: "#cfd6dd", hair: "#2d2430", face: s.after("racha") ? "shock" : "smile", arms: ["down", 76], hold: () => group({ r: -tap }, () => { line([[0, 0], [50, -6]], "#7a4a28", 8); rect(42, -22, 20, 34, "#8f99a6", 3, 3); }) });
      if (s.after("toa")) for (let i = 0; i < 5; i++) { const u = s.once("toa", 0.8); poly([[120 + (i - 2) * 40 * (1 + u), -330 - u * 60 + i * 8], [130 + (i - 2) * 40 * (1 + u), -320 - u * 60], [118 + (i - 2) * 40 * (1 + u), -312 - u * 60]], ICE, 3); }
    } },
    // 5 water + wood pulp, frozen
    { theme: "lab", place: "room", cam: [[0, 1.3], [10, 1.35]], sfx: [["splash", "água"], ["dust", "polpa"], ["ting", "congelaram"]], draw(s) {
      const fr = s.ramp("congelaram", 0.6);
      group({ x: 0 }, () => { rect(-150, -170, 300, 170, "#8f99a6", 12); rect(-136, -156, 272, 70, fr > 0.5 ? PYK : "#7fb7e0", 4, 0); if (fr > 0.5) for (let i = 0; i < 10; i++) ell(-120 + rnd(i) * 240, -140 + rnd(i + 4) * 40, 6, 3, "#9a7448", 0); });
      group({ x: -220, y: -260 + 0, r: s.after("água") ? -60 * s.ramp("água", 0.4) : 0 }, () => { rect(-50, -40, 100, 100, "#6f7884", 10); ell(0, -40, 50, 12, "#7fb7e0", 3); });
      if (s.after("água") && !s.after("polpa")) for (let i = 0; i < 4; i++) ell(-170 + i * 20, -240 + ((s.t * 300 + i * 30) % 90), 10, 14, "#7fb7e0", 2);
      group({ x: 250, y: 0 }, () => { curve([[-80, 0], [-90, -140], [-40, -200], [40, -200], [90, -140], [80, 0]], INK, 4, "#c99a5b"); text("POLPA", 0, -90, 40, "#3d2618", 150); });
      if (s.after("polpa")) for (let i = 0; i < 8; i++) { const u = (s.since("polpa") * 0.9 + i / 8) % 1; rect(lerp(200, 40, u) + (i % 3) * 14, -220 + u * 80 - Math.sin(u * 3) * 60, 18, 8, "#b98a52", 2, 2); }
      if (fr > 0) for (let i = 0; i < 4; i++) flake(-100 + i * 66, -230 - i % 2 * 30, 0.8 * fr);
    } },
    // 6 harder than ice, melts slowly
    { theme: "desert", place: "hills", cam: [[0, 1.3], [0, 1.35]], sfx: [["ting", "duro"], ["leaves", "devagar"]], draw(s) {
      const m = s.ramp(0.3, s.dur - 0.6);
      group({ x: -220 }, () => { ell(0, 4, 170 * (0.4 + m * 0.6), 18, "#9fd0ec", 3); block({ w: 210 * (1 - 0.7 * m), h: 180 * (1 - 0.8 * m), c: ICE }); text("GELO", 0, -260, 44, INK, 200); });
      group({ x: 220 }, () => { block({ w: 210, h: 180, c: PYK, speck: true }); text("PYKRETE", 0, -260, 44, INK, 260); });
      if (s.after("duro")) { const u = s.once("duro", 0.5); group({ x: 220 + 60, y: -180 - Math.sin(u * Math.PI) * 140, r: -40 + u * 120 }, () => { line([[0, 0], [70, 0]], "#7a4a28", 10); rect(-20, -24, 34, 48, "#8f99a6", 4, 3); }); burst(220, -180, u, 0.4, "#fff"); }
      if (s.after("devagar")) group({ x: lerp(160, 260, s.ramp("devagar", 2)), y: -180, s: s.pop("devagar") * 0.9 }, () => { ell(0, -2, 44, 12, "#c99a5b"); ell(-4, -30, 28, 28, "#d88a5a"); arc(-4, -30, 14, 0, 5, INK, 3); line([[36, -8], [50, -40]], INK, 3); line([[30, -8], [40, -42]], INK, 3); });
      sun(-330, -720, 0.9);
    } },
    // 7 named after Pyke
    { theme: "golden", place: "room", cam: [[0, 1.45], [0, 1.55]], sfx: [["sting", "pykrete"]], draw(s) {
      pyke({ x: -170, face: s.after("pykrete") ? "laugh" : "smug", arms: s.after("pykrete") ? ["cheer", "point"] : ["hip", "point"] });
      block({ x: 150, w: 240, h: 200, c: PYK, speck: true });
      group({ x: 150, y: -280, s: s.pop("pykrete") }, () => { rect(-150, -40, 300, 80, "#f2c53d", 10, 5); text("PYKRETE", 0, 3, 48, INK, 260); });
      if (s.after("nome")) group({ x: -170, y: -500, s: s.pop("nome") }, () => bubble("PYKE!", { x: 0, y: 0, w: 220 }));
      if (s.after("pykrete")) burst(150, -280, s.once("pykrete", 0.5), 0.6);
    } },
    // 8 Mountbatten brings a block to Churchill
    { theme: "wood", place: "room", cam: [[0, 1.12], [20, 1.16]], sfx: [["creak", 0.3], ["thunk", "pedaço"], ["ting", "Churchill"]], draw(s) {
      table({ x: 400, w: 200 });
      churchill({ x: 230, y: 0, face: s.after("Churchill") ? "shock" : "neutral", arms: ["down", "hold"], hold: cigar, flip: true });
      const x = lerp(-300, -110, s.ramp(0, 1.6)), walking = s.t < 1.6;
      mountbatten({ x, walk: walking ? 2 : false, face: "smug", arms: ["hold", "hold"] });
      group({ x: x + 50, y: -95, s: 0.42 }, () => block({ w: 200, h: 150, c: PYK, speck: true }));
      if (s.after("Churchill")) group({ x: 230, y: -520, s: s.pop("Churchill") }, () => bubble("?!", { x: 0, y: 0, w: 140, size: 64, flip: true }));
    } },
    // 9 Churchill loves it, orders a prototype
    { theme: "purple", place: "room", cam: [[0, 1.5], [0, 1.55]], shake: ["mandou"], sfx: [["laugh_hits", "adorou"], ["thunk", "mandou"]], draw(s) {
      churchill({ x: -180, face: s.after("adorou") ? "laugh" : "smile", arms: s.after("mandou") ? ["hold", 120] : ["hold", "down"], hold: cigar });
      table({ x: 180, w: 300 });
      paper({ x: 180, y: -142, w: 250, h: 170, lines: ["PROTÓTIPO"], r: -2 });
      stamp("APROVADO", 180, -175, s.ramp("mandou", 0.15), "#2f8a4a", 300);
    } },
    // 10 a 1000-ton model on a Canadian lake
    { theme: "snow", place: "shore", cam: [[120, 1.15], [180, 1.2]], sfx: [["splash", "lago"], ["thunk", "toneladas"]], draw(s) {
      for (const k of [-400, -260, -130]) pine(k, 1.1);
      sign(["CANADÁ"], { x: -60, w: 220, post: 110 });
      group({ y: -s.hop("toneladas", 0, 0.1) }, () => model({ x: 380, y: 30, s: s.pop("modelo") > 0 ? 1 : 0.0001 }));
      if (s.after("lago") && !s.after("modelo")) burst(380, -40, s.once("lago", 0.6), 0.5, "#bfe0f2");
      if (s.after("toneladas")) group({ x: 380, y: -460, s: s.pop("toneladas") }, () => { rect(-140, -50, 280, 100, "#3a3a44", 18, 5); text("1.000 t", 0, 4, 56, "#fff", 240); });
    } },
    // 11 a tiny motor keeps it frozen
    { theme: "golden", place: "shore", cam: [[200, 1.4], [230, 1.5]], sfx: [["creak", "motorzinho"], ["ting", "congelado"]], draw(s) {
      sun(-60, -760, 1);
      model({ x: 300, y: 30, s: 1.3 });
      group({ x: 120, y: -290, s: s.pop("motorzinho") * 1.0 }, () => { motor({ t: s.t }); smoke(-26, -80, (s.t * 0.8) % 1, 0.25, "90,90,100"); });
      if (s.after("congelado")) for (let i = 0; i < 4; i++) flake(220 + i * 70, -160 - Math.abs(Math.sin(s.t * 2 + i)) * 40, 0.7 * s.pop("congelado"));
      steam(420, -300, 0.8);
      person({ x: -60, coat: "#6b4a30", hat: ["cap", "#4a3b2a"], face: "scared", arms: [40, "point"], r: Math.sin(s.t * 3) * 3 });
    } },
    // 12 demonstration: a shot shatters plain ice
    { theme: "wood", place: "room", cam: [[0, 1.2], [30, 1.25]], shake: ["estilhaçou"], flash: "tiro", sfx: [["snap", "tiro"], ["crash", "estilhaçou"]], draw(s) {
      officer({ x: -330, face: "smug", arms: ["down", "point"], hold: pistol });
      table({ x: 250, w: 260 });
      if (!s.after("estilhaçou")) block({ x: 250, y: -142, w: 180, h: 150 });
      else for (let i = 0; i < 9; i++) { const u = s.once("estilhaçou", 0.9), a = -0.3 - rnd(i) * 2.6; poly([[-24 - rnd(i + 2) * 20, -20], [20, -30 - rnd(i + 5) * 20], [30 + rnd(i + 7) * 14, 14], [-10, 28]].map(([px, py]) => [250 + px + Math.cos(a) * 280 * u, -220 + py + Math.sin(a) * 220 * u + u * u * 180]), ICE, 3); }
      if (s.after("tiro") && !s.after("estilhaçou")) { const u = s.once("tiro", 0.2); line([[-240, -180], [lerp(-240, 170, u), -200]], "#ffd84a", 6); }
      burst(-245, -180, s.once("tiro", 0.3), 0.3, "#ffb13a");
      if (s.after("gelo")) group({ x: 250, y: -470, s: s.pop("gelo") }, () => bubble("GELO", { x: 0, y: 0, w: 200 }));
    } },
    // 13 pykrete: the bullet bounces back past the chiefs
    { theme: "wood", place: "room", cam: [[0, 1.28], [0, 1.32]], sfx: [["snap", "pykrete"], ["ting", "ricocheteou"], ["whoosh", "raspando"]], draw(s) {
      table({ x: 280, w: 200 });
      block({ x: 280, y: -142, w: 170, h: 140, c: PYK, speck: true });
      const jump = (k) => s.hop(s.at("raspando") + k * 0.08, 90, 0.5);
      for (let i = 0; i < 3; i++) officer({ x: -320 + i * 150, h: 300, seed: i + 2, flip: false, face: s.after("raspando") ? "scared" : s.after("ricocheteou") ? "shock" : "neutral", look: s.after("ricocheteou") ? 0.6 : -0.6, jump: jump(i), arms: s.after("raspando") ? ["up", "up"] : ["down", "down"], moustache: i === 1 ? null : "#5a3b26", coat: ["#5a6248", "#1f2a48", "#3f5a7a"][i], hat: ["cap", ["#5a6248", "#f4f4f4", "#3f5a7a"][i]] });
      if (s.after("ricocheteou")) { const u = s.once("ricocheteou", 1.0), x = lerp(200, -560, smooth(u)), y = -200 + Math.sin(u * 9) * 70 - u * 60; for (let k = 1; k < 4; k++) line([[x + 20, y + (k - 2) * 12], [x + 60 + k * 30, y + (k - 2) * 12]], "rgba(255,255,255,.85)", 6); ell(x, y, 22, 14, "#ffd84a", 4); burst(x, y, 0.3, 0.25, "#fff"); }
      burst(200, -200, s.once("ricocheteou", 0.3), 0.4, "#fff");
    } },
    // 14 the real ship: over two million tons
    { theme: "day", place: "sea", cam: [[-150, 1.5], [60, 0.82]], sfx: [["rumble", "navio"], ["thunk", "milhões"]], draw(s) {
      group({ x: 0, s: 1 }, () => { carrier({ x: 0, y: 0, s: 1.55, planes: 0 }); });
      for (let i = 0; i < 4; i++) plane({ x: -560 + i * 300, y: -300, s: 0.7 });
      group({ x: -120, y: -30 }, () => { const w = (x, y, k) => group({ x, y, s: k }, () => { poly([[-90, -30], [90, -30], [70, 10], [-70, 10]], STEEL); rect(-30, -70, 50, 40, "#8f99a6", 4); }); w(lerp(-60, 160, s.u), 40, 1.1); });
      if (s.after("milhões")) group({ x: lerp(-150, 60, s.u), y: -820, s: s.pop("milhões") * 1.4 }, () => { rect(-230, -56, 460, 112, "#3a3a44", 18, 5); text("2.000.000 t", 0, 4, 60, "#fff", 420); });
    } },
    // 15 too much steel: cancelled
    { theme: "lab", place: "room", cam: [[0, 1.2], [0, 1.28]], shake: ["cancelado"], sfx: [["thunk", "aço"], ["thunk", "demais"], ["sting", "cancelado"]], draw(s) {
      pyke({ x: -300, face: s.after("cancelado") ? "sad" : "neutral", arms: s.after("cancelado") ? ["down", "down"] : ["hip", "hip"] });
      const n = s.after("aço") ? Math.min(9, 1 + Math.floor(s.since("aço") * 4)) : 0;
      for (let i = 0; i < n; i++) beam(170 + (i % 2) * 18, -i * 62, 300);
      if (s.after("aço")) group({ x: 170, y: -n * 62 - 70, s: s.pop("aço") }, () => text("AÇO", 0, 0, 64, INK));
      stamp("CANCELADO", 60, -430, s.ramp("cancelado", 0.15));
    } },
    // 16 twist: three summers to melt
    { theme: "golden", place: "shore", cam: [[200, 1.3], [200, 1.4]], shake: ["derreter"], sfx: [["ting", "três"], ["ting", "verões"], ["sting", "derreter"]], draw(s) {
      const k = 1 - 0.75 * s.ramp("três", s.dur - s.at("três"));
      model({ x: 330, y: 30, s: 1.1, k, roof: false });
      for (let i = 0; i < 3; i++) { const p = s.pop(s.at("três") + i * 0.45); if (p > 0) sun(0 + i * 210, -700, 0.85 * p); }
      person({ x: -60, coat: "#6b4a30", hat: ["straw", "#e8c45a"], face: s.after("derreter") ? "shock" : "sleep", arms: ["down", s.after("derreter") ? "up" : "hold"], hold: () => { poly([[-10, -6], [12, -6], [1, 34]], "#d9a35a", 3); ell(1, -14, 16, 14, "#f2a0b3", 3); }, r: s.after("derreter") ? 0 : -6 });
      if (!s.after("derreter")) zzz(-20, -360, 0.9);
      steam(330, -140 * k - 40, 0.9);
    } },
  ],
};
