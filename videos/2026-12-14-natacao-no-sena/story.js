import { person, crowd, sign, paper, bubble, burst, flag, confetti, text, rect, ell, line, poly, arc, curve, group, lerp, rnd, shade, INK } from "../../engine/lib.js";

const SKIN = "#f3c39a";
const WATER = "#3f8fc6";

/** 1900 swimmer seen from the side, swimming right. Body below y = 0, head above. stroke: arm windmill speed */
const swimmer = ({ x = 0, y = 0, s = 1, flip, r = 0, t = 0, mood = "smile", cap = "#c8302c", suit = "#2f3a6a", stroke = 5, moustache, a = 1 } = {}) => group({ x, y, s: s * 1.8, flip, r, a }, () => {
  const k = Math.sin(t * 12) * 16;
  for (const d of [0, 14]) { line([[-150, 26], [-235, 24 + (d ? -k : k)]], INK, 20); line([[-150, 26], [-235, 24 + (d ? -k : k)]], SKIN, 13); }
  ell(-82, 24, 96, 30, suit, 4); for (const sx of [-140, -110, -80, -50]) line([[sx, 0], [sx, 48]], "#f4f1ea", 7);
  const ang = t * stroke, hx = 6 + Math.cos(ang) * 82, hy = 8 + Math.sin(ang) * 82;
  line([[6, 8], [hx, hy]], INK, 21); line([[6, 8], [hx, hy]], SKIN, 14); ell(hx, hy, 11, 11, SKIN, 3.4);
  ell(34, -20, 40, 38, mood === "red" ? "#f0907a" : SKIN);
  curve([[-6, -26], [-2, -52], [30, -62], [64, -52], [74, -30], [-6, -26]], INK, 4, cap);
  if (mood === "dizzy") { for (const ex of [44, 62]) { line([[ex - 6, -26], [ex + 6, -16]], INK, 3.4); line([[ex + 6, -26], [ex - 6, -16]], INK, 3.4); } }
  else if (mood === "sleep") { for (const ex of [44, 62]) line([[ex - 6, -21], [ex + 6, -21]], INK, 3.4); }
  else for (const ex of [44, 62]) { const big = mood === "shock" || mood === "red"; ell(ex, -21, big ? 10 : 8, big ? 10 : 9, "#fff", 2.2); ell(ex + 2, -20, 3.8, 3.8, INK, 0); }
  if (moustache) for (const kk of [-1, 1]) poly([[56, -9], [56 + kk * 15, -4], [56 + kk * 2, -4]], moustache, 2);
  if (mood === "smile") arc(56, -8, 8, 0.2, Math.PI - 0.2, INK, 3);
  else if (mood === "shock") ell(56, -4, 6, 8, "#7a1f35", 2.4);
  else if (mood === "red") { ell(66, -6, 13, 11, "#f07a6a", 3); line([[50, -4], [60, -4]], INK, 3); }
  else if (mood === "dizzy") line([[46, -4], [51, -7], [56, -4], [61, -7], [66, -4]], INK, 3);
  else if (mood === "sad") arc(56, 4, 8, Math.PI + 0.35, -0.35, INK, 3);
});
/** hides what is under the surface (y > 0) between x0 and x1 */
const surface = (x0, x1, t) => { rect(x0, -4, x1 - x0, 90, "rgba(63,143,198,.92)", 0, 0); line([[x0, -6], [x1, -6]], INK, 4); for (let i = 0; i < 9; i++) arc(x0 + 40 + i * (x1 - x0) / 9 + Math.sin(t + i) * 8, 30, 16, 3.6, 5.8, "rgba(225,243,255,.75)", 4); };
/** wooden rowing boat floating at y = 0 */
const boat = ({ x = 0, y = 0, s = 1, flip, color = "#8a5a34", r = 0 } = {}) => group({ x, y: y + Math.sin(x * 0.01) * 4, s, flip, r }, () => {
  poly([[-200, -70], [200, -70], [160, 18], [-150, 18]], color); line([[-196, -60], [196, -60]], shade(color, 1.35), 10);
  line([[-200, -70], [200, -70]], INK, 6); line([[-40, -70], [-120, 10]], "#c99a5b", 9); rect(-150, -40, 30, 10, "#c99a5b", 3, 0);
});
/** whole frame under water: surface high up, sandy river bed at y = 0 */
const under = (t) => {
  rect(-3000, -3000, 6000, 3100, "#2f78ad", 0, 0); rect(-3000, -3000, 6000, 2150, "#3c8cc4", 0, 0);
  rect(-3000, -910, 6000, 60, "#5aa7da", 0, 0); line([[-3000, -880], [3000, -880]], "#d8efff", 5);
  for (let i = 0; i < 5; i++) poly([[-700 + i * 340, -880], [-620 + i * 340, -880], [-500 + i * 340, 0], [-640 + i * 340, 0]], "rgba(255,255,255,.07)", 0);
  rect(-3000, 0, 6000, 700, "#b99a62", 0, 0); line([[-3000, 0], [3000, 0]], INK, 4);
  for (let i = 0; i < 9; i++) { const wx = -900 + i * 230 + rnd(i) * 60; curve([[wx, 0], [wx + 14 * Math.sin(t * 2 + i), -70], [wx - 10, -150 - 60 * rnd(i + 3)]], "#3f7a4a", 9); }
};
const bubbles = (x, y, t, n = 5, spread = 30) => { for (let i = 0; i < n; i++) { const u = (t * 0.8 + i / n) % 1; ell(x + Math.sin(u * 9 + i) * spread, y - u * 260, 9 + 6 * rnd(i), 9 + 6 * rnd(i), "rgba(230,245,255,.8)", 3); } };
const tower = (x, s = 1) => group({ x, s }, () => {
  const c = "#8a6f55";
  poly([[-150, 0], [-34, -430], [34, -430], [150, 0], [96, 0], [0, -250], [-96, 0]], c, 4);
  rect(-70, -300, 140, 22, shade(c, 0.85), 3); rect(-44, -450, 88, 22, shade(c, 0.85), 3);
  poly([[-30, -440], [-8, -800], [8, -800], [30, -440]], c, 4); rect(-22, -640, 44, 14, shade(c, 0.85), 3, 3); line([[0, -800], [0, -850]], INK, 5);
});
const stopwatch = (x, y, s, sec) => group({ x, y, s }, () => {
  rect(-14, -122, 28, 26, "#c9a23a", 5); ell(0, -128, 20, 10, "#c9a23a", 3);
  ell(0, 0, 100, 100, "#c9a23a", 5); ell(0, 0, 84, 84, "#fdf6e6", 3);
  for (let i = 0; i < 12; i++) { const q = i * Math.PI / 6; line([[Math.sin(q) * 70, -Math.cos(q) * 70], [Math.sin(q) * 80, -Math.cos(q) * 80]], INK, 4); }
  const q = (sec / 60) * Math.PI * 2; line([[0, 0], [Math.sin(q) * 70, -Math.cos(q) * 70]], "#c8302c", 7); ell(0, 0, 9, 9, INK, 0);
});
const judge = (o) => person({ coat: "#2f2f40", trim: "#e9e4d8", pants: "#3a3546", hat: ["tophat", "#2a2530"], moustache: "#5a3b26", ...o });
const lyk = (o) => person({ coat: "#7a2230", trim: "#f4f1ea", pants: "#7a2230", hair: "#c9a25a", moustache: "#b98a3a", ...o });
const frog = (o) => person({ coat: "#2f3a6a", trim: "#f4f1ea", pants: "#2f3a6a", hair: "#2d2430", moustache: "#2d2430", ...o });
const lane = (o) => person({ coat: "#1f5a3a", trim: "#f4f1ea", pants: "#1f5a3a", hair: "#7a4a26", ...o });
const DK = (w, h) => { rect(w * 0.3, 0, w * 0.13, h, "#fff", 0, 0); rect(0, h * 0.43, w, h * 0.14, "#fff", 0, 0); };
const cup = (x, y, s) => group({ x, y, s }, () => { curve([[-50, -110], [-46, -40], [0, -10], [46, -40], [50, -110]], INK, 4, "#f2c53d"); rect(-12, -12, 24, 36, "#d9a92a", 3); rect(-40, 22, 80, 20, "#b88a1e", 4); arc(-58, -80, 22, 1.6, 4.7, INK, 8); arc(58, -80, 22, -1.6, 1.6, INK, 8); });
const medal = (x, y, s, c, n) => group({ x, y, s }, () => { line([[-26, -70], [0, -10]], "#3f66ad", 10); line([[26, -70], [0, -10]], "#c8302c", 10); ell(0, 14, 30, 30, c, 4); text(n, 0, 16, 30, shade(c, 0.55)); });

export default {
  music: { bpm: 112, key: 48 },
  scenes: [
    // 1 hook: a swimmer climbs out of the water onto a boat, mid-race
    { theme: "day", place: "sea", cam: [[0, 1.3], [40, 1.35]], sfx: [["splash", 0.2], ["thunk", "escalava"], ["laugh_hits", "barcos"]], draw(s) {
      boat({ x: 170, s: 1.15 });
      const on = s.after("escalava"), u = s.ramp("escalava", 0.7);
      if (!on) { swimmer({ x: lerp(-380, -200, s.ramp(0, 1.6)), t: s.t, mood: "smile" }); surface(-700, 700, s.t); boat({ x: 170, s: 1.15 }); }
      else { surface(-700, 700, s.t); boat({ x: 170, s: 1.15 }); person({ x: lerp(-40, 160, u), y: -80 - s.hop("escalava", 60), h: 300, coat: "#2f3a6a", trim: "#f4f1ea", pants: "#2f3a6a", hat: ["helmet", "#c8302c"], hair: null, face: s.after("barcos") ? "laugh" : "shock", arms: ["up", "up"], walk: 2.6 }); }
      group({ x: -130, y: -520, s: s.pop("barcos") }, () => bubble("NATAÇÃO?", { y: 0, w: 330, size: 46 }));
    } },
    // 2 Paris 1900: the pool is the river Seine
    { theme: "golden", place: "shore", cam: [[60, 1.2], [90, 1.25]], sfx: [["ting", "Paris"], ["thunk", "Sena"]], draw(s) {
      tower(-270, s.pop("Paris") * 0.95);
      const ok = s.after("Sena");
      group({ x: 250, y: -360, s: s.pop("piscina") }, () => { rect(-170, -60, 340, 120, "#fdf6e6", 10); text(ok ? "RIO SENA" : "PISCINA", 0, 4, 56, ok ? "#2f6aa3" : INK, 300); if (ok) { line([[-150, -12], [150, -12]], "rgba(0,0,0,0)", 1); } });
      if (s.after("piscina") && !ok) { /* nothing yet */ }
      if (ok) { line([[180, -370], [480, -290]], "#c8302c", 0); }
      swimmer({ x: lerp(320, 380, s.u), y: 10, s: 0.6, t: s.t, cap: "#e8c45a", suit: "#7a2230" });
      surface(60, 1400, s.t);
      if (ok) burst(250, -360, s.once("Sena", 0.5), 0.6);
    } },
    // 3 swum downstream: times too fast
    { theme: "teal", place: "shore", cam: [[80, 1.25], [140, 1.3]], shake: ["rápidos"], sfx: [["whoosh", "abaixo"], ["ting", "rápidos"]], draw(s) {
      judge({ x: -160, face: s.after("rápidos") ? "shock" : "neutral", arms: ["down", "hold"], hold: () => stopwatch(30, -10, 0.45, s.t * 25) });
      const sx = lerp(320, 410, s.ramp("abaixo", 2.2));
      swimmer({ x: sx, y: 10, s: 0.6, t: s.t * 1.6, cap: "#e8c45a", suit: "#7a2230", mood: "smile" });
      surface(60, 1500, s.t);
      const cu = s.ramp("abaixo", 0.6); for (let i = 0; i < 3; i++) { const ax = 180 + ((s.t * 220 + i * 170) % 520); arrow3(ax, 50, cu); }
      if (s.after("rápidos")) group({ x: 60, y: -600, s: s.pop("rápidos") }, () => bubble("RÁPIDO DEMAIS!", { y: 0, w: 380, size: 44 }));
    } },
    // 4 obstacle 1: over a beam
    { theme: "day", place: "sea", cam: [[0, 1.3], [30, 1.35]], sfx: [["thunk", "trave"], ["splash", 2.9]], draw(s) {
      for (const k of [-190, 190]) rect(k - 12, -260, 24, 280, "#7a4f30", 3);
      rect(-230, -250, 460, 30, "#a8713f", 8);
      const u = s.ramp(s.at("cima") - 0.2, 1.3), over = s.after("cima");
      if (!over) swimmer({ x: lerp(-460, -280, s.ramp(0, 1.4)), t: s.t, mood: "smile", cap: "#3f66ad" });
      else person({ x: lerp(-200, 230, u), y: -250 - Math.sin(Math.PI * u) * 90 + (u > 0.65 ? (u - 0.65) / 0.35 * 300 : 0), h: 290, r: lerp(-20, 30, u), coat: "#2f3a6a", trim: "#f4f1ea", pants: "#2f3a6a", hat: ["helmet", "#3f66ad"], hair: null, face: "scared", arms: ["up", 120] });
      surface(-700, 700, s.t);
      if (s.after("trave")) group({ x: 0, y: -430, s: s.pop("trave") }, () => { rect(-110, -40, 220, 80, "#fdf6e6", 10); text("TRAVE", 0, 3, 46, INK, 190); });
    } },
    // 5 obstacle 2: scramble over a row of boats
    { theme: "golden", place: "sea", cam: [[0, 1.1], [110, 1.15]], sfx: [["thunk", "escalava"], ["creak", "fila"]], draw(s) {
      const B = [-260, 120, 500];
      for (const [i, bx] of B.entries()) boat({ x: bx, s: 0.95, color: ["#8a5a34", "#5a6e8a", "#9a4a3a"][i] });
      const u = s.ramp("escalava", 1.9), px = lerp(-380, 480, u);
      if (!s.after("escalava")) swimmer({ x: -380, s: 0.9, t: s.t, mood: "smile", cap: "#3f66ad" });
      else person({ x: px, y: -80 - Math.abs(Math.sin(u * Math.PI * 3)) * 50, h: 270, r: 12, coat: "#2f3a6a", trim: "#f4f1ea", pants: "#2f3a6a", hat: ["helmet", "#3f66ad"], hair: null, face: "shock", arms: ["out", "up"], walk: 3 });
      surface(-900, 1000, s.t);
      for (const [i, bx] of B.entries()) group({ x: bx, y: 0 }, () => { rect(-150, -4, 300, 20, ["#8a5a34", "#5a6e8a", "#9a4a3a"][i], 0, 0); });
    } },
    // 6 obstacle 3: dive under another row of boats
    { theme: "dusk", place: "sea", cam: [[0, 1.15], [40, 1.2]], sfx: [["splash", "mergulhava"], ["splash", "barcos"]], draw(s) {
      const B = [-120, 230];
      for (const [i, bx] of B.entries()) boat({ x: bx, s: 1.15, color: ["#5a6e8a", "#8a5a34"][i] });
      const dove = s.after("mergulhava"), out = s.after("barcos");
      if (!dove) swimmer({ x: lerp(-440, -380, s.u), t: s.t, mood: "smile", cap: "#3f66ad" });
      else if (!out) { const bx = lerp(-380, 420, s.ramp("mergulhava", s.at("barcos") - s.at("mergulhava"))); for (let i = 0; i < 5; i++) ell(bx - i * 70, -30 - 10 * Math.sin(s.t * 6 + i), 18 + 6 * rnd(i), 16, "rgba(235,248,255,.95)", 3); }
      else swimmer({ x: 360, y: lerp(30, 0, s.ramp("barcos", 0.3)), t: s.t, mood: "shock", cap: "#3f66ad" });
      surface(-800, 900, s.t);
      if (dove && !out) group({ x: 50, y: -420 }, () => bubble("CADÊ ELE?", { y: 0, w: 320, size: 46 }));
    } },
    // 7 winner: Fred Lane, an Australian
    { theme: "day", place: "road", cam: [[0, 1.3], [0, 1.4]], sfx: [["ting", "venceu"], ["laugh_hits", "Lane"]], draw(s) {
      crowd(4, { x: 0, w: 900, h: 190, face: s.after("venceu") ? "laugh" : "smile", arms: s.after("venceu") ? ["cheer", "cheer"] : ["down", "down"] });
      lane({ x: 0, h: 330, face: s.after("venceu") ? "laugh" : "smile", arms: s.after("venceu") ? ["down", "up"] : ["down", "down"] });
      if (s.after("venceu")) cup(85, -330 - 30 * s.pop("venceu"), 0.9);
      group({ x: -230, y: -520, s: s.pop("australiano") }, () => { rect(-150, -50, 300, 100, "#fdf6e6", 10); text("FRED LANE", 0, 3, 46, INK, 260); });
      if (s.after("Lane")) confetti(s.since("Lane"), 50);
    } },
    // 8 it gets worse: an underwater race
    { theme: "night", place: "sea", cam: [[0, 1.2], [0, 1.25]], shake: ["piora"], sfx: [["sting", "piora"], ["splash", "nadar"]], draw(s) {
      under(s.t);
      const dx = lerp(-200, 150, s.ramp("nadar", 2.2));
      swimmer({ x: dx, y: -400, s: 0.75, t: s.t, stroke: 3, mood: s.after("debaixo") ? "red" : "shock", cap: "#3f66ad" });
      bubbles(dx + 100, -470, s.t, 5);
      group({ x: 0, y: -720, s: s.pop("piora") }, () => { rect(-170, -48, 340, 96, "#ffd84a", 12); text("E PIORA", 0, 3, 52, INK, 300); });
    } },
    // 9 the scoring: metres and seconds
    { theme: "wood", place: "room", cam: [[0, 1.3], [0, 1.38]], sfx: [["ting", "dois"], ["ting", "um"]], draw(s) {
      judge({ x: -300, face: "talk", arms: ["down", "point"] });
      rect(-140, -640, 470, 380, "#2f4a3a", 12, 6); rect(-150, -650, 490, 400, null, 14, 10);
      group({ x: 95, y: -560, s: s.pop("dois") }, () => { text("1 METRO", -70, 0, 54, "#f4f1ea", 250); text("= 2", 140, 0, 64, "#ffd84a"); });
      group({ x: 95, y: -400, s: s.pop("um") }, () => { text("1 SEGUNDO", -70, 0, 54, "#f4f1ea", 250); text("= 1", 140, 0, 64, "#ffd84a"); });
      if (s.after("metro")) stopwatch(200, -140, 0.7, s.t * 10);
    } },
    // 10 Lykkeberg, the best of all according to the papers
    { theme: "teal", place: "shore", cam: [[-60, 1.3], [-40, 1.38]], sfx: [["whoosh", "dinamarquês"], ["ting", "jornais"]], draw(s) {
      flag({ x: -420, pole: 420, w: 170, h: 110, stripes: ["#c8102e"], emblem: DK });
      lyk({ x: -170, h: 330, face: s.after("melhor") ? "smug" : "smile", arms: s.after("melhor") ? ["hip", "up"] : ["hip", "hip"] });
      group({ x: 150, y: -180, s: s.pop("jornais"), r: 6 }, () => paper({ w: 280, h: 330, lines: ["JORNAL", "O MELHOR!", "LYKKEBERG"] }));
      surface(60, 1500, s.t);
    } },
    // 11 a minute and a half under water
    { theme: "night", place: "sea", cam: [[0, 1.25], [0, 1.3]], sfx: [["ting", "minuto"], ["sting", "meio"]], draw(s) {
      under(s.t);
      swimmer({ x: -60, y: -360, s: 0.8, t: s.t, stroke: 1.2, mood: s.after("meio") ? "red" : "smile", cap: "#7a2230", suit: "#7a2230", moustache: "#b98a3a" });
      const sec = s.after("meio") ? 90 : 90 * s.ramp(0, s.at("meio"));
      stopwatch(250, -640, 1, sec);
      group({ x: 250, y: -470, s: s.pop("minuto") }, () => { rect(-110, -40, 220, 80, "#fdf6e6", 10); text(s.after("meio") ? "1:30" : "0:" + String(Math.floor(sec)).padStart(2, "0"), 0, 3, 50, INK, 190); });
      if (s.after("meio")) burst(250, -640, s.once("meio", 0.5), 0.8);
    } },
    // 12 but under water he swam in circles: seen from the bank, bubbles go round
    { theme: "day", place: "shore", cam: [[60, 1.15], [80, 1.2]], shake: ["círculos"], sfx: [["whoosh", "nadou"], ["laugh_hits", "círculos"]], draw(s) {
      judge({ x: -330, face: s.after("círculos") ? "shock" : "neutral", arms: ["down", "point"] });
      person({ x: -140, face: s.after("círculos") ? "laugh" : "smile", coat: "#4b6a8a", hat: ["straw", "#e8d07a"], arms: s.after("círculos") ? ["down", "cheer"] : ["down", "down"] });
      surface(60, 1500, s.t);
      const cx = 330, a = s.t * 3.2;
      for (let i = 0; i < 14; i++) { const q = a - i * 0.3; ell(cx + Math.cos(q) * 170, -10 + Math.sin(q) * 34, 20 - i, 14 - i * 0.6, "rgba(240,250,255,.95)", 3); }
      if (s.after("círculos")) { arc(cx, -260, 90, s.t * 4, s.t * 4 + 4.5, "#ffd84a", 12); group({ x: cx + 80, y: -260, r: s.t * 230 }, () => poly([[-18, -18], [22, 0], [-18, 18]], "#ffd84a", 3)); }
    } },
    // 13 the distance was measured in a straight line from the start
    { theme: "wood", place: "room", cam: [[0, 1.3], [20, 1.35]], sfx: [["snap", "reta"], ["thunk", "largada"]], draw(s) {
      rect(-380, -880, 760, 520, "#fdf6e6", 14, 6);
      group({ x: -270, y: -600 }, () => { rect(-12, -80, 24, 160, "#7a4f30", 3); text("LARGADA", 30, -115, 46, INK, 240); });
      const loops = []; for (let i = 0; i <= 120; i++) { const q = i / 120; loops.push([-270 + q * 300 + Math.cos(q * 25) * 100, -600 + Math.sin(q * 25) * 100]); }
      const n = Math.max(2, Math.floor(loops.length * s.ramp(0, 2))); line(loops.slice(0, n), "#3f66ad", 6);
      if (s.after("reta")) { const u = s.ramp("reta", 0.6); line([[-270, -600], [lerp(-270, 30, u), -600]], "#c8302c", 14); }
      if (s.after("largada")) group({ x: 200, y: -440, s: s.pop("largada") }, () => { rect(-140, -40, 280, 80, "#ffd84a", 10); text("SÓ ISSO?", 0, 3, 46, INK, 250); });
      judge({ x: 300, h: 270, flip: true, face: "smug", arms: ["down", "point"] });
    } },
    // 14 result: only bronze
    { theme: "golden", place: "road", cam: [[0, 1.2], [60, 1.3]], sfx: [["ting", "Resultado"], ["sting", "bronze"]], draw(s) {
      rect(-110, -200, 220, 200, "#fdf6e6", 6); text("1", 0, -100, 70, INK);
      rect(-330, -140, 220, 140, "#e9e3d3", 6); text("2", -220, -70, 60, INK);
      rect(110, -90, 220, 90, "#e0d2b8", 6); text("3", 220, -45, 54, INK);
      frog({ x: 0, y: -200, h: 280, face: "laugh", arms: ["cheer", "cheer"] }); medal(0, -290, 0.8, "#f2c53d", "1");
      frog({ x: -220, y: -140, h: 270, face: "smile", arms: ["down", "up"], seed: 4, hair: "#5b3a26" }); medal(-220, -225, 0.75, "#c9cdd4", "2");
      lyk({ x: 220, y: -90, h: 290, face: s.after("bronze") ? "sad" : "smile", arms: ["down", "down"] });
      if (s.after("bronze")) medal(220, -185, 0.75 * s.pop("bronze"), "#c07a3a", "3");
    } },
    // 15 punchline: swam a lot, barely left the start
    { theme: "night", place: "sea", cam: [[-40, 1.25], [-20, 1.3]], shake: ["lugar"], sfx: [["whoosh", "Nadou"], ["thunk", "lugar"]], draw(s) {
      under(s.t);
      rect(-312, -880, 24, 880, "#7a4f30", 3); group({ x: -300, y: -760 }, () => { rect(-110, -36, 220, 72, "#fdf6e6", 8); text("LARGADA", 0, 3, 38, INK, 190); });
      const stopIt = s.after("lugar"), q = stopIt ? s.at("lugar") * 4 : s.t * 4;
      for (let i = 1; i < 40; i++) { const p = q - i * 0.12; ell(-60 + Math.cos(p) * 190, -430 + Math.sin(p) * 190, 6, 6, "rgba(235,248,255,.6)", 0); }
      swimmer({ x: -60 + Math.cos(q) * 190, y: -430 + Math.sin(q) * 190, s: 0.55, r: q * 57.3 + 90, t: s.t, stroke: 6, mood: stopIt ? "dizzy" : "red", cap: "#7a2230", suit: "#7a2230", moustache: "#b98a3a" });
      if (stopIt) group({ x: 200, y: -780, s: s.pop("lugar") }, () => { rect(-150, -50, 300, 100, "#ffd84a", 12); text("28,5 METROS", 0, 3, 46, INK, 270); });
    } },
  ],
};

/** small current arrow on the water */
function arrow3(x, y, a) { if (a <= 0) return; group({ x, y, a }, () => { line([[-40, 0], [30, 0]], "#e1f3ff", 8); poly([[24, -14], [48, 0], [24, 14]], "#e1f3ff", 0); }); }
