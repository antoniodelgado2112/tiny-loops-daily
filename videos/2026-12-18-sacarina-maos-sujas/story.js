import { person, table, paper, bubble, burst, smoke, steam, confetti, text, rect, ell, line, poly, arc, curve, group, lerp, rnd, shade, INK } from "../../engine/lib.js";

const SUGAR = "#ffe27a";
/** Constantin Fahlberg, 1879: dark hair, moustache, white lab apron over a brown coat */
const fahlberg = (o) => person({ coat: "#f1ede2", trim: "#8a5a34", pants: "#4a3a30", hair: "#2d2430", moustache: "#2d2430", seed: 3, ...o });
/** Ira Remsen: grey hair and beard, dark professor coat */
const remsen = (o) => person({ coat: "#2f2f40", trim: "#e9e4d8", pants: "#3a3546", hair: "#9a9590", beard: "#a8a39d", seed: 7, ...o });
/** Harvey Wiley, government chemist: grey hair, bow tie colour trim */
const wiley = (o) => person({ coat: "#4a4f5e", trim: "#c8302c", pants: "#33304a", hair: "#8f8a88", seed: 11, ...o });
/** Theodore Roosevelt: big moustache, little round glasses */
const teddy = (o) => { const h = o.h ?? 300, k = h / 200, x = o.x ?? 0, y = o.y ?? 0;
  person({ coat: "#5a4632", trim: "#e9e4d8", pants: "#3a3040", hair: "#7a5a3a", moustache: "#6a4a2a", seed: 13, ...o });
  if (!o.r) group({ x, y, s: k, flip: o.flip }, () => { for (const d of [-14, 14]) ell(d + (o.look ?? 0.6) * 11, -142, 13, 13, null, 3); line([[-1 + (o.look ?? 0.6) * 11, -142], [1 + (o.look ?? 0.6) * 11, -142]], INK, 3); }); };

/** glass lab flask (erlenmeyer), base at (x, y) */
const flask = (x, y, s = 1, liquid = "#7ac36a", label = "") => group({ x, y, s }, () => {
  poly([[-16, -150], [16, -150], [16, -96], [58, -6], [-58, -6]], "rgba(225,240,250,.55)");
  poly([[-38, -50], [38, -50], [58, -6], [-58, -6]], liquid, 0);
  poly([[-16, -150], [16, -150], [16, -96], [58, -6], [-58, -6]], null);
  rect(-20, -160, 40, 14, "#e8eef2", 4, 3); line([[-30, -40], [-12, -84]], "rgba(255,255,255,.8)", 5);
  if (label) { rect(-46, -84, 92, 34, "#fdf6e6", 4, 3); text(label, 0, -66, 24, INK, 84); }
});
/** test tube in a little rack */
const tube = (x, y, c) => { rect(x - 11, y - 110, 22, 110, "rgba(225,240,250,.6)", 11, 3); rect(x - 9, y - 50, 18, 46, c, 9, 0); };
const bench = (x, w = 620) => { table({ x, w, h: 150, color: "#8a5a34" }); };
const sparkle = (x, y, s = 1, c = SUGAR) => group({ x, y, s, r: 0 }, () => poly([[0, -26], [7, -7], [26, 0], [7, 7], [0, 26], [-7, 7], [-26, 0], [-7, -7]], c, 3));
const sparkles = (x, y, t, n = 5, rad = 80) => { for (let i = 0; i < n; i++) { const a = i * 1.256 + t * 1.5, p = 0.6 + 0.4 * Math.sin(t * 6 + i * 2); sparkle(x + Math.cos(a) * rad, y + Math.sin(a) * rad * 0.7, p); } };
const roll = (x, y, s = 1) => group({ x, y, s }, () => { ell(0, 0, 56, 34, "#d99a4e"); for (const k of [-20, 0, 20]) arc(k, -6, 18, 3.6, 5.6, "#9a5f2a", 4); });
const plate = (x, y) => ell(x, y, 110, 20, "#fbf8f0", 4);
/** sack of sugar */
const sack = (x, y, s = 1) => group({ x, y, s }, () => { curve([[-80, 0], [-96, -120], [-60, -210], [-20, -230], [20, -230], [60, -210], [96, -120], [80, 0]], INK, 4, "#e9dcc0"); line([[-30, -224], [30, -224]], "#8a6236", 8); text("AÇÚCAR", 0, -100, 40, "#8a5a14", 150); });
/** balance scale: tilt in degrees (positive = right pan down) */
const scale = (x, tilt, left, right) => group({ x }, () => { rect(-12, -420, 24, 420, "#a8713f", 4); rect(-90, -20, 180, 24, "#8a5a34", 6);
  group({ y: -420, r: tilt }, () => { rect(-300, -10, 600, 20, "#c99a5b", 8); for (const k of [-1, 1]) { const px = k * 280, dy = k * Math.sin(tilt * Math.PI / 180) * 280; group({ x: px, y: 0, r: -tilt }, () => { line([[-70, 120], [0, 0], [70, 120]], INK, 4); ell(0, 124, 90, 16, "#d6b25a"); (k < 0 ? left : right)?.(); }); } });
  ell(0, -420, 22, 22, "#d6b25a"); });
const stamp = (str, x, y, u, color = "#c8302c", r = -10, w = 420) => { if (u <= 0) return; group({ x, y, r, s: lerp(2.2, 1, Math.min(1, u * 5)) }, () => { rect(-w / 2, -50, w, 100, "rgba(255,255,255,.7)", 12, 0); rect(-w / 2, -50, w, 100, null, 12, 8); text(str, 0, 4, 54, color, w - 30); }); };
const cup = (x, y, s = 1) => group({ x, y, s }, () => { rect(-44, -80, 88, 80, "#fbf8f0", 14); arc(48, -44, 22, -1.4, 1.4, INK, 8); ell(0, -80, 44, 10, "#6b3f22", 3); });
const gavel = (x, y, r = 0) => group({ x, y, r }, () => { line([[0, 0], [0, 130]], "#7a4f30", 12); rect(-50, -26, 100, 52, "#8a5a34", 10); });
const window1879 = () => { rect(-560, -820, 260, 300, "#a9cfe0", 6); line([[-430, -820], [-430, -520]], "#7a4f30", 10); line([[-560, -670], [-300, -670]], "#7a4f30", 10); };

export default {
  hook: "ADOÇANTE DE MÃO SUJA",
  music: { bpm: 116, key: 48 },
  scenes: [
    // 1 hook: a chemist licking his dirty, sweet fingers in the lab
    { theme: "lab", place: "room", cam: [[30, 1.45], [30, 1.55]], sfx: [["ting", "adoçante"], ["sting", "mãos"]], draw(s) {
      bench(250, 420);
      flask(150, -150, 1.0, "#7ac36a"); flask(290, -150, 0.9, "#e0a23a"); for (const [i, c] of [[0, "#d8392f"], [1, "#4fa3e3"]]) tube(380 + i * 34, -150, c);
      const big = s.after("mãos");
      fahlberg({ x: -120, h: 500, face: "laugh", arms: ["down", 152 + 6 * Math.sin(s.t * 8)], hold: () => { ell(0, 0, 13, 13, "#7ac36a", 0); } });
      // green, sweet finger at the mouth + sugar sparkles
      sparkles(-100, -420, s.t, 5, 90 + 30 * s.pop("adoçante"));
      group({ x: -100, y: -520, s: s.pop("mãos") }, () => { rect(-130, -40, 260, 80, "#fdf6e6", 14); text("DOCE!", 0, 4, 50, "#4f9a48", 230); });
      if (big) burst(-100, -400, s.once("mãos", 0.5), 0.4, SUGAR);
    } },
    // 2 the question: what he did next was worse
    { theme: "purple", place: "room", cam: [[0, 1.6], [-20, 1.75]], shake: ["pior"], sfx: [["sting", "pior"]], draw(s) {
      fahlberg({ x: 170, h: 420, flip: true, face: s.after("pior") ? "shock" : "smug", look: 0.8, arms: ["down", s.after("depois") ? "point" : "down"] });
      for (let i = 0; i < 4; i++) flask(-350 + i * 80, -200 + s.hop(s.at("depois") + i * 0.12, 30), 0.75, ["#7ac36a", "#d8392f", "#4fa3e3", "#e0a23a"][i]);
      bench(-230, 360);
      if (s.after("pior")) group({ x: -230, y: -480, s: s.pop("pior") }, () => text("?!", 0, 0, 150, "#ffd84a"));
    } },
    // 3 dinner: the bread is sweet
    { theme: "wood", place: "room", cam: [[20, 1.4], [20, 1.5]], sfx: [["thunk", "jantar"], ["ting", "doce"]], draw(s) {
      window1879();
      table({ x: 20, w: 520, h: 170, color: "#a8713f" }); rect(-240, -186, 520, 20, "#f4efe6", 4, 3);
      person({ x: 340, h: 330, dress: true, long: true, coat: "#7a53a8", trim: "#e8c45a", hair: "#b9772f", face: s.after("doce") ? "neutral" : "smile", flip: true, arms: ["down", "down"], seed: 4 });
      plate(20, -196); steam(120, -260, 0.7); cup(130, -190, 0.7);
      const bite = s.after("pão");
      fahlberg({ x: -260, h: 340, face: s.after("doce") ? "shock" : "talk", arms: ["down", bite ? 120 : "hold"], hold: bite ? () => roll(10, -10, 0.8) : null });
      if (!bite) roll(20, -226, s.pop("jantar"));
      if (s.after("doce")) { group({ x: -150, y: -560, s: s.pop("doce") }, () => bubble("DOCE?!", { x: 0, y: 0, w: 280 })); sparkles(-170, -440, s.t, 4, 60); }
    } },
    // 4 close-up: the sweetness is on his dirty fingers
    { theme: "teal", place: "room", cam: [[0, 1.2], [0, 1.3]], sfx: [["whoosh", "dedos"], ["ting", "laboratório"]], draw(s) {
      group({ x: -60, y: -340, s: 1.45 + 0.15 * s.ramp("dedos", 0.5) }, () => { // a giant hand
        rect(-110, -40, 220, 200, "#f3c39a", 50); for (let i = 0; i < 4; i++) { rect(-110 + i * 56, -190, 50, 170, "#f3c39a", 25); ell(-85 + i * 56, -170, 18, 16, s.after("dedos") ? "#7ac36a" : "#f3c39a", 3); }
        rect(110, -10, 70, 140, "#f3c39a", 30);
        if (s.after("dedos")) for (let i = 0; i < 4; i++) sparkle(-85 + i * 56, -230 - Math.sin(s.t * 5 + i) * 10, 0.6 * s.pop("dedos"));
      });
      const u = s.pop("laboratório");
      group({ x: 330, y: -80, s: u }, () => { flask(0, 0, 1.3, "#7ac36a"); });
    } },
    // 5 he runs back and tastes every flask
    { theme: "lab", place: "room", cam: [[-60, 1.25], [110, 1.4]], sfx: [["whoosh", "correndo"], ["ting", "provou"], ["ting", "frasco"], ["ting", "bancada"]], draw(s) {
      bench(250, 620);
      const C = ["#d8392f", "#4fa3e3", "#e0a23a", "#7ac36a"], tasting = s.after("provou");
      const k = tasting ? Math.min(3, Math.floor(s.since("provou") / 0.45)) : -1;
      C.forEach((c, i) => { if (i !== k) flask(40 + i * 130, -150, 0.85, c); });
      const fx = tasting ? lerp(-120, 0 + k * 40, 1) : lerp(-330, -120, s.ramp("correndo", 0.8));
      fahlberg({ x: fx, h: 360, walk: tasting ? false : 3.2, face: tasting ? (k % 2 ? "shock" : "sad") : "scared", arms: ["down", tasting ? 140 : "down"], hold: tasting ? () => group({ y: 30, r: 180 }, () => flask(0, 0, 0.6, C[k])) : null, jump: tasting ? s.hop(s.at("provou") + k * 0.45, 22) : 0 });
    } },
    // 6 saccharin: a pinch outweighs a sack of sugar
    { theme: "golden", place: "room", cam: [[0, 1.2], [0, 1.3]], shake: ["centenas"], sfx: [["sting", "sacarina"], ["thunk", "centenas"]], draw(s) {
      const tilt = -14 * s.ramp("centenas", 0.5);
      scale(0, tilt, () => { if (s.after("sacarina")) { ell(0, 110, 22, 12, "#fff", 3); sparkle(0, 70, 0.6 * s.pop("sacarina")); } }, () => sack(0, 116, 1.0 * s.pop(s.at("açúcar") - 0.6)));
      group({ x: -220, y: -600, s: s.pop("sacarina") }, () => { rect(-150, -45, 300, 90, "#fdf6e6", 12); text("SACARINA", 0, 4, 52, "#c8302c", 270); });
      if (s.after("centenas")) group({ x: 230, y: -760, s: s.pop("centenas") }, () => text("×300", 0, 0, 96, "#ffd84a"));
    } },
    // 7 the patent with only his name; the boss is furious
    { theme: "wood", place: "room", cam: [[0, 1.35], [0, 1.45]], shake: ["Remsen"], sfx: [["thunk", "patenteou"], ["sting", "Remsen"]], draw(s) {
      fahlberg({ x: -250, h: 380, face: "smug", arms: ["down", "hold"] });
      group({ x: -30, y: -170, s: s.pop("patenteou") }, () => paper({ w: 260, h: 320, lines: ["PATENTE", "FAHLBERG", "(só ele)"] }));
      const r = s.after("chefe");
      if (r) remsen({ x: 250, h: 390, flip: true, face: s.after("Remsen") ? "angry" : "neutral", arms: ["hip", s.after("Remsen") ? "point" : "hip"], jump: s.hop("Remsen", 30) });
      if (s.after("Remsen")) { smoke(260, -520, (s.since("Remsen") * 0.8) % 1, 0.4, "200,80,70"); group({ x: 220, y: -640, s: s.pop("Remsen") }, () => bubble("E EU?!", { x: 0, y: 0, w: 240, flip: true })); }
    } },
    // 8 the government chemist wants it banned
    { theme: "day", place: "room", cam: [[0, 1.3], [30, 1.4]], sfx: [["ting", "governo"], ["thunk", "proibir"]], draw(s) {
      group({ x: 240, y: 0 }, () => { rect(-14, -560, 28, 560, "#7a4f30", 4); rect(-130, -560, 260, 150, "#fdf6e6", 8); text("GOVERNO", 0, -485, 46, "#3f66ad", 230); });
      wiley({ x: -200, h: 360, face: s.after("proibir") ? "angry" : "neutral", arms: ["down", s.after("proibir") ? "point" : "hold"], hold: s.after("proibir") ? null : () => group({ y: 10 }, () => flask(0, 0, 0.5, "#fff", "")) });
      flask(70, -60 + s.hop("sacarina", 20) * 0, 1.1, "#fff", "SACARINA");
      if (s.after("proibir")) { const u = s.ramp("proibir", 0.3); line([[-10, -260], [lerp(-10, 150, u), lerp(-260, -40, u)]], "#c8302c", 18); line([[150, -260], [lerp(150, -10, u), lerp(-260, -40, u)]], "#c8302c", 18); stamp("PROIBIR!", -60, -620, s.once("proibir", 0.6), "#c8302c", -8, 380); }
    } },
    // 9 but President Roosevelt used it
    { theme: "golden", place: "room", cam: [[0, 1.45], [0, 1.55]], sfx: [["ting", "Roosevelt"], ["ting", "sacarina"]], draw(s) {
      group({ x: 0 }, () => { rect(-300, -620, 600, 70, "#3f66ad", 6, 0); text("CASA BRANCA", 0, -585, 40, "#fff", 560); });
      teddy({ x: -130, h: 420, face: "smile", arms: ["down", "hold"], hold: s.after("sacarina") ? () => group({ y: -10 }, () => flask(0, 0, 0.45, "#fff")) : null, look: 0.6 });
      cup(140, -180, 1.1); table({ x: 140, w: 260, h: 180, color: "#a8713f" });
      if (s.after("sacarina")) { for (let i = 0; i < 3; i++) { const u = (s.since("sacarina") * 1.5 + i / 3) % 1; ell(lerp(20, 140, u), lerp(-330, -270, u), 7, 7, "#fff", 2); } steam(140, -290, 0.8); }
    } },
    // 10 he called anyone who disagreed an idiot
    { theme: "purple", place: "room", cam: [[0, 1.55], [0, 1.65]], shake: ["idiota"], flash: "idiota", sfx: [["crash", "idiota"]], draw(s) {
      teddy({ x: -150, h: 400, face: s.after("idiota") ? "angry" : "talk", arms: ["down", s.after("chamou") ? "point" : "down"], jump: s.hop("idiota", 30) });
      wiley({ x: 200, h: 360, flip: true, face: s.after("idiota") ? "shock" : "neutral", r: s.after("idiota") ? -8 : 0 });
      if (s.after("idiota")) group({ x: -40, y: -600, s: s.pop("idiota") }, () => bubble("IDIOTA!", { x: 0, y: 0, w: 340, size: 60 }));
      if (s.after("mal")) group({ x: 220, y: -520, s: s.pop("mal") }, () => text("!!", 0, 0, 100, "#ffd84a"));
    } },
    // 11 punchline: the judge is Remsen himself
    { theme: "wood", place: "room", cam: [[0, 1.3], [0, 1.4]], shake: ["Remsen"], sfx: [["thunk", "juiz"], ["sting", "Remsen"], ["laugh_hits", "próprio"]], draw(s) {
      rect(-260, -330, 520, 330, "#6b4226", 8); rect(-200, -300, 400, 60, "#8a5a34", 6, 3); text("JUIZ", 0, -268, 40, "#f2c53d", 200);
      const who = s.after("Remsen");
      group({ y: -330 }, () => (who ? remsen : (o) => person({ coat: "#1f1f2a", trim: "#1f1f2a", hair: null, skin: "#3a3448", face: "neutral", ...o }))({ x: 0, h: 300, face: who ? "smug" : "neutral", arms: ["down", 95], hold: () => gavel(10, 0, 60 + 40 * Math.abs(Math.sin(s.t * 4))) }));
      flask(-300, 0, 1.1, "#fff", "SACARINA");
      if (who) { group({ x: 0, y: -700, s: s.pop("Remsen") }, () => { rect(-140, -45, 280, 90, "#fdf6e6", 12); text("REMSEN", 0, 4, 52, "#c8302c", 250); }); sparkles(-300, -230, s.t, 4, 60); }
      burst(0, -700, s.once("Remsen", 0.5), 0.5);
    } },
  ],
};
