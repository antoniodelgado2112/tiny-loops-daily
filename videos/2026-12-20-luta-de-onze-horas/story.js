import { person, crowd, flag, paper, bubble, burst, confetti, zzz, text, rect, ell, line, poly, arc, group, lerp, rnd, shade, INK } from "../../engine/lib.js";

// 1912 Greco-Roman wrestlers: one-piece dark wrestling suits, bare heads, moustaches
const KLEIN = "#2f3550", ASIK = "#7a2f35", JOHAN = "#2f5a8a", AHL = "#3f6a3a", BOH = "#6a4a2a";
const wrestler = (o) => person({ h: 340, trim: o.coat ?? KLEIN, pants: o.coat ?? KLEIN, coat: KLEIN, hair: "#4a3020", ...o });
const klein = (o) => wrestler({ coat: KLEIN, trim: KLEIN, pants: KLEIN, hair: "#2d2430", moustache: "#2d2430", seed: 3, ...o });
const asik = (o) => wrestler({ coat: ASIK, trim: ASIK, pants: ASIK, hair: "#c99a4a", moustache: "#b0823a", seed: 8, ...o });
const johan = (o) => wrestler({ coat: JOHAN, trim: JOHAN, pants: JOHAN, hair: "#d8b060", moustache: "#c09040", seed: 5, ...o });
const ahl = (o) => wrestler({ coat: AHL, trim: AHL, pants: AHL, hair: "#6a4a2a", moustache: "#5a3a20", seed: 11, ...o });
const boh = (o) => wrestler({ coat: BOH, trim: BOH, pants: BOH, hair: "#d8b878", seed: 13, ...o });
/** referee / judge, 1912: dark jacket, white trousers, straw boater */
const judge = (o) => person({ coat: "#2a2a3a", trim: "#e9e4d8", pants: "#eae4d6", hat: ["straw", "#e8d08a"], moustache: "#6a6a6a", hair: "#8a8580", seed: 21, ...o });

/** two wrestlers locked head to head. tired 0..1 makes them sag, sway = push back and forth */
const clinch = (A, B, { x = 0, gap = 120, tired = 0, t = 0, faceA = "angry", faceB = "angry", h = 340 } = {}) => {
  const sway = Math.sin(t * 2.2) * 14, lean = 12 + tired * 10;
  A({ x: x - gap + sway, h, r: lean, face: faceA, arms: ["out", 98], look: 0.8 });
  B({ x: x + gap + sway, h, r: -lean, flip: true, face: faceB, arms: ["out", 98], look: 0.8 });
};
/** canvas wrestling mat on the grass */
const mat = (x = 0, w = 900) => { ell(x, 10, w / 2, 34, "#d8c48e", 4); ell(x, 10, w / 2 - 40, 24, null, 3); };
/** 1912 pocket stopwatch, hands at hours h (0..12) */
const watch = (x, y, s = 1, h = 0, label = "") => group({ x, y, s }, () => {
  rect(-16, -150, 32, 30, "#c9a03a", 6); ell(0, -158, 20, 14, "#c9a03a", 4);
  ell(0, 0, 130, 130, "#d8b04a", 6); ell(0, 0, 108, 108, "#fffaf0", 4);
  for (let i = 0; i < 12; i++) { const a = i * 0.5236; line([[Math.sin(a) * 88, -Math.cos(a) * 88], [Math.sin(a) * 100, -Math.cos(a) * 100]], INK, i % 3 ? 4 : 8); }
  const ah = (h / 12) * 6.283, am = (h % 1) * 6.283;
  line([[0, 0], [Math.sin(ah) * 56, -Math.cos(ah) * 56]], INK, 11); line([[0, 0], [Math.sin(am) * 84, -Math.cos(am) * 84]], "#c8302c", 6); ell(0, 0, 10, 10, INK, 0);
  if (label) { rect(-92, 140, 184, 70, "#2b1636", 14, 0); text(label, 0, 176, 50, "#ffd84a", 170); }
});
const sun = (x, y, s = 1, c = "#ffe27a") => group({ x, y, s }, () => { for (let i = 0; i < 10; i++) { const a = i * 0.628; line([[Math.cos(a) * 80, Math.sin(a) * 80], [Math.cos(a) * 112, Math.sin(a) * 112]], "#ffc93a", 10); } ell(0, 0, 66, 66, c, 4); });
const drops = (x, y, t, n = 3) => { for (let i = 0; i < n; i++) { const u = (t * 1.3 + i / n) % 1; ell(x + (i - 1) * 46, y + u * 90, 9, 13, `rgba(120,190,240,${1 - u})`, 2); } };
/** medal hanging from a ribbon. kind: gold / silver */
const medal = (x, y, s = 1, kind = "gold", r = 0) => group({ x, y, s, r }, () => {
  line([[-26, -80], [0, -14]], "#3f66ad", 12); line([[26, -80], [0, -14]], "#f2f2f2", 12);
  const c = kind === "gold" ? "#f2c53d" : "#c9ced6", d = kind === "gold" ? "#8a5a14" : "#6a707a";
  ell(0, 18, 40, 40, c, 5); ell(0, 18, 28, 28, null, 3); text(kind === "gold" ? "1" : "2", 0, 20, 34, d);
});
/** podium block with a number */
const step = (x, w, h, n) => { rect(x - w / 2, -h, w, h, "#f1e7cf", 6); text(String(n), x, -h / 2, 80, "#c8302c"); };
const swedish = (x, y = 0, pole = 460) => flag({ x, y, pole, w: 210, h: 132, stripes: ["#2f63b0"], emblem: (w, h) => { rect(w * 0.3, 0, h * 0.2, h, "#f2c53d", 0, 0); rect(0, h * 0.4, w, h * 0.2, "#f2c53d", 0, 0); } });
const stamp = (str, x, y, u, r = -10) => { if (u <= 0) return; group({ x, y, r, s: lerp(2, 1, Math.min(1, u * 6)) }, () => { rect(-200, -50, 400, 100, "rgba(255,255,255,.65)", 12, 0); rect(-200, -50, 400, 100, null, 12, 8); text(str, 0, 4, 54, "#c8302c", 370); }); };

export default {
  hook: "11 HORAS AGARRADOS",
  music: { bpm: 112, key: 47 },
  scenes: [
    // 1 hook: two wrestlers locked together, a stopwatch racing through the hours
    { theme: "day", cam: [[0, 1.45], [0, 1.55]], shake: ["agarrados"], sfx: [["ting", "onze"], ["thunk", "agarrados"]], draw(s) {
      mat(0);
      const tired = s.ramp("agarrados", 0.6);
      clinch(klein, asik, { t: s.t, tired, gap: 135, faceA: s.after("horas") ? "sad" : "angry", faceB: s.after("agarrados") ? "scared" : "angry" });
      drops(-80, -440, s.t); drops(90, -440, s.t + 0.4);
      watch(240, -470, 0.6 + 0.12 * s.pop("onze"), s.t * 3.4, s.after("onze") ? "11 h" : "");
    } },
    // 2 teaser: an official holding a gold medal nobody can have
    { theme: "golden", place: "room", cam: [[0, 1.35], [20, 1.45]], sfx: [["sting", "absurdo"]], draw(s) {
      judge({ x: -150, h: 340, face: s.after("absurdo") ? "shock" : "neutral", arms: [s.after("absurdo") ? 165 : 10, "hold"], hold: () => medal(0, 30, 1.2, "gold", Math.sin(s.t * 3) * 10) });
      group({ x: 170, y: -560, s: s.pop("absurdo") * 1.2, r: 8 }, () => text("?", 0, 0, 260, "#ffd84a"));
      group({ x: 140, y: -300, s: s.pop("isso") * 0.8 }, () => { ell(0, 0, 90, 90, "#c9ced6", 5); text("2", 0, 4, 80, "#6a707a"); ell(150, 40, 70, 70, "#c9ced6", 5); text("2", 150, 44, 60, "#6a707a"); });
    } },
    // 3 Stockholm 1912: the stadium, the Swedish flag, the mat
    { theme: "teal", cam: [[-30, 1.22], [30, 1.3]], sfx: [["whoosh", "estocolmo"], ["ting", "doze"], ["thunk", "grecoromana"]], draw(s) {
      group({ y: 0 }, () => { rect(-560, -360, 1120, 200, "#c9a27a", 10); for (let i = 0; i < 9; i++) rect(-520 + i * 120, -330, 60, 80, "#7a4f30", 30, 3); for (let i = 0; i < 8; i++) poly([[-500 + i * 130, -360], [-440 + i * 130, -430], [-380 + i * 130, -360]], "#9a3a30"); });
      crowd(7, { x: 0, w: 900, h: 150, y: -160, face: "smile", arms: ["down", "down"] });
      swedish(-360, -160, 360);
      group({ x: 230, y: -640, s: s.pop("doze") }, () => { rect(-180, -70, 360, 140, "#fdf6e6", 14); text("ESTOCOLMO 1912", 0, 2, 54, INK, 330); });
      mat(0, 700);
      const g2 = s.pop("grecoromana");
      if (g2 > 0) group({ s: g2 }, () => clinch(klein, asik, { gap: 120, t: s.t, h: 310, faceA: "smile", faceB: "smile" }));
    } },
    // 4 the rule: no time limit, the judges kept ordering more rounds
    { theme: "olive", cam: [[0, 1.3], [0, 1.4]], shake: ["mandavam"], sfx: [["ting", "limite"], ["thunk", "mandavam"], ["whoosh", "mais"]], draw(s) {
      mat(90, 720);
      judge({ x: -290, h: 330, face: s.after("mandavam") ? "angry" : "talk", arms: ["down", s.after("mandavam") ? "point" : "down"], jump: s.hop("mandavam", 30) });
      group({ x: -200, y: -560, s: s.pop("limite") * 0.9 }, () => { watch(0, 0, 0.75); line([[-110, -110], [110, 110]], "#c8302c", 22); line([[110, -110], [-110, 110]], "#c8302c", 22); });
      const tired = s.ramp(s.at("mais") + 0.3, 0.8);
      clinch(klein, asik, { x: 160, gap: 105, h: 300, t: s.t, tired, faceA: s.after("mais") ? "sad" : "angry", faceB: s.after("mais") ? "sad" : "angry" });
      if (s.after("mais")) drops(160, -400, s.t);
      group({ x: 160, y: -600, s: s.pop("mandavam") }, () => bubble(s.after("lutar") ? "MAIS 30 MIN!" : "CONTINUEM!", { y: 0, w: 380, size: 44 }));
    } },
    // 5 Klein vs Asikainen: name cards pop over each of them
    { theme: "day", cam: [[0, 1.3], [0, 1.38]], sfx: [["whoosh", "klein"], ["whoosh", "asikainen"], ["thunk", "enfrentou"]], draw(s) {
      mat(0, 800);
      const go = s.ramp("enfrentou", 0.4), gap = lerp(230, 120, go);
      if (go < 1) { klein({ x: -gap, face: "angry", arms: ["hip", "hip"], r: 0 }); asik({ x: gap, flip: true, face: "angry", arms: ["hip", "hip"] }); }
      else clinch(klein, asik, { t: s.since("enfrentou"), faceA: "angry", faceB: "angry" });
      group({ x: -190, y: -620, s: s.pop("klein") }, () => { rect(-140, -46, 280, 92, KLEIN, 14); text("KLEIN", 0, 4, 54, "#fff", 250); });
      group({ x: 190, y: -620, s: s.pop("asikainen") }, () => { rect(-170, -46, 340, 92, ASIK, 14); text("ASIKAINEN", 0, 4, 50, "#fff", 310); });
    } },
    // 6 the hours go by: the sun crosses the sky, they sag, Klein finally pins him
    { theme: "dusk", cam: [[0, 1.2], [0, 1.3]], shake: ["venceu"], sfx: [["rumble", "onze"], ["thunk", "venceu"]], draw(s) {
      const k = Math.min(1, s.t / Math.max(0.1, s.at("venceu"))), a = lerp(-2.8, -0.35, k);
      sun(Math.cos(a) * 420, -380 + Math.sin(a) * 340, 0.8, k > 0.6 ? "#ffb06a" : "#ffe27a");
      mat(0, 800);
      if (!s.after("venceu")) { clinch(klein, asik, { t: s.t * 0.6, tired: k, faceA: "sad", faceB: "sad" }); drops(-60, -420, s.t); drops(80, -420, s.t + 0.4); }
      else { const f = s.ramp("venceu", 0.35); asik({ x: -30, y: -40 * f, r: 90 * f, face: "sleep", arms: ["up", "up"] }); klein({ x: -230, face: "laugh", arms: ["cheer", 120], seed: 4 }); burst(120, -60, s.once("venceu", 0.5), 0.6); }
      watch(280, -600, 0.62, k * 11.67, s.after("quarenta") ? "11h40" : `${Math.floor(k * 11)} h`);
    } },
    // 7 Klein, flat out and snoring: the final has to go on without him
    { theme: "golden", place: "room", cam: [[-40, 1.3], [40, 1.4]], shake: ["final"], sfx: [["snore", "exausto"], ["thunk", "final"]], draw(s) {
      group({ x: -60 }, () => { rect(-260, -120, 520, 40, "#e9e4d8", 10); for (const k of [-240, 240]) rect(k - 10, -100, 20, 100, "#7a4f30", 2); });
      klein({ x: 40, y: -160, r: -90, face: "sleep", arms: ["down", "down"] });
      zzz(-180, -330, 1.3);
      judge({ x: 270, flip: true, face: s.after("final") ? "sad" : "neutral", arms: ["down", s.after("exausto") ? "point" : "down"] });
      group({ x: 120, y: -440, s: s.pop("lutar") }, () => paper({ w: 300, h: 150, lines: ["FINAL"], r: 4 }));
      stamp("SEM KLEIN", 140, -380, s.once("final", 1));
    } },
    // 8 the Swede takes the gold without a fight: nobody on the other side of the mat
    { theme: "teal", cam: [[0, 1.25], [0, 1.32]], sfx: [["ting", "ouro"], ["laugh_hits", "lutar"]], draw(s) {
      swedish(-380, 0, 520);
      step(-140, 280, 160, 1);
      johan({ x: -140, y: -160, face: s.after("ouro") ? "laugh" : "smug", arms: s.after("lutar") ? ["cheer", "cheer"] : ["hip", "hip"] });
      if (s.after("ouro")) medal(-140, -305, s.pop("ouro") * 0.8, "gold");
      mat(220, 340);
      group({ x: 220, y: -230, s: s.pop("lutar") }, () => { rect(-120, -46, 240, 92, "#fdf6e6", 14); text("NINGUÉM", 0, 4, 46, "#c8302c", 210); });
      if (s.after("lutar")) confetti(s.since("lutar"), 40);
    } },
    // 9 another final under the moon: nine hours, nobody falls
    { theme: "night", cam: [[0, 1.25], [0, 1.35]], shake: ["empataram"], sfx: [["ting", "nove"], ["thunk", "empataram"]], draw(s) {
      mat(0, 800);
      const e = s.ramp("empataram", 0.5);
      if (!s.after("empataram")) clinch(ahl, boh, { t: s.t, tired: 0.6, faceA: "angry", faceB: "angry" });
      else { ahl({ x: -170, y: 0, r: -16 * e, face: "sleep", arms: [40, 40] }); boh({ x: 170, flip: true, r: 16 * e, face: "sleep", arms: [40, 40] }); }
      watch(300, -600, 0.7 + 0.15 * s.pop("nove"), Math.min(9, s.t * 3), s.after("nove") ? "9 h" : "");
      group({ x: 0, y: -560, s: s.pop("empataram") }, () => { rect(-170, -50, 340, 100, "#fdf6e6", 14); text("EMPATE", 0, 4, 60, INK, 300); });
    } },
    // 10 the rulebook: a winner is required, so both get silver
    { theme: "wood", place: "room", cam: [[0, 1.2], [0, 1.25]], sfx: [["ting", "regra"], ["ting", "prata"]], draw(s) {
      judge({ x: -120, h: 330, face: "talk", arms: ["down", "point"], jump: s.hop("vencedor", 25) });
      group({ x: 110, y: -170, s: s.pop("regra"), r: 3 }, () => { rect(-8, 0, 16, 170, "#7a4f30", 2); paper({ w: 250, h: 230, lines: ["REGRA:", "TEM QUE", "VENCER"] }); });
      for (const [W, x, f] of [[ahl, -340, false], [boh, 330, true]]) { W({ x, h: 310, flip: f, face: s.after("prata") ? "sad" : "neutral", arms: ["down", "down"], jump: s.hop("prata", 30) }); if (s.after("prata")) medal(x + (f ? -6 : 6), -150, s.pop("prata") * 0.7, "silver"); }
    } },
    // 11 punchline: the gold medal alone on the top step of the podium
    { theme: "purple", place: "room", cam: [[0, 1.3], [0, 1.4]], shake: ["dono"], sfx: [["sting", "ouro"], ["thunk", "dono"]], draw(s) {
      step(-300, 240, 150, 2); step(0, 280, 230, 1); step(300, 240, 150, 2);
      ahl({ x: -300, y: -150, h: 300, face: "sad", look: 0.9, arms: ["down", "down"] }); medal(-296, -268, 0.55, "silver");
      boh({ x: 300, y: -150, h: 300, flip: true, face: "sad", look: 0.9, arms: ["down", "down"] }); medal(296, -268, 0.55, "silver");
      ell(0, -236, 120, 18, "rgba(255,240,180,.35)", 0);
      medal(0, -300, 1.1 + 0.2 * s.pop("ouro"), "gold", Math.sin(s.t * 2) * 6);
      if (s.after("dono")) { group({ x: 0, y: -560, s: s.pop("dono") }, () => { rect(-190, -50, 380, 100, "#fdf6e6", 14); text("SEM DONO", 0, 4, 60, "#c8302c", 340); }); burst(0, -280, s.once("dono", 0.5), 0.5); }
    } },
  ],
};
