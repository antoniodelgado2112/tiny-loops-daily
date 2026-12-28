import { person, crowd, animal, table, paper, bubble, burst, smoke, steam, confetti, sign, coin, text, rect, ell, line, poly, arc, curve, group, lerp, rnd, shade, INK } from "../../engine/lib.js";

const MAUVE = "#9b4fc0", GOO = "#231d26";
/** William Perkin, 1856: a teenager, dark hair, dark frock coat, white shirt */
const perkin = (o) => person({ coat: "#3a3546", trim: "#f1ede2", pants: "#2f2b3a", hair: "#2d2430", seed: 4, ...o });
/** Queen Victoria, 1858: dark hair, small crown, long mauve gown */
const victoria = (o) => person({ dress: true, coat: MAUVE, trim: "#f2c53d", pants: MAUVE, hair: "#4a3528", hat: ["crown", "#f2c53d"], seed: 9, ...o });

/** glass lab flask (erlenmeyer), base at (x, y) */
const flask = (x, y, s = 1, liquid = "#7ac36a", label = "", fill = 0.35) => group({ x, y, s }, () => {
  poly([[-16, -150], [16, -150], [16, -96], [58, -6], [-58, -6]], "rgba(225,240,250,.55)");
  const top = -6 - 100 * fill, w = 58 - (100 * fill) * 0.42;
  if (liquid) poly([[-w, top], [w, top], [58, -6], [-58, -6]], liquid, 0);
  poly([[-16, -150], [16, -150], [16, -96], [58, -6], [-58, -6]], null);
  rect(-20, -160, 40, 14, "#e8eef2", 4, 3); line([[-34, -30], [-14, -80]], "rgba(255,255,255,.8)", 5);
  if (label) { rect(-48, -84, 96, 34, "#fdf6e6", 4, 3); text(label, 0, -66, 24, INK, 86); }
});
/** old glass bottle with a cork and a paper label */
const bottle = (x, y, s, label, color, r = 0) => group({ x, y, s, r }, () => { rect(-16, -170, 32, 60, color, 6); rect(-50, -120, 100, 170, color, 18); rect(-22, -190, 44, 26, "#7a4f30", 5); rect(-46, -76, 92, 80, "#fdf6e6", 6, 3); text(label, 0, -36, 30, INK, 84); });
const bench = (x, w = 620) => table({ x, w, h: 150, color: "#8a5a34" });
const sparkle = (x, y, s = 1, c = "#ffe27a") => group({ x, y, s }, () => poly([[0, -26], [7, -7], [26, 0], [7, 7], [0, 26], [-7, 7], [-26, 0], [-7, -7]], c, 3));
const sparkles = (x, y, t, n = 5, rad = 80, c) => { for (let i = 0; i < n; i++) { const a = i * 1.256 + t * 1.5, p = 0.6 + 0.4 * Math.sin(t * 6 + i * 2); sparkle(x + Math.cos(a) * rad, y + Math.sin(a) * rad * 0.7, p, c); } };
const bigX = (x, y, u, r = 90) => { if (u <= 0) return; const k = Math.min(1, u); line([[x - r, y - r], [x - r + 2 * r * k, y - r + 2 * r * k]], "#e5483f", 22); if (u > 0.5) line([[x + r, y - r], [x + r - 2 * r * Math.min(1, (u - 0.5) * 2), y - r + 2 * r * Math.min(1, (u - 0.5) * 2)]], "#e5483f", 22); };
const stamp = (str, x, y, u, color = "#c8302c", r = -10, w = 380) => { if (u <= 0) return; group({ x, y, r, s: lerp(2.2, 1, Math.min(1, u * 5)) }, () => { rect(-w / 2, -46, w, 92, "rgba(255,255,255,.75)", 12, 0); rect(-w / 2, -46, w, 92, null, 12, 8); text(str, 0, 4, 50, color, w - 30); }); };
/** mosquito, facing right */
const mosquito = (x, y, s = 1, t = 0, f = "angry") => group({ x, y: y + Math.sin(t * 9) * 10, s }, () => {
  for (const k of [-1, 1]) ell(-6, -34, 34, 14, "rgba(220,235,250,.75)", 3, k * 0.5 + Math.sin(t * 60) * 0.25);
  for (const k of [-24, -4, 16]) line([[k, 8], [k - 14, 50]], INK, 4);
  ell(-36, 0, 40, 15, "#6d6478"); ell(16, -4, 18, 16, "#6d6478"); line([[30, -2], [76, 10]], INK, 4);
  ell(20, -10, 6, 6, "#fff", 2); ell(22, -10, 2.6, 2.6, INK, 0); if (f === "angry") line([[12, -22], [28, -16]], INK, 3); else arc(20, -10, 7, 3.4, 6, INK, 3);
});
/** little lump of coal */
const coal = (x, y, s = 1) => group({ x, y, s }, () => { poly([[-40, 0], [-50, -30], [-20, -56], [20, -50], [48, -24], [40, 0]], "#2b2830"); line([[-18, -40], [6, -30]], "#57525f", 4); });
/** black / purple goo blob that grows with u */
const goo = (x, y, u, color = GOO, t = 0) => { if (u <= 0) return; const p = []; for (let i = 0; i < 12; i++) { const a = Math.PI + (i / 11) * Math.PI, r = (60 + 30 * rnd(i + 2) + 8 * Math.sin(t * 4 + i)) * u; p.push([x + Math.cos(a) * r * 1.5, y + Math.sin(a) * r]); } curve([[x - 90 * u * 1.5, y], ...p, [x + 90 * u * 1.5, y]], INK, 4, color); for (let i = 0; i < 3; i++) { const v = (t * 0.8 + i / 3) % 1; ell(x - 40 + i * 40, y - 70 * u - v * 40, 10 * (1 - v) * u, 10 * (1 - v) * u, color, 3); } };
/** piece of silk hanging from a line, colour mixes from white to c with u */
const silk = (x, y, u, c = MAUVE, t = 0, w = 120) => { const col = u >= 1 ? c : u <= 0 ? "#fbf8f0" : mix("#fbf8f0", c, u); const sw = Math.sin(t * 2 + x) * 12; curve([[x - w / 2, y], [x - w / 2 + sw * 0.4, y + 120], [x - w / 2 + sw, y + 230], [x + w / 2 + sw, y + 220], [x + w / 2 + sw * 0.4, y + 110], [x + w / 2, y]], INK, 4, col); rect(x - w / 2 - 6, y - 10, 12, 22, "#c99a5b", 3, 3); rect(x + w / 2 - 6, y - 10, 12, 22, "#c99a5b", 3, 3); };
const mix = (a, b, u) => { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), c = (s) => Math.round(lerp((A >> s) & 255, (B >> s) & 255, u)).toString(16).padStart(2, "0"); return "#" + c(16) + c(8) + c(0); };
/** sea snail with a spiral shell, facing right */
const snail = (x, y, s = 1, shell = "#d89a6a", f = "smile") => group({ x, y, s }, () => {
  curve([[-60, 0], [-50, -16], [40, -16], [62, -30], [74, -18], [70, 0]], INK, 4, "#c9b9a8");
  line([[62, -28], [70, -56]], INK, 4); line([[70, -26], [84, -50]], INK, 4); ell(70, -58, 5, 5, INK, 0); ell(84, -52, 5, 5, INK, 0);
  ell(-6, -48, 46, 44, shell); arc(-6, -48, 30, 0, 5.2, shade(shell, 0.7), 5); arc(-2, -46, 15, 0, 5.2, shade(shell, 0.7), 5);
  if (f === "shock") ell(52, -8, 5, 7, "#7a1f35", 2);
});
/** brick factory with a chimney */
const factory = (x, s = 1, t = 0, u = 1) => group({ x, s, sy: u }, () => {
  rect(110, -470, 70, 340, "#9a4a35", 4); rect(102, -490, 86, 30, "#7a3a2a", 4);
  rect(-170, -260, 340, 260, "#b85b3f", 6); poly([[-170, -260], [-90, -330], [-10, -260]], "#8a4433"); poly([[-10, -260], [70, -330], [150, -260]], "#8a4433");
  for (const k of [-120, -40, 40]) rect(k, -200, 56, 64, "#ffd98a", 4, 3);
  rect(-150, -110, 300, 60, "#fdf6e6", 6, 3); text("CORANTES", 0, -80, 40, MAUVE, 280);
  for (let i = 0; i < 3; i++) { const v = (t * 0.35 + i / 3) % 1; ell(145 + v * 60, -500 - v * 200, 30 + v * 50, 30 + v * 50, `rgba(155,79,192,${0.7 * (1 - v)})`, 0); }
});
/** cloud-shaped thought bubble */
const thought = (x, y, s, fn) => group({ x, y, s }, () => { for (const [a, b, r] of [[-110, 0, 80], [0, -40, 100], [110, 0, 80], [0, 50, 90], [-60, 60, 60], [70, 60, 60]]) ell(a, b, r, r * 0.8, "#fff", 0); curve([[-170, 0], [-130, -70], [-40, -120], [60, -120], [150, -60], [180, 20], [120, 100], [0, 120], [-120, 100]], INK, 4); ell(-150, 150, 22, 18, "#fff", 4); ell(-190, 200, 13, 11, "#fff", 4); fn?.(); });
const window1856 = (x = -430, y = -820) => { rect(x, y, 240, 290, "#a9cfe0", 6); line([[x + 120, y], [x + 120, y + 290]], "#7a4f30", 10); line([[x, y + 145], [x + 240, y + 145]], "#7a4f30", 10); };
const bed = (x, s = 1) => group({ x, s }, () => { rect(-170, -200, 26, 200, "#7a4f30", 3); rect(150, -150, 22, 150, "#7a4f30", 3); rect(-160, -110, 330, 60, "#e9dcc0", 10); ell(-110, -128, 54, 26, "#fdf6e6"); });
const g2 = () => { line([[55, -178], [67, -174]], INK, 3); line([[78, -174], [90, -178]], INK, 3); arc(72, -146, 9, 3.6, 5.8, INK, 3); ell(58, -158, 8, 5, "rgba(240,100,90,.5)", 0); };
const bell = (x, y, s, r) => group({ x, y, s, r }, () => { curve([[-50, 0], [-40, -60], [-24, -96], [24, -96], [40, -60], [50, 0]], INK, 4, "#f2c53d"); ell(0, 6, 14, 12, "#d6a23a"); });

export default {
  hook: "REMÉDIO VIROU ROXO",
  music: { bpm: 114, key: 47 },
  scenes: [
    // 1 hook: the failed medicine bottle beside the queen in a mauve gown
    { theme: "golden", place: "room", cam: [[20, 1.3], [20, 1.4]], sfx: [["thunk", "errado"], ["ting", "rainha"], ["sting", "roxo"]], draw(s) {
      victoria({ x: -190, h: 470, face: s.after("roxo") ? "laugh" : "smug", arms: ["hip", s.after("rainha") ? "cheer" : "hold"], jump: s.hop("rainha", 40) });
      sparkles(-190, -300, s.t, 5, 150, "#e9c8ff");
      bottle(230, -10, 1.45, "QUININA", "#c9a36a", lerp(0, -10, s.ramp("vestiu", 0.6)));
      bigX(230, -180, s.once("errado", 0.5), 110);
      // purple drips from the bottle onto the floor towards her gown
      ell(lerp(150, 20, s.ramp(0, 2.4)), 0, lerp(60, 180, s.ramp(0, 2.4)), 16, MAUVE, 3);
      if (s.after("roxo")) burst(-190, -420, s.once("roxo", 0.5), 0.6, "#e9c8ff");
    } },
    // 2 the question: it was a teenager's mistake
    { theme: "purple", place: "room", cam: [[0, 1.6], [-20, 1.72]], shake: ["errou"], sfx: [["crash", "errou"], ["ting", "dezoito"]], draw(s) {
      const e = s.after("errou");
      perkin({ x: -150, h: 430, face: e ? "scared" : "smug", look: 0.8, arms: [e ? "up" : "down", e ? "up" : "hold"], jump: s.hop("garoto", 30) });
      flask(170, 0, 1.4, e ? GOO : "#7ac36a", "", 0.4);
      if (e) smoke(170, -230, (s.since("errou") * 0.7) % 1, 0.7, "60,50,70");
      group({ x: 160, y: -470, s: s.pop("dezoito"), r: 6 }, () => { ell(0, 0, 120, 120, "#ffd84a", 6); text("18", 0, -14, 100, INK); text("ANOS", 0, 62, 40, INK, 160); });
    } },
    // 3 a lab at home: flasks on the family table, the cat is not amused
    { theme: "wood", place: "room", cam: [[-40, 1.3], [40, 1.35]], sfx: [["ting", "laboratório"], ["laugh_hits", "casa"]], draw(s) {
      window1856(-450, -800);
      group({ x: 220, y: -720, r: 2 }, () => { rect(-140, -70, 280, 140, "#fdf6e6", 8, 6); text("LAR DOCE LAR", 0, 4, 40, "#c8302c", 240); });
      table({ x: 90, w: 460, h: 160, color: "#a8713f" });
      for (const [i, c] of [[0, "#7ac36a"], [1, "#e0a23a"], [2, "#4fa3e3"]]) flask(-30 + i * 120, -172, 0.85 * s.pop(s.at("laboratório") + i * 0.15), c);
      if (s.after("química")) steam(90, -350, 0.9);
      perkin({ x: -260, h: 340, face: "smile", arms: ["down", "point"] });
      animal({ kind: "cat", x: 300, s: 0.9, flip: true, face: s.after("casa") ? "shock" : "smile", jump: s.hop("casa", 90) });
    } },
    // 4 the goal: quinine against malaria (and a mosquito)
    { theme: "teal", cam: [[0, 1.25], [20, 1.3]], sfx: [["ting", "quinina"], ["whoosh", "malária"]], draw(s) {
      perkin({ x: -250, h: 340, face: s.after("malária") ? "angry" : "smile", look: 0.8, arms: ["down", s.after("malária") ? "point" : "hip"] });
      thought(60, -480, s.pop("fabricar") * 0.95, () => { bottle(0, 40, s.pop("quinina") * 0.85, "QUININA", "#c9a36a"); });
      mosquito(lerp(700, 250, s.ramp("malária", 0.7)), -200, 1.5, s.t);
    } },
    // 5 coal liquid -> black goo
    { theme: "lab", place: "room", cam: [[20, 1.45], [20, 1.55]], shake: ["preta"], sfx: [["thunk", "carvão"], ["splash", "gosma"]], draw(s) {
      bench(150, 600);
      coal(-20, -162, 1.1 * s.pop("carvão"));
      const pour = s.ramp("carvão", 0.8), black = s.after("gosma");
      bottle(330, -172 - 60 * pour, 0.9, "CARVÃO", "#3a3a44", -60 * pour);
      if (pour > 0.9 && !black) line([[260, -330], [160, -300]], GOO, 10);
      flask(150, -162, 1.2, black ? GOO : "#d9d2c2", "", black ? 0.9 : 0.35);
      goo(150, -340, s.ramp("gosma", 0.6), GOO, s.t);
      perkin({ x: -220, h: 360, face: s.after("preta") ? "shock" : "neutral", arms: ["down", s.after("preta") ? "up" : "hold"] });
    } },
    // 6 alcohol turns the goo purple
    { theme: "purple", place: "room", cam: [[-30, 1.6], [-40, 1.7]], flash: "roxa", sfx: [["splash", "álcool"], ["sting", "roxa"]], draw(s) {
      const pr = s.ramp("roxa", 0.5), c = mix(GOO, MAUVE, pr);
      bench(10, 460);
      ell(10, -170, 170, 24, "#e8eef2", 4); // basin
      goo(10, -180, 0.8, c, s.t);
      bottle(210, -260, s.pop("álcool") * 0.8, "ÁLCOOL", "#bfe3f0", -45);
      if (s.after("álcool")) for (let i = 0; i < 3; i++) { const v = (s.since("álcool") * 1.6 + i / 3) % 1; ell(lerp(120, 0, v), lerp(-300, -220, v), 8, 11, "rgba(150,210,240,.9)", 2); }
      perkin({ x: -250, h: 340, face: s.after("roxa") ? "laugh" : "neutral", arms: ["down", 60 + 20 * Math.sin(s.t * 8)], hold: () => rect(-26, -14, 52, 30, c, 6, 3) });
      if (s.after("roxa")) sparkles(10, -330, s.t, 6, 150, "#e9c8ff");
    } },
    // 7 the purple really dyes silk
    { theme: "day", cam: [[0, 1.25], [30, 1.3]], sfx: [["splash", "tingia"], ["ting", "seda"], ["ting", "verdade"]], draw(s) {
      line([[-470, -620], [470, -600]], "#5f3d22", 5);
      for (const k of [-1, 1]) rect(k * 470 - 8, -620, 16, 620, "#7a4f30", 2);
      for (let i = 0; i < 4; i++) silk(-300 + i * 200, -610, s.ramp(s.at("seda") + i * 0.25, 0.4), MAUVE, s.t);
      group({ x: 250, y: 0 }, () => { curve([[-90, 0], [-100, -110], [100, -110], [90, 0]], INK, 4, "#9a6238"); ell(0, -110, 100, 20, MAUVE, 4); });
      perkin({ x: lerp(-60, 60, s.u), h: 300, face: s.after("verdade") ? "laugh" : "smile", arms: [s.after("verdade") ? "cheer" : "down", s.after("tingia") ? "point" : "down"] });
      if (s.after("verdade")) burst(-300, -500, s.once("verdade", 0.5), 0.4, "#e9c8ff");
    } },
    // 8 before: purple came from thousands of crushed snails
    { theme: "teal", place: "shore", cam: [[-120, 1.3], [-80, 1.4]], shake: ["esmagados"], sfx: [["leaves", "milhares"], ["crash", "esmagados"]], draw(s) {
      const n = Math.floor(3 + 22 * s.ramp("milhares", 1.0));
      for (let i = 0; i < n; i++) { const row = Math.floor(i / 6), col = i % 6; snail(-430 + col * 70 + row * 30 + rnd(i) * 20, -row * 55, 0.65, ["#d89a6a", "#c97a5a", "#e0b080"][i % 3], s.after("esmagados") ? "shock" : "smile"); }
      const hit = s.ramp(s.at("esmagados") - 0.25, 0.25);
      group({ x: -180, y: lerp(-620, -260, hit), r: lerp(-30, 0, hit) }, () => { rect(-14, -260, 28, 260, "#8a6236", 6); rect(-90, -40, 180, 90, "#6d6478", 10); });
      if (s.after("esmagados")) { burst(-180, -200, s.once("esmagados", 0.4), 0.6, MAUVE); ell(-180, 0, 120, 14, MAUVE, 3); }
      group({ x: 170, y: 0 }, () => { rect(-30, -130, 60, 130, "rgba(225,240,250,.6)", 14); rect(-26, -30, 52, 26, MAUVE, 10, 0); rect(-20, -150, 40, 24, "#7a4f30", 5); });
      group({ x: 170, y: -260, s: s.pop("roxo") }, () => bubble("SÓ ISSO?", { x: 0, y: 0, w: 260, size: 44 }));
    } },
    // 9 only kings and the rich could pay
    { theme: "dusk", place: "room", cam: [[0, 1.2], [0, 1.28]], sfx: [["ting", "reis"], ["ting", "ricos"], ["thunk", "pagar"]], draw(s) {
      group({ x: -300, s: s.pop("reis") }, () => person({ x: 0, h: 330, coat: MAUVE, trim: "#f2c53d", hat: ["crown", "#f2c53d"], beard: "#9a9590", hair: "#9a9590", face: "smug" }));
      group({ x: -60, s: s.pop("ricos") }, () => person({ x: 0, h: 310, coat: MAUVE, trim: "#f1ede2", hat: ["tophat", "#2a2530"], moustache: "#5a3b26", face: "smug", arms: ["hip", "hold"], hold: () => coin({ s: 0.7 }) }));
      person({ x: 260, h: 300, flip: true, coat: "#8f8a88", trim: "#6d6478", pants: "#6d6478", face: s.after("pagar") ? "sad" : "neutral", arms: ["down", s.after("pagar") ? "out" : "down"], seed: 12 });
      group({ x: 230, y: -520, r: -6, s: s.pop("pagar") }, () => { rect(-170, -50, 340, 100, "#fdf6e6", 10, 5); text("CARÍSSIMO", 0, 4, 50, "#c8302c", 300); });
    } },
    // 10 patent, then a factory
    { theme: "day", cam: [[-100, 1.25], [100, 1.25]], sfx: [["thunk", "patenteou"], ["rumble", "fábrica"]], draw(s) {
      perkin({ x: -230, h: 320, face: "laugh", arms: ["down", "point"] });
      group({ x: -40, y: -330, s: s.pop("patenteou") * 0.9 }, () => { paper({ y: 130, w: 220, h: 260, lines: ["PATENTE", "~~~~", "~~~~"] }); ell(60, 80, 30, 30, "#c8302c", 3); });
      if (s.after("cor")) ell(-40, -290, 34, 18, MAUVE, 3);
      factory(220, 0.95, s.t, Math.max(0.01, s.ramp("fábrica", 0.5)));
    } },
    // 11 Queen Victoria wears it to a wedding, everyone copies
    { theme: "golden", place: "room", cam: [[0, 1.2], [0, 1.28]], sfx: [["ting", "Vitória"], ["sting", "roxo"], ["laugh_hits", "casamento"]], draw(s) {
      crowd(4, { x: 0, w: 760, h: 230, dress: true, long: true, coat: s.after("roxo") ? MAUVE : undefined, face: s.after("roxo") ? "laugh" : "smile" });
      victoria({ x: -220, h: 380, face: "smug", arms: ["hip", "down"], jump: s.hop("Vitória", 50) });
      person({ x: 210, h: 360, dress: true, long: true, coat: "#fbf8f0", trim: "#f2c53d", hair: "#b9772f", hat: ["bow", "#fbf8f0"], face: "smile", flip: true, seed: 6 });
      if (s.after("casamento")) { confetti(s.since("casamento"), 50); bell(0, -560, 0.9, Math.sin(s.t * 8) * 18); }
    } },
    // 12 punchline: the malaria medicine never came
    { theme: "night", place: "room", cam: [[0, 1.4], [0, 1.5]], shake: ["Nunca"], sfx: [["whoosh", "malária"], ["thunk", "Nunca"]], draw(s) {
      bed(180, 1.05);
      // sick man lying in bed: head on the pillow, blanket up to the chin, shivering
      group({ x: Math.sin(s.t * 30) * 2 }, () => { curve([[90, -118], [110, -175], [200, -185], [330, -170], [345, -118]], INK, 4, "#7a9ac8");
        ell(70, -170, 40, 42, "#f3c39a"); g2(); });
      for (let i = 0; i < 2; i++) { const v = (s.t * 0.9 + i / 2) % 1; ell(30 - i * 10, -200 + v * 50, 6, 9, `rgba(120,190,240,${1 - v})`, 2); }
      mosquito(lerp(-50, 140, (Math.sin(s.t * 1.5) + 1) / 2), -330, 1.2, s.t, s.after("Nunca") ? "laugh" : "angry");
      perkin({ x: -250, h: 320, face: s.after("Nunca") ? "scared" : "neutral", arms: s.after("Nunca") ? [120, 120] : ["down", "hold"], hold: s.after("Nunca") ? null : () => rect(-30, -20, 60, 40, MAUVE, 6, 3) });
      if (s.after("Nunca")) { bottle(-60, -10, 0.85, "QUININA", "rgba(225,240,250,.55)"); bigX(-60, -125, s.once("Nunca", 0.5), 80); }
    } },
  ],
};
