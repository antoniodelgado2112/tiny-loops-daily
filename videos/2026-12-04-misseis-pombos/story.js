import { person, animal, bird, crowd, sign, table, paper, warship, coin, bulb, bubble, burst, smoke, arrow, crate, house, flag, confetti, text, rect, ell, line, poly, arc, curve, group, lerp, wob, shade, INK } from "../../engine/lib.js";

const PIGEON = (o) => bird({ color: "#8f97ab", neck: 14, legs: 16, ...o });
const HELM = (x, y, s = 1) => group({ x, y, s }, () => { curve([[-26, 4], [-28, -24], [0, -34], [28, -24], [26, 4]], INK, 4, "#6f7d4a"); line([[-30, 4], [32, 4]], INK, 6); });
/** missile flying to the right; `inside` draws in the nose */
const missile = ({ x = 0, y = 0, s = 1, r = 0, open = false, inside }) => group({ x, y, s, r }, () => {
  for (const k of [-1, 1]) poly([[-250, k * 40], [-340, k * 130], [-190, k * 60]], "#b8403a");
  curve([[-290, -70], [120, -76], [250, -60], [330, 0], [250, 60], [120, 76], [-290, 70]], INK, 5, "#d5d9de"); rect(-230, -72, 34, 144, "#b8403a", 0, 4);
  if (open) rect(20, -56, 200, 112, "#3a3f55", 24, 4);
  inside?.();
});
const flame = (x, y, s = 1) => group({ x, y, s }, () => { for (const [c, k] of [["#e8562c", 1], ["#ffd84a", 0.55]]) poly([[0, -44 * k], [-150 * k + wob(9, k) * 22, 0], [0, 44 * k]], c, k === 1 ? 4 : 0); });
const target = (x, y, s = 1) => group({ x, y, s }, () => { rect(-150, -120, 300, 240, "#bfe0f2", 8, 5); rect(-148, 40, 296, 78, "#3f8fc6", 0, 0); poly([[-90, 20], [90, 20], [62, 62], [-66, 62]], "#5f6878"); rect(-34, -16, 62, 38, "#7d8798", 3); rect(-8, -48, 18, 34, "#454b5c", 2); });
const skinner = (o) => person({ h: 330, coat: "#f3f0ea", trim: "#cfd6dd", pants: "#3b3f52", hair: "#4a3426", seed: 4, ...o });
const general = (o) => person({ coat: "#6f7d4a", trim: "#e8c45a", pants: "#4a5233", hat: ["kepi", "#6f7d4a"], moustache: "#5a3b26", ...o });

export default {
  music: { bpm: 112, key: 48 },
  scenes: [
    { theme: "day", cam: [[0, 1], [40, 1.15]], sfx: [["whoosh", 0], ["ting", "pombos"]], draw(s) {
      const y = -420 + wob(0.5) * 14, x = lerp(-120, 30, s.u); group({ x, y, r: -6 }, () => { flame(-300, 0, 1.1); missile({ open: true, inside: () => { PIGEON({ x: 112, y: 48, s: 0.95, face: s.after("pombos") ? "laugh" : "smile" }); HELM(128, -32, 0.85); } }); });
    } },
    { theme: "day", place: "sea", cam: [[0, 0.95], [60, 1.05]], shake: ["difícil"], sfx: [["splash", 1.1], ["splash", "difícil"]], draw(s) {
      warship({ x: lerp(-120, 170, s.u), s: 1 });
      for (const [w, x] of [[0.9, -330], ["difícil", -60]]) { const u = s.once(w, 0.9), f = s.ramp(typeof w === "number" ? w - 0.5 : s.at(w) - 0.5, 0.5); if (f < 1) missile({ x: x - 60 + 60 * f, y: lerp(-900, 0, f), s: 0.3, r: 78 }); else if (u < 1) for (let i = 0; i < 9; i++) ell(x + (i - 4) * 34 * (0.5 + u), -Math.sin(u * 3.14) * (190 - Math.abs(i - 4) * 34), 24 * (1.1 - u), 30 * (1.1 - u), "#d9f1ff", 3); }
    } },
    { theme: "lab", place: "room", cam: [[60, 1.35], [50, 1.55]], sfx: [["ting", "ideia"]], draw(s) {
      table({ x: 250, w: 260 }); PIGEON({ x: 250, y: -142, s: 0.9, flip: true }); skinner({ x: -90, face: s.after("ideia") ? "laugh" : "neutral", arms: ["hip", s.after("ideia") ? "up" : 130] }); bulb({ x: -90, y: -440, s: s.pop("ideia") * 1.1 });
    } },
    { theme: "lab", place: "room", cam: [[-20, 1.1], [0, 1.18]], sfx: [["thunk", "bicar"]], draw(s) {
      skinner({ x: -330, arms: ["hip", "out"], face: "talk" }); const p = s.after("bicar") ? Math.abs(Math.sin(s.since("bicar") * 13)) * 22 : 0;
      target(250, -330, 1.05 * s.pop("foto")); rect(240, -205, 18, 205, "#7a4f30", 2); PIGEON({ x: 10 + p, s: 1.5, face: "neutral" }); burst(96, -330, s.once("bicar", 0.4), 0.35);
    } },
    { theme: "lab", place: "room", cam: [[120, 1.4], [140, 1.6]], sfx: [["thunk", "certo"], ["ting", "comida"]], draw(s) {
      target(250, -260, 0.9); PIGEON({ x: 30, s: 1.6, face: s.after("comida") ? "laugh" : "smile" }); burst(130, -250, s.once("certo", 0.45), 0.4);
      for (let i = 0; i < 14; i++) { const u = s.once(s.at("ganhava") + i * 0.05, 0.5); if (u > 0) ell(60 + (i % 7) * 17, lerp(-520, -6 - (i > 6 ? 10 : 0), u * u), 8, 6, "#e8b13a", 2.5); }
    } },
    { theme: "lab", place: "room", cam: [[0, 0.95], [0, 1.1]], sfx: [["ting", "especialistas"]], draw(s) {
      rect(-260, -560, 520, 250, "#2f5b4c", 8, 8); text("2 + 2 = NAVIO", 0, -435, 60, "#f2f5ea", 460);
      for (const [i, x] of [-330, -110, 110, 330].entries()) { PIGEON({ x, y: -s.hop("especialistas", 50 + i * 8), s: 1.25, flip: x > 0 }); if (s.after("especialistas")) group({ x: x + (x > 0 ? -44 : 44), y: -132 - s.hop("especialistas", 50 + i * 8), s: s.pop("especialistas") }, () => { poly([[-34, 0], [0, -14], [34, 0], [0, 14]], "#2d2838"); line([[24, 2], [28, 24]], "#f2c53d", 5); }); }
    } },
    { theme: "teal", cam: [[0, 0.95], [70, 1.2]], sfx: [["thunk", "três"], ["ting", "janelinha"]], draw(s) {
      rect(-260, -130, 26, 130, "#7a4f30", 2); rect(130, -130, 26, 130, "#7a4f30", 2); missile({ x: -20, y: -250, s: 1.45, open: true, inside: () => { for (let i = 0; i < 3; i++) { const u = s.ramp(s.at("três") + i * 0.22, 0.4); group({ x: 54 + i * 64, y: 46 - (1 - u) * 260, a: u > 0 ? 1 : 0 }, () => PIGEON({ s: 0.58 })); if (s.after("janelinha")) group({ x: 54 + i * 64, y: -6, s: s.pop(s.at("janelinha") + i * 0.1) }, () => { ell(0, 0, 33, 46, null, 7); arc(0, 0, 25, 3.6, 4.5, "#fff", 5); }); } } });
    } },
    { theme: "day", place: "sea", cam: [[0, 0.9], [60, 1]], sfx: [["thunk", "bicavam"], ["whoosh", "virava"]], draw(s) {
      const r = lerp(-12, 24, s.ramp("virava", 0.6)); warship({ x: 320, s: 0.7 }); group({ x: lerp(-260, -120, s.u), y: -560, r }, () => { flame(-215, 0, 0.8); missile({ s: 0.72, open: true, inside: () => { for (let i = 0; i < 3; i++) PIGEON({ x: 50 + i * 60 + (s.after("bicavam") ? Math.abs(Math.sin(s.t * 14 + i)) * 12 : 0), y: 46, s: 0.56, face: "angry" }); } }); });
      arrow(60, -430, 270, -220, "#d8392f", s.ramp("virava", 0.5));
    } },
    { theme: "purple", place: "room", cam: [[0, 1.15], [0, 1.3]], sfx: [["ting", "dois"], ["thunk", "um"]], draw(s) {
      for (const [i, x] of [-280, 0, 280].entries()) { const yes = i < 2, w = yes ? "dois" : "um"; rect(x - 95, -150, 190, 150, "#8a5a34", 6); PIGEON({ x, y: -156, s: 1.15, flip: i === 2, face: s.after("um") && !yes ? "angry" : "smile" }); group({ x, y: -420, s: s.pop(w) }, () => { ell(0, 0, 68, 68, yes ? "#66b558" : "#e5483f", 5); yes ? line([[-30, 2], [-8, 26], [34, -24]], "#fff", 14) : (line([[-24, -24], [24, 24]], "#fff", 14), line([[24, -24], [-24, 24]], "#fff", 14)); }); }
    } },
    { theme: "golden", cam: [[0, 1.2], [0, 1.35]], sfx: [["ting", "dólares"]], draw(s) {
      general({ x: -260, h: 340, arms: ["hip", "out"], face: "smug" }); skinner({ x: 260, flip: true, arms: ["hip", s.after("dólares") ? "cheer" : "out"], face: s.after("dólares") ? "laugh" : "smile" });
      for (let i = 0; i < 12; i++) { const u = s.ramp(s.at("cinco") + i * 0.07, 0.55); if (u > 0) coin({ x: lerp(-150, (i % 4) * 46 - 70, u), y: lerp(-210, -36 - Math.floor(i / 4) * 54, u) - Math.sin(u * 3.14) * 170, s: 0.8 }); } group({ y: -620, s: s.pop("dólares") }, () => { rect(-230, -66, 460, 132, "#fff", 24, 6); text("US$ 25.000", 0, 4, 76, "#3c7d46", 410); });
    } },
    { theme: "day", cam: [[0, 1.05], [0, 1.2]], shake: ["funcionou"], flash: "funcionou", sfx: [["crash", "funcionou"]], draw(s) {
      const hit = s.after("funcionou"); group({ x: 200, y: -300 }, () => { rect(-10, 100, 20, 200, "#7a4f30", 2); for (const [r, c] of [[140, "#fff"], [100, "#e5483f"], [60, "#fff"], [26, "#e5483f"]]) ell(0, 0, r, r, c); }); const u = s.ramp(s.at("funcionou") - 0.6, 0.6); group({ x: lerp(-900, 60, u), y: -300 }, () => { if (!hit) flame(-150, 0, 0.6); missile({ s: 0.5 }); }); burst(200, -300, s.once("funcionou", 0.9), 1.5); if (hit) confetti(s.since("funcionou"), 70); PIGEON({ x: -230, y: -s.hop("funcionou", 130, 0.6), s: 1.2, face: "laugh" });
    } },
    { theme: "wood", place: "room", cam: [[10, 1.1], [10, 1.2]], sfx: [["laugh_hits", "sério"]], draw(s) {
      const l = s.after("ninguém"); for (const [i, x] of [-330, -110, 110].entries()) general({ x, h: 320 + i * 12, seed: i, face: l ? "laugh" : "neutral", arms: l ? [40, i % 2 ? "point" : 120] : ["down", "down"], r: l ? Math.sin(s.t * 13 + i * 2) * 5 : 0, moustache: ["#5a3b26", "#8f8a88", "#2d2430"][i] });
      PIGEON({ x: 350, s: 1.35, flip: true, face: "neutral" }); HELM(304, -118, 0.95);
    } },
    { theme: "olive", cam: [[-10, 1.08], [0, 1.16]], shake: ["cancelado"], sfx: [["thunk", "cancelado"]], draw(s) {
      sign(["1944"], { x: -300, w: 230 }); skinner({ x: -70, face: s.after("cancelado") ? "sad" : "neutral", arms: ["down", "down"] }); paper({ x: 235, y: -40, w: 330, h: 430, lines: ["PROJETO", "POMBO"] }); group({ x: 235, y: -190, r: -14, s: s.after("cancelado") ? lerp(2.2, 1, s.ramp("cancelado", 0.15)) : 0 }, () => { rect(-170, -46, 340, 92, "rgba(255,255,255,.5)", 10, 0); g4("CANCELADO"); });
    } },
    { theme: "dusk", cam: [[0, 0.95], [0, 1.2]], sfx: [["sting", 0], ["thunk", "chegou"]], draw(s) {
      house({ x: 330, w: 280, h: 320 }); skinner({ x: 0, face: s.after("nunca") ? "neutral" : "smile", arms: [70, 70] }); for (let i = 0; i < 17; i++) { const u = s.ramp(s.at("dezenas") + i * 0.07, 0.35), x = [-430, -340, -250, -160, 150, 240, 330, 420, -390, -290, -200, 200, 290, 380][i]; if (u > 0 && i < 14) { PIGEON({ x, y: (i > 7 ? 70 : 10) - (1 - u) * 300, s: 0.85, flip: x > 0, seed: i, face: "neutral" }); if (s.after("missão")) HELM(x + (x > 0 ? -34 : 34), (i > 7 ? 70 : 10) - 72, 0.62); } }
      PIGEON({ x: 0, y: -334, s: 0.75, face: "neutral" }); HELM(29, -398, 0.55);
    } },
  ],
};
function g4(t) { rect(-178, -52, 356, 104, null, 10, 0); for (const [x, y, w, h] of [[-178, -52, 356, 9], [-178, 43, 356, 9], [-178, -52, 9, 104], [169, -52, 9, 104]]) rect(x, y, w, h, "#c8302c", 0, 0); text(t, 0, 3, 56, "#c8302c", 320); }

