import { person, animal, crowd, sign, table, paper, house, bubble, burst, smoke, arrow, confetti, steam, text, rect, ell, line, poly, arc, curve, group, lerp, clamp, wob, rnd, shade, INK } from "../../engine/lib.js";

const DIRTY = "#5c5128", CLEAN = "#4f93c4", MUD = "#5e4630", STONE = "#a3998a", STINK = "#9bc23c";
const mp = (o) => person({ coat: "#2f2f40", trim: "#e9e4d8", pants: "#3a3546", hat: ["tophat", "#2a2530"], moustache: "#5a3b26", ...o });
const lady = (o) => person({ dress: true, coat: "#9a4f6a", trim: "#f1d9a8", hair: "#6b4528", long: true, hat: ["bow", "#f1d9a8"], ...o });
const baz = (o) => person({ h: 330, coat: "#3a3328", trim: "#c9a46a", pants: "#2b2622", hair: "#3b2a20", moustache: "#3b2a20", beard: null, hat: ["tophat", "#1f1a1a"], seed: 7, ...o });
/** wavy green smell lines rising from (x, y); k = strength 0..1 */
const stink = (x, y, t, k = 1, s = 1) => { if (k <= 0) return; for (let i = 0; i < 3; i++) { const u = (t * 0.55 + i / 3) % 1; group({ x: x + (i - 1) * 46 * s, y: y - u * 220 * s, a: Math.sin(u * Math.PI) * k, s }, () => { const p = []; for (let j = 0; j < 7; j++) p.push([Math.sin(j * 1.3 + t * 5 + i) * 16, -j * 22]); curve(p, STINK, 11); }); } };
/** clothes peg on a nose: person at x with height h, facing right unless flip */
const peg = (x, h = 300, flip = false) => group({ x: x + (flip ? -1 : 1) * 12 * h / 200, y: -134 * h / 200, s: h / 300, r: flip ? 20 : -20 }, () => { rect(-8, -26, 16, 44, "#d7b27a", 4, 3); line([[0, -22], [0, 14]], INK, 2.5); ell(0, -4, 6, 6, "#b8bcc6", 2); });
/** the river in cross-section: bank on the left (top = street level), water surface at lev */
const riverCut = ({ bx = -120, top = -240, lev = -170, col = DIRTY, t = 0 }) => {
  poly([[bx, top + 30], [bx + 420, -30], [2200, -30], [2200, 80], [bx, 80]], MUD, 4);
  if (lev < 60) { rect(bx, lev, 2400, 80 - lev, col, 0, 0); line([[bx, lev], [2200, lev]], INK, 4); for (let i = 0; i < 9; i++) arc(bx + 80 + i * 150 + Math.sin(t + i) * 12, lev + 34, 16, 3.6, 5.8, "rgba(255,255,230,.45)", 4); }
  rect(-2200, top, 2200 + bx, 400, STONE, 0, 4); for (let r = 0; r < 5; r++) for (let c = 0; c < 40; c++) { const xx = bx - 86 - c * 90 - (r % 2) * 45; if (xx > -2200) rect(xx, top + 14 + r * 46, 80, 38, shade(STONE, 0.93 + 0.08 * rnd(r * 9 + c)), 3, 2); }
};
/** Victorian gothic parliament on the river bank */
const parliament = ({ x = 0, y = 0, s = 1 }) => group({ x, y, s }, () => {
  const W = "#d9c28e", D = shade(W, 0.82);
  rect(260, -640, 120, 640, D, 3); poly([[250, -640], [390, -640], [320, -790]], "#5b6a7a"); line([[320, -790], [320, -840]], INK, 5);
  rect(-420, -460, 110, 460, D, 3); poly([[-430, -460], [-300, -460], [-365, -580]], "#5b6a7a");
  rect(-320, -330, 590, 330, W, 3);
  for (let i = 0; i < 7; i++) { const wx = -290 + i * 80; for (const wy of [-280, -150]) { rect(wx, wy, 40, 80, "#4a6d94", 2, 3); poly([[wx, wy], [wx + 40, wy], [wx + 20, wy - 26]], "#4a6d94", 3); } }
  for (let i = 0; i < 9; i++) poly([[-320 + i * 74, -330], [-300 + i * 74, -330], [-310 + i * 74, -372]], W, 3);
  for (let i = 0; i < 3; i++) { rect(282 + i * 26, -560, 14, 60, "#4a6d94", 2, 2); rect(-395 + i * 26, -400, 14, 50, "#4a6d94", 2, 2); }
});
const pipe = (x, y, flow, t) => { rect(x - 20, y - 26, 70, 52, "#6d6f75", 8); if (flow > 0) { const L = 30 + 260 * flow; for (let i = 0; i < 4; i++) ell(x + 64 + i * 10, y + 4 + L * (i / 4) + Math.sin(t * 9 + i) * 4, 22 - i * 2, 30, "#6b4a28", 0); rect(x + 42, y - 14, 40, L, "#6b4a28", 14, 0); } };
const fish = (x, y, s = 1, f = "angry", flip = false) => group({ x, y, s, flip }, () => { poly([[-60, 0], [-96, -30], [-96, 30]], "#e88a4a"); ell(0, 0, 66, 38, "#f2a35a"); ell(32, -10, 9, 9, "#fff", 2.5); ell(34, -10, 4, 4, INK, 0); if (f === "angry") line([[22, -26], [44, -18]], INK, 4); arc(50, 12, 9, f === "smile" ? 0.2 : 3.4, f === "smile" ? 2.9 : 6, INK, 3); });
const sun = (x, y, s) => group({ x, y, s }, () => { for (let i = 0; i < 12; i++) { const a = i * 0.5236; line([[Math.cos(a) * 110, Math.sin(a) * 110], [Math.cos(a) * 150, Math.sin(a) * 150]], "#ffd84a", 14); } ell(0, 0, 96, 96, "#ffd84a", 5); arc(-26, -10, 12, 3.4, 6, INK, 4); arc(26, -10, 12, 3.4, 6, INK, 4); arc(0, 22, 24, 0.3, 2.8, INK, 4); });
const thermo = (x, y, u) => group({ x, y }, () => { rect(-26, -300, 52, 300, "#fff", 26, 5); rect(-12, -20 - 250 * u, 24, 250 * u + 20, "#e5483f", 12, 0); ell(0, 0, 40, 40, "#e5483f", 5); for (let i = 1; i < 6; i++) line([[14, -i * 46], [26, -i * 46]], INK, 3); });
const carriage = (x, t, k = 1) => group({ x, flip: true }, () => {
  animal({ kind: "horse", x: 290, s: 0.95, walk: k ? 2.6 : 0, face: "shock" });
  line([[100, -110], [230, -120]], "#5f3d22", 8);
  rect(-150, -330, 260, 210, "#7a2f3a", 14); rect(-110, -290, 90, 80, "#bfe0f2", 6, 3); rect(-170, -360, 300, 34, "#4a2026", 8);
  rect(-120, -440, 90, 80, "#b98a52", 4); rect(-20, -420, 100, 60, "#6b4a7a", 4); line([[-170, -330], [130, -330]], INK, 4);
  for (const wx of [-100, 60]) group({ x: wx, y: -62, r: -t * 360 * k }, () => { ell(0, 0, 62, 62, null, 9); for (let i = 0; i < 4; i++) line([[Math.cos(i * 0.785) * 58, Math.sin(i * 0.785) * 58], [-Math.cos(i * 0.785) * 58, -Math.sin(i * 0.785) * 58]], "#5f3d22", 6); ell(0, 0, 12, 12, "#d7b27a", 3); });
});
const microbe = (x, y, s = 1, t = 0, i = 0) => group({ x, y: y + Math.sin(t * 4 + i) * 8, s, r: Math.sin(t * 3 + i) * 15 }, () => { curve([[-34, -8], [-10, -26], [24, -18], [34, 4], [12, 22], [-20, 18]], INK, 4, "#7cc14a"); line([[34, 2], [64, -8 + Math.sin(t * 12 + i) * 8], [84, 4]], INK, 4); ell(-4, -4, 7, 7, "#fff", 2); ell(14, -4, 7, 7, "#fff", 2); ell(-2, -3, 3, 3, INK, 0); ell(16, -3, 3, 3, INK, 0); arc(6, 8, 8, 0.3, 2.8, INK, 3); });
const checkMark = (x, y, s, ok) => group({ x, y, s }, () => { ell(0, 0, 70, 70, ok ? "#66b558" : "#e5483f", 5); if (ok) line([[-32, 2], [-8, 28], [34, -26]], "#fff", 15); else { line([[-26, -26], [26, 26]], "#fff", 15); line([[26, -26], [-26, 26]], "#fff", 15); } });

export default {
  music: { bpm: 104, key: 45 },
  scenes: [
    // 1 hook: parliament by a stinking river, MPs flee
    { theme: "olive", cam: [[0, 1.0], [-60, 1.12]], shake: ["fugiu"], sfx: [["whoosh", "fugiu"], ["laugh_hits", "fedia"]], draw(s) {
      parliament({ x: 140, y: -60, s: 0.82 }); rect(-2000, -60, 4000, 140, DIRTY, 0, 4); stink(-200, -80, s.t, 1, 1.3); stink(400, -80, s.t + 0.4, 1, 1.3);
      for (let i = 0; i < 3; i++) { const run = s.after("fugiu"), x = 80 - i * 175 - (run ? s.since("fugiu") * 520 : 0); mp({ x, y: -60, h: 300, flip: true, face: run ? "scared" : "shock", walk: run ? 3 : false, arms: run ? ["up", "up"] : ["down", 92], seed: i, moustache: ["#5a3b26", "#8f8a88", "#2d2430"][i] }); }
    } },
    // 2 every sewer pipe into the Thames
    { theme: "day", cam: [[60, 1.15], [120, 1.25]], sfx: [["splash", "esgoto"], ["ting", "tâmisa"]], draw(s) {
      riverCut({ bx: -40, top: -240, lev: -130, t: s.t });
      for (const [i, hx] of [-560, -300].entries()) house({ x: hx, y: -240, w: 220, h: 260, wall: ["#e9d4b0", "#d9b8a0"][i] });
      for (let i = 0; i < 3; i++) pipe(-40, -200 + i * 0, s.ramp(s.at("esgoto") + i * 0.1, 0.6), s.t);
      group({ x: 360, y: -420, s: s.pop("tâmisa") }, () => { rect(-150, -50, 300, 100, "#fdf6e6", 14, 5); text("TÂMISA", 0, 2, 54, INK, 260); });
    } },
    // 3 people drink from the same river
    { theme: "day", cam: [[-60, 1.45], [-40, 1.55]], sfx: [["splash", "bebia"]], draw(s) {
      riverCut({ bx: 0, top: -150, lev: -90, t: s.t });
      const dip = s.ramp("gente", 0.6), drink = s.after("bebia");
      lady({ x: -230, y: -150, h: 300, arms: ["down", drink ? 150 : lerp(40, 100, dip)], face: drink ? "smile" : "neutral", hold: () => group({ r: drink ? -60 : 0 }, () => { rect(-24, -4, 48, 40, "#c0c4cc", 6, 4); rect(-20, 2, 40, 16, DIRTY, 3, 0); }) });
      fish(200, -40, 0.9, "angry", true); stink(260, -100, s.t, 0.8, 0.8);
      if (drink) group({ x: -90, y: -560, s: s.pop("bebia") }, () => { text("?!", 0, 0, 90, "#e5483f"); });
    } },
    // 4 a scorching summer, the river drops
    { theme: "golden", cam: [[40, 0.95], [40, 1.05]], sfx: [["ting", "quentíssimo"], ["scrape", "baixou"]], draw(s) {
      const lev = lerp(-200, 0, s.ramp("baixou", 1.2)); riverCut({ bx: -200, top: -260, lev, t: s.t });
      sun(-240, -700, s.pop("quentíssimo") * 1.1); thermo(-420, -270, lerp(0.3, 1, s.ramp("quentíssimo", 1)));
      fish(300, lerp(-120, -10, s.ramp("baixou", 1.2)), 0.8, "shock");
    } },
    // 5 sewage cooking in the sun
    { theme: ["#e8864a", "#f4b878", "#c98f55", "#6f7442", "#a3924f", "#655a35", "#ffe2a0"], cam: [[150, 1.4], [170, 1.55]], sfx: [["rumble", "cozinhando"]], draw(s) {
      riverCut({ bx: 0, top: -300, lev: 40, t: s.t });
      for (let i = 0; i < 6; i++) { const bx = 40 + i * 80, b = (s.t * 1.4 + rnd(i)) % 1; ell(bx, -20 - 6 * Math.sin(i), 34, 12, "#6b4a28", 3); if (s.after("cozinhando")) ell(bx + 6, -30 - b * 40, 10 * (1 - b) + 3, 10 * (1 - b) + 3, null, 3); }
      const k = s.ramp("cozinhando", 0.8); stink(120, -60, s.t, k, 1.2); stink(360, -60, s.t + 0.5, k, 1.2);
      animal({ kind: "rat", x: lerp(-170, -90, s.u), y: -300, s: 1.3, face: s.after("sol") ? "shock" : "smile" });
    } },
    // 6 whoever could, left town
    { theme: "day", place: "road", cam: [[0, 1.05], [-80, 1.12]], sfx: [["whoosh", "fugiu"]], draw(s) {
      house({ x: 360, w: 240, h: 300 }); house({ x: 640, w: 220, h: 260, roof: "#7a5a8a" }); stink(380, -420, s.t, 0.8);
      carriage(lerp(120, 80, s.u) - (s.after("fugiu") ? s.since("fugiu") * s.since("fugiu") * 600 : 0), s.t, s.after("fugiu") ? 1 : 0);
      group({ x: -40, y: -560, s: s.pop("dinheiro") }, () => { ell(0, 0, 64, 64, "#f2c53d"); text("£", 0, 4, 70, "#8a5a14"); });
    } },
    // 7 but parliament sits right on the river
    { theme: "olive", cam: [[300, 1.25], [60, 1.05]], sfx: [["creak", "beira"]], draw(s) {
      parliament({ x: -140, y: -220, s: 0.8 }); riverCut({ bx: 260, top: -220, lev: -40, t: s.t }); stink(560, -80, s.t, 1, 1.4); stink(800, -80, s.t + 0.3, 1, 1.4);
      arrow(560, -560, 260, -400, "#d8392f", s.ramp("beira", 0.5));
    } },
    // 8 curtains soaked in chloride of lime
    { theme: "wood", place: "room", cam: [[0, 1.25], [20, 1.35]], sfx: [["splash", "encharcaram"]], draw(s) {
      const wet = s.ramp("encharcaram", 0.6); group({ x: 110 }, () => { rect(-150, -640, 300, 440, "#9fc6e0", 6, 5); line([[0, -640], [0, -200]], INK, 5); line([[-150, -420], [150, -420]], INK, 5); stink(0, -260, s.t, 0.9);
      for (const k of [-1, 1]) { const c = wet > 0.5 ? "#dfe6d8" : "#a8323f"; poly([[k * 150, -680], [k * 230, -680], [k * 240, -160], [k * 120, -160]], c); for (let i = 0; i < 3; i++) if (wet > 0) { const u = (s.t * 1.2 + i * 0.33) % 1; ell(k * (150 + i * 30), -160 + u * 140, 7, 10, "#e8f2ff", 2); } }
      line([[-260, -690], [260, -690]], "#6b4528", 10); });
      mp({ x: -260, h: 310, arms: ["down", s.after("encharcaram") ? 120 : 60], face: "smug" });
      group({ x: -110, y: 0 }, () => { rect(-70, -110, 140, 110, "#b8bcc6", 8); text("CAL", 0, -56, 44, INK, 110); });
    } },
    // 9 didn't work at all
    { theme: "purple", place: "room", cam: [[0, 1.4], [0, 1.5]], shake: ["nada"], sfx: [["thunk", "nada"]], draw(s) {
      const g = s.after("nada"); stink(-60, -420, s.t, 1, 1.4); stink(140, -460, s.t + 0.5, 1, 1.4);
      mp({ x: -170, h: 320, face: g ? "shock" : "neutral", skin: g ? "#b9cf8a" : "#f3c39a", arms: g ? ["up", "up"] : ["down", "down"] });
      mp({ x: 170, h: 320, flip: true, face: g ? "scared" : "smug", skin: g ? "#b9cf8a" : "#f3c39a", r: g ? -lerp(0, 18, s.ramp("nada", 0.5)) : 0, seed: 3, moustache: "#8f8a88" });
    } },
    // 10 noses pegged, the money approved in record time
    { theme: "wood", place: "room", cam: [[0, 1.12], [0, 1.22]], sfx: [["thunk", "aprovaram"], ["ting", "recorde"]], draw(s) {
      const up = s.after("aprovaram");
      for (const [i, x] of [-320, -110, 110, 320].entries()) { mp({ x, h: 290, flip: x > 0, seed: i, arms: ["down", up ? "up" : "down"], face: up ? "laugh" : "neutral", moustache: ["#5a3b26", "#8f8a88", "#2d2430", "#b9772f"][i] }); if (s.after("nariz")) group({ s: 1 }, () => peg(x, 290, x > 0)); }
      group({ x: 0, y: -640, s: s.pop("recorde") }, () => { paper({ y: 130, w: 440, h: 240, lines: ["OBRA", "APROVADA"], r: -3 }); });
    } },
    // 11 Bazalgette digs huge brick tunnels
    { theme: ["#5a3f2c", "#6e4a32", "#6e4a32", "#5a3f2c", "#7a5538", "#4f3624", null], cam: [[0, 1.0], [40, 1.1]], sfx: [["rumble", "cavou"], ["thunk", "tijolo"]], draw(s) {
      rect(-1400, -1300, 2800, 1400, "#6e4a32", 0, 0); for (let i = 0; i < 30; i++) ell((rnd(i) - 0.5) * 1800, -900 + rnd(i + 3) * 900, 12, 8, "#5a3c28", 0);
      const k = s.ramp("enormes", 0.8), R = lerp(200, 320, k), cy = -40 - R, n = Math.floor(28 * s.ramp("tijolo", 1.2));
      ell(140, cy, R, R, "#3a2a24", 0);
      for (let i = 0; i <= 28; i++) { const a = Math.PI + (i / 28) * Math.PI, b = i <= n || !s.after("tijolo"); if (s.after("tijolo") && i > n) continue; group({ x: 140 + Math.cos(a) * (R + 22), y: cy + Math.sin(a) * (R + 22), r: a * 57.3 + 90 }, () => rect(-22, -18, 44, 36, "#b5523b", 3, 3)); }
      rect(140 - R - 44, cy, 2 * R + 88, -cy + 40, "#3a2a24", 0, 0); for (let i = 0; i <= 8; i++) rect(140 - R - 44, cy + i * 40, 44, 36, "#b5523b", 3, 3), rect(140 + R, cy + i * 40, 44, 36, "#b5523b", 3, 3);
      person({ x: 140, h: 250, coat: "#8a6a3a", pants: "#4a3a2a", hat: ["cap", "#5a4a3a"], arms: [30, 130 + Math.sin(s.t * 8) * 30], face: "smile", seed: 2, hold: () => { line([[0, 0], [0, -90]], "#7a4f30", 8); } });
      baz({ x: -360, face: "smug", arms: ["hip", "point"] });
    } },
    // 12 the sewage now goes far away, downstream
    { theme: "day", cam: [[-40, 1.1], [60, 1.18]], sfx: [["whoosh", "longe"], ["ting", "abaixo"]], draw(s) {
      rect(-1400, -330, 2800, 400, "#7a5538", 0, 4); rect(-1400, -330, 2800, 40, "#7fb573", 0, 4);
      house({ x: -360, y: -330, w: 190, h: 220 }); house({ x: -130, y: -330, w: 170, h: 190, roof: "#7a5a8a" }); house({ x: 120, y: -330, w: 180, h: 210, wall: "#d9b8a0" });
      rect(-700, -210, 1500, 110, "#3a2a24", 50, 0); for (let i = 0; i < 18; i++) { rect(-700 + i * 84, -226, 76, 22, "#b5523b", 3, 2); rect(-700 + i * 84, -104, 76, 22, "#b5523b", 3, 2); }
      const u = s.ramp("esgoto", 1.2) * 0.4 + s.ramp("longe", 1.4) * 0.6; rect(-690, -190, 1480 * u, 70, "#6b4a28", 30, 0);
      for (let i = 0; i < 5; i++) { const x = -660 + ((s.t * 260 + i * 300) % (1480 * u + 1)); if (u > 0.05) arc(x, -155, 18, -1, 1, "#9a7448", 6); }
      arrow(80, -520, 440, -520, "#d8392f", s.ramp("longe", 0.6)); group({ x: 300, y: -660, s: s.pop("abaixo") }, () => { rect(-130, -44, 260, 88, "#fdf6e6", 14, 4); text("RIO ABAIXO", 0, 2, 44, INK, 220); });
    } },
    // 13 everyone believed bad smells caused disease
    { theme: "teal", cam: [[0, 1.2], [0, 1.3]], sfx: [["ting", "cheiro"]], draw(s) {
      for (const [i, x] of [-300, 0, 300].entries()) mp({ x, h: 300, seed: i + 5, look: x > 0 ? -0.6 : 0.6, face: s.after("achava") ? "smug" : "neutral", arms: ["down", i === 1 ? "point" : "down"], hat: i === 1 ? ["tophat", "#2a2530"] : ["cap", "#4b8f5c"], coat: ["#3f66ad", "#2f2f40", "#b8404f"][i] });
      group({ y: -600, s: s.pop("cheiro") }, () => { rect(-280, -70, 560, 140, "#fff", 50, 5); poly([[-20, 66], [20, 66], [0, 110]], "#fff", 4); rect(-30, 56, 60, 14, "#fff", 0, 0); text("CHEIRO = DOENÇA", 0, 3, 50, INK, 500); });
      stink(-380, -380, s.t, s.ramp("cheiro", 0.6), 0.8);
    } },
    // 14 cholera came from dirty water
    { theme: "lab", place: "room", cam: [[0, 1.3], [0, 1.45]], flash: "cólera", sfx: [["sting", "cólera"], ["splash", "água"]], draw(s) {
      table({ w: 380 }); group({ y: -142 }, () => { rect(-110, -340, 220, 340, "rgba(230,245,255,.5)", 14, 6); rect(-104, -250, 208, 244, DIRTY, 10, 0); });
      for (let i = 0; i < 5; i++) microbe(-60 + (i % 3) * 60, -300 - Math.floor(i / 3) * 90 - (i % 2) * 30, 0.6 * s.pop(s.at("cólera") + i * 0.08), s.t, i);
      group({ x: 200, y: -600, s: s.pop("cólera") }, () => { line([[80, 90], [170, 200]], "#7a4f30", 24); ell(0, 0, 120, 120, "#e8f4ff", 9); microbe(-10, 0, 1.3, s.t, 9); });
    } },
    // 15 the twist: wrong reason, right result
    { theme: "dusk", cam: [[0, 1.05], [0, 1.18]], sfx: [["thunk", "errado"], ["sting", "salvaram"]], draw(s) {
      rect(-2000, -40, 4000, 120, s.after("salvaram") ? CLEAN : DIRTY, 0, 4); baz({ x: -200, face: s.after("salvaram") ? "laugh" : "neutral", arms: ["hip", s.after("salvaram") ? "cheer" : "down"], y: -40 }); mp({ x: 140, y: -40, h: 300, flip: true, face: s.after("salvaram") ? "smile" : "shock" });
      group({ x: -40, y: -660, s: s.pop("errado") }, () => { rect(-200, -50, 400, 100, "#fdf6e6", 14, 4); text("MOTIVO ERRADO", 0, 2, 44, "#c8302c", 360); });
      checkMark(-330, -660, s.pop("errado") * 0.9, false); checkMark(330, -470, s.pop("salvaram") * 1.1, true);
      if (s.after("salvaram")) fish(400, 40, 0.7, "smile");
    } },
  ],
};
