import { person, crowd, sign, flag, table, paper, bubble, burst, confetti, rain, text, rect, ell, line, poly, curve, arc, group, lerp, clamp, shade, INK } from "../../engine/lib.js";

// Berlin 1936: outdoor tennis courts, a leather ball with laces, wooden backboards, wool jerseys. USA white/navy, Canada red/white.
const USA = { coat: "#f4f1ea", trim: "#2f3f80", pants: "#2f3f80", hair: "#5b3a26" };
const CAN = { coat: "#c8302c", trim: "#f4f1ea", pants: "#f4f1ea", hair: "#3a2a20" };
const MUD = "#6a4a2c", MUDD = "#4e3420";
const RAINY = ["#6f7c8c", "#aab4bc", "#71806a", "#56654d", "#8a6a45", "#6a4c30", null];
const usa = (o) => person({ h: 330, ...USA, ...o });
const can = (o) => person({ h: 330, ...CAN, ...o });
const naismith = (o) => person({ h: 320, coat: "#3b3a46", trim: "#e9e4d8", pants: "#33313d", hair: "#d9d9d9", moustache: "#eeeeee", ...o });

/** the 1936 leather ball: brown, seams and a laced slit */
const ball = (x, y, s = 1, r = 0, mud = 0) => group({ x, y, s, r }, () => {
  ell(0, 0, 46, 46, "#b0642e");
  line([[-46, 0], [46, 0]], "#5a2e14", 4); arc(0, 0, 30, -1.3, 1.3, "#5a2e14", 4);
  rect(-6, -34, 12, 30, "#e8d2a8", 4, 2); for (let i = 0; i < 4; i++) line([[-9, -30 + i * 8], [9, -30 + i * 8]], "#5a2e14", 3);
  if (mud > 0) { ell(0, 30, 44 * mud, 18 * mud, MUD, 0); ell(-20, 22, 12 * mud, 9 * mud, MUD, 0); }
});
/** wooden backboard on a pole, iron rim and a rope net; faces left (flip to face right) */
const hoop = (x, s = 1, flip) => group({ x, s, flip }, () => {
  line([[60, 0], [60, -520]], INK, 22); line([[60, 0], [60, -520]], "#7a4f30", 14);
  rect(-10, -640, 90, 170, "#e9dcc0", 6); rect(4, -600, 62, 60, null, 4, 4);
  for (let i = 0; i < 5; i++) line([[-96 + i * 18, -520], [-84 + i * 12, -450]], "#f6f1e6", 4);
  ell(-60, -522, 50, 12, null, 0); line([[-110, -522], [-10, -522]], "#d0602a", 9); line([[-10, -522], [-10, -540]], "#555", 6);
});
const puddle = (x, w, y = 6) => { ell(x, y, w, w * 0.12, MUDD, 0); ell(x - w * 0.2, y - 2, w * 0.4, w * 0.04, "rgba(200,210,220,.35)", 0); };
const splash = (x, y, u, s = 1) => { if (u <= 0 || u >= 1) return; for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.1 + 0.8 * i / 8), d = 40 + 150 * u; ell(x + Math.cos(a) * d * s, y + Math.sin(a) * d * s * (1 - u) * 1.3 + u * u * 60, 13 * s * (1 - u * 0.5), 11 * s * (1 - u * 0.5), MUD, 2); } };
const umbrella = (x, y, s = 1, c = "#2a2530") => group({ x, y, s }, () => { line([[0, 0], [0, -170]], INK, 7); curve([[-120, -150], [-80, -220], [0, -246], [80, -220], [120, -150]], INK, 4, c); poly([[-120, -150], [120, -150], [0, -170]], c, 0); });
const medal = (x, y, s = 1, c = "#f2c53d") => group({ x, y, s }, () => { poly([[-22, -70], [-6, -70], [8, -10], [-8, -10]], "#2f5aa8", 3); poly([[22, -70], [6, -70], [-8, -10], [8, -10]], "#c8302c", 3); ell(0, 14, 28, 28, c); ell(0, 14, 17, 17, null, 3); });
const leaf = (x, y, s = 1) => group({ x, y, s }, () => poly([[0, -90], [16, -56], [40, -64], [32, -24], [70, -34], [56, 0], [74, 12], [20, 30], [10, 56], [0, 38], [-10, 56], [-20, 30], [-74, 12], [-56, 0], [-70, -34], [-32, -24], [-40, -64], [-16, -56]], "#c8302c"));
const usflag = (x, pole = 420) => flag({ x, pole, w: 180, h: 112, stripes: ["#c8302c", "#fff", "#c8302c", "#fff", "#c8302c", "#fff", "#c8302c"], emblem: (w, h) => { rect(0, 0, w * 0.42, h * 0.54, "#2f3f80", 0, 0); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) ell(10 + j * 17, 10 + i * 20, 4, 4, "#fff", 0); } });
const banner = (x, y, label, color, s = 1) => group({ x, y, s }, () => { rect(-120, -42, 240, 84, color, 10); text(label, 0, 2, 50, color === "#f4f1ea" ? "#2f3f80" : "#fff", 210); });
const board = (x, y, a, b, s = 1) => group({ x, y, s }, () => { rect(-200, -130, 400, 260, "#3e5a3a", 6); for (let k = 0; k < 4; k++) line([[-196, -66 + k * 62], [196, -66 + k * 62]], "#33492f", 3); text("EUA", -95, -80, 40, "#f4f1ea"); text("CAN", 95, -80, 40, "#f4f1ea"); for (const [x, v] of [[-95, a], [95, b]]) { line([[x - 40, -60], [x - 40, -46]], "#8a8a8a", 4); line([[x + 40, -60], [x + 40, -46]], "#8a8a8a", 4); rect(x - 75, -46, 150, 136, "#f1e6cc", 4, 4); text(String(v), x, 24, 96, INK); } });

export default {
  hook: "BASQUETE NA LAMA",
  music: { bpm: 118, key: 46 },
  scenes: [
    // 1 hook: from frame 0 a US player slips in the mud under the hoop, the ball splats, rain pouring
    { theme: RAINY, cam: [[0, 1.35], [20, 1.42]], shake: ["lama"], sfx: [["splash", "basquete"], ["splash", "lama"], ["laugh_hits", "lama"]], draw(s) {
      rain(110);
      puddle(-40, 420); puddle(300, 160, 10);
      hoop(290, 0.85);
      const fall = s.ramp("lama", 0.5);
      can({ x: 170, face: s.after("lama") ? "laugh" : "shock", arms: ["down", "up"], r: s.after("basquete") ? 8 : 0, seed: 4 });
      usa({ x: -60, y: -10 + 40 * fall, r: lerp(-14, -62, fall), face: "shock", arms: ["up", "up"], jump: s.hop("primeira", 20) });
      const bx = s.after("basquete") ? 60 : lerp(10, 60, s.u * 3);
      ball(bx, s.after("basquete") ? -16 : -300 + s.u * 600, 1.1, 0, s.after("basquete") ? 1 : 0);
      splash(60, -10, s.once("basquete", 0.6), 1.1);
      splash(-180, 0, s.once("lama", 0.7), 1.4);
      if (!s.after("lama")) splash(-60, 0, (s.t * 1.6) % 1, 0.7);
    } },
    // 2 teaser: the inventor, old man with white moustache under an umbrella in the stand, watching
    { theme: RAINY, cam: [[-40, 1.5], [-10, 1.6]], sfx: [["ting", "inventor"], ["sting", "assistindo"]], draw(s) {
      rain(90);
      rect(-480, -150, 960, 30, "#7a5a3a", 4); rect(-480, -120, 960, 120, "#5d4632", 0, 0);
      naismith({ x: -160, y: -120, h: 300, face: s.after("assistindo") ? "shock" : "neutral", arms: ["down", "hold"], hold: () => umbrella(0, 0, 0.9), jump: s.hop("assistindo", 30) });
      crowd(2, { x: 270, w: 220, y: -120, h: 260, face: "neutral", arms: ["down", "down"] });
      if (s.after("inventor")) group({ x: -160, y: -80, s: s.pop("inventor") }, () => { rect(-150, -40, 300, 80, "#fdf6e6", 10); text("INVENTOR", 0, 2, 50, "#c8302c", 270); });
      if (s.after("assistindo")) group({ x: 70, y: -380, s: s.pop("assistindo") }, () => text("?!", 0, 0, 110, "#c8302c"));
    } },
    // 3 Berlin 1936, sunny: flags along the stadium, a calendar 1936
    { theme: "day", cam: [[0, 1.3], [40, 1.36]], sfx: [["whoosh", "Berlim"], ["thunk", "seis"]], draw(s) {
      for (let i = 0; i < 5; i++) flag({ x: -380 + i * 190, pole: 360, w: 110, h: 70, stripes: i % 2 ? ["#f4f1ea", "#2f6fb0"] : ["#f4f1ea", "#e8c45a"] });
      group({ x: -70, s: s.pop("Berlim") }, () => sign(["BERLIM"], { w: 240 }));
      group({ x: 200, y: -420, s: s.pop("seis") }, () => { rect(-110, -110, 220, 230, "#fdf6e6", 10); rect(-110, -110, 220, 60, "#c8302c", 10); text("1936", 0, 40, 76, INK, 190); });
      usa({ x: -320, h: 300, face: "smile", arms: ["down", "wave"] });
      can({ x: 330, h: 300, flip: true, face: "smile", arms: ["down", s.after("seis") ? "cheer" : "down"], jump: s.hop("seis", 30) });
    } },
    // 4 the games are on a tennis court, open air: a tennis player with racket is baffled by the hoop
    { theme: "teal", place: "road", cam: [[20, 1.3], [-20, 1.38]], sfx: [["ting", "tênis"], ["whoosh", "livre"]], draw(s) {
      rect(-600, -12, 1200, 24, "#c46a3a", 0, 0); line([[-600, 0], [600, 0]], "#fff", 5);
      group({ x: 40 }, () => { line([[-170, 0], [-170, -120]], INK, 8); line([[170, 0], [170, -120]], INK, 8); for (let i = 0; i < 5; i++) line([[-170, -110 + i * 22], [170, -110 + i * 22]], "#f6f1e6", 2); for (let i = 0; i < 12; i++) line([[-170 + i * 31, -110], [-170 + i * 31, 0]], "#f6f1e6", 2); rect(-174, -122, 348, 12, "#fff", 3, 3); });
      hoop(-300, 0.95, true);
      const t = s.after("tênis");
      person({ x: 300, h: 320, flip: true, coat: "#fff", trim: "#2f6fb0", pants: "#fff", hair: "#c8a060", face: t ? "shock" : "smile", arms: ["down", "up"], jump: s.hop("tênis", 30), hold: () => group({ r: 20 }, () => { line([[0, 0], [0, -60]], "#7a4f30", 8); ell(0, -100, 30, 40, "#f6f1e6", 5); }) });
      if (t) group({ x: 300, y: -560, s: s.pop("tênis") }, () => bubble("TÊNIS?", { y: 0, w: 230, flip: true }));
      if (s.after("livre")) group({ x: lerp(-500, 500, s.once("livre", 2.5)), y: -640 }, () => { ell(0, 0, 90, 40, "#fff", 3); ell(-40, -20, 50, 40, "#fff", 0); ell(40, -26, 56, 44, "#fff", 0); });
    } },
    // 5 the final, USA vs Canada face off; thunder, storm starts
    { theme: "dusk", cam: [[0, 1.25], [0, 1.32]], shake: ["temporal"], flash: "temporal", sfx: [["ting", "Estados"], ["ting", "Canadá"], ["rumble", "temporal"]], draw(s) {
      const st = s.after("temporal");
      if (st) rain(130);
      group({ x: -230, y: -560, s: s.pop("Estados") }, () => banner(0, 0, "EUA", "#f4f1ea"));
      group({ x: 230, y: -560, s: s.pop("Canadá") }, () => banner(0, 0, "CANADÁ", "#c8302c"));
      usa({ x: -300, h: 300, face: st ? "shock" : "angry", seed: 2 }); usa({ x: -140, face: st ? "shock" : "angry", arms: ["down", "hold"], hold: () => ball(18, 20, 0.6) });
      can({ x: 150, flip: true, face: st ? "shock" : "angry" }); can({ x: 310, h: 300, flip: true, face: st ? "scared" : "angry", seed: 9 });
      if (st) { const u = s.once("temporal", 0.5); line([[60, -900], [10, -760], [60, -760], [0, -600]], `rgba(255,230,90,${1 - u})`, 16); }
    } },
    // 6 close-up: the court turns to mud, the ball drops and stays stuck
    { theme: RAINY, cam: [[0, 1.55], [0, 1.62]], shake: ["impossível"], sfx: [["splash", "lama"], ["thunk", "quicar"], ["laugh_hits", "impossível"]], draw(s) {
      rain(90);
      const m = s.ramp("lama", 0.6); ell(0, 8, 460 * m, 50 * m, MUDD, 0);
      const drop = s.after("quicar"), sink = s.ramp("impossível", 0.6);
      usa({ x: -150, face: s.after("impossível") ? "sad" : drop ? "shock" : "smile", arms: ["down", drop ? "point" : 50] });
      const by = drop ? -30 + 26 * sink : -170 + Math.abs(Math.sin(s.t * 4)) * 30;
      ball(60, by, 1.3, 0, drop ? 1 : 0);
      splash(60, -10, s.once("quicar", 0.6), 1.2);
      if (s.after("impossível")) group({ x: 180, y: -460, r: -8, s: s.pop("impossível") }, () => { rect(-140, -46, 280, 92, "#fff", 12, 5); text("PLOFT!", 0, 2, 62, MUD, 250); });
    } },
    // 7 only passes: the ball flies between two players, one slides away on the mud
    { theme: RAINY, cam: [[0, 1.22], [20, 1.24]], sfx: [["whoosh", "passavam"], ["scrape", "escorregando"]], draw(s) {
      rain(90); puddle(-100, 520);
      const p = s.once("passavam", 1.0);
      const bx = lerp(-260, 230, p), byy = -300 - Math.sin(p * Math.PI) * 220;
      const sl = s.ramp("escorregando", 1.2);
      usa({ x: -300, face: "smile", arms: ["down", p < 0.1 ? "hold" : "out"] });
      usa({ x: 230 + 20 * sl, r: 30 * sl, face: s.after("escorregando") ? "scared" : "smile", arms: [s.after("escorregando") ? "up" : "out", "up"], seed: 7 });
      can({ x: 0, h: 310, face: "angry", arms: ["up", "up"], jump: s.hop("passavam", 40) });
      ball(s.after("passavam") ? bx : -260, s.after("passavam") ? byy : -160, 0.75);
      splash(240, -10, s.once("escorregando", 0.8), 1);
    } },
    // 8 a journalist under an umbrella writes it up: a player paddles in a puddle like water polo
    { theme: RAINY, cam: [[-30, 1.3], [0, 1.36]], sfx: [["ting", "jornalista"], ["splash", "aquático"]], draw(s) {
      rain(100);
      table({ x: -150, w: 220 });
      person({ x: -300, h: 300, coat: "#6b5a48", trim: "#e9e4d8", pants: "#3a3546", hat: ["cap", "#4a4038"], face: "talk", arms: ["down", "hold"], hold: () => umbrella(0, 0, 0.85, "#3a4a6a") });
      group({ x: -130, y: -150, s: s.pop("jornalista") }, () => paper({ w: 120, h: 110, lines: ["NOTAS"] }));
      ell(200, 6, 300, 44, "#5a7a8a", 0); ell(200, 4, 280, 34, "#7c9aa8", 0);
      const sw = s.after("aquático");
      group({ x: 160, y: sw ? 40 : 0 }, () => can({ h: 300, face: sw ? "laugh" : "shock", arms: sw ? ["up", "cheer"] : ["out", "out"], seed: 3 }));
      ball(330, -30 + Math.sin(s.t * 3) * 6, 0.8);
      if (s.after("polo")) group({ x: 40, y: -600, s: s.pop("polo") }, () => bubble("POLO AQUÁTICO!", { y: 0, w: 380 }));
      splash(200, -10, s.once("aquático", 0.7), 1);
    } },
    // 9 the scoreboard creeps: second half 15-4 ... only eight points, a snail crosses faster
    { theme: RAINY, place: "road", cam: [[0, 1.3], [0, 1.38]], shake: ["oito"], sfx: [["thunk", "segundo"], ["ting", "oito"], ["laugh_hits", "pontos"]], draw(s) {
      rain(80);
      line([[-60, 0], [-60, -300]], INK, 12); line([[60, 0], [60, -300]], INK, 12);
      const k = clamp(s.since("segundo") / Math.max(0.1, s.at("oito") - s.at("segundo")));
      const a = s.after("segundo") ? 15 + Math.floor(k * 4) : 15, b = s.after("segundo") ? 4 + Math.floor(k * 4) : 4;
      board(0, -440, a, b, 1.05);
      if (s.after("segundo")) group({ x: 0, y: -680, s: s.pop("segundo") }, () => { rect(-160, -36, 320, 72, "#fdf6e6", 10); text("2º TEMPO", 0, 2, 44, INK, 290); });
      if (s.after("oito")) group({ x: 260, y: -220, r: 6, s: s.pop("oito") }, () => { rect(-110, -44, 220, 88, "#ffd84a", 12, 5); text("+8", 0, 2, 66, "#c8302c", 190); });
      group({ x: lerp(-380, -200, s.u) }, () => { curve([[-60, 0], [-50, -14], [40, -14], [60, -40], [70, -10], [50, 0]], INK, 3, "#c9b27a"); ell(-10, -40, 34, 30, "#a86a3a"); arc(-10, -40, 16, 0, 5, "#6a3a1a", 4); line([[56, -38], [64, -64]], INK, 3); line([[62, -36], [76, -60]], INK, 3); });
    } },
    // 10 the Americans win gold in the rain, holding their medals up, splash in the mud
    { theme: RAINY, cam: [[0, 1.28], [20, 1.34]], shake: ["ouro"], sfx: [["ting", "ouro"], ["splash", "dezenove"]], draw(s) {
      rain(90); puddle(0, 480);
      const g = s.after("ouro");
      for (let i = 0; i < 3; i++) usa({ x: -280 + i * 270, h: 320 - (i % 2) * 20, face: g ? "laugh" : "smile", arms: g ? ["cheer", "up"] : ["down", "down"], jump: s.hop(s.at("ouro") + i * 0.12, 60), seed: i * 3 + 1, hold: g ? () => medal(0, -30, 0.9 * s.pop(s.at("ouro") + i * 0.12)) : undefined });
      if (g) confetti(s.since("ouro"), 40);
      if (s.after("dezenove")) group({ x: 0, y: -640, s: s.pop("dezenove") }, () => { rect(-170, -50, 340, 100, "#fdf6e6", 12); text("19 x 8", 0, 4, 70, "#2f3f80", 300); });
      splash(-280, 0, s.once("dezenove", 0.7), 1); splash(260, 0, s.once("dezenove", 0.7), 1);
    } },
    // 11 the old inventor hands out the medals on a muddy podium
    { theme: RAINY, cam: [[0, 1.3], [-30, 1.38]], sfx: [["ting", "medalhas"], ["sting", "Naismith"]], draw(s) {
      rain(70);
      rect(-60, -110, 200, 110, "#e9dcc0", 6); text("1", 40, -55, 60, INK); rect(140, -70, 180, 70, "#d8cdb2", 6); text("2", 230, -35, 50, INK);
      usa({ x: 40, y: -110, h: 300, face: "laugh", arms: ["down", "cheer"], hold: s.after("medalhas") ? () => medal(0, -20, 0.8) : undefined });
      can({ x: 230, y: -70, h: 290, flip: true, face: "neutral", arms: ["down", "down"], seed: 6 });
      naismith({ x: -260, face: "smile", arms: ["down", "out"], hold: () => medal(10, 10, s.after("medalhas") ? 0 : 0.8) , jump: s.hop("Naismith", 24) });
      if (s.after("Naismith")) group({ x: -260, y: -560, s: s.pop("Naismith") }, () => { rect(-160, -40, 320, 80, "#fdf6e6", 10); text("NAISMITH", 0, 2, 50, INK, 290); });
      if (s.after("inventor")) group({ x: -120, y: -420, s: s.pop("inventor") }, () => ball(0, 0, 1.1));
    } },
    // 12 punchline: born in Canada; the maple leaf pops over him, the Canadian player stares, he grins awkwardly
    { theme: RAINY, cam: [[0, 1.45], [0, 1.55]], shake: ["Canadá"], sfx: [["sting", "nasceu"], ["laugh_hits", "Canadá"]], draw(s) {
      rain(70);
      const c = s.after("Canadá");
      naismith({ x: -120, face: c ? "smug" : "smile", arms: ["down", "hip"], look: 0.6 });
      can({ x: 220, h: 340, flip: true, face: c ? "angry" : "neutral", arms: ["hip", "hip"], seed: 5, hold: () => medal(0, -20, 0.8, "#c9ced6") });
      group({ x: -120, y: -560, s: s.pop("nasceu") }, () => { rect(-130, -110, 260, 200, "#fff", 10); leaf(0, -10, 0.95 + 0.2 * s.pop("Canadá")); });
      if (c) group({ x: 220, y: -640, s: s.pop("Canadá") }, () => text("?!", 0, 0, 110, "#c8302c"));
    } },
  ],
};
