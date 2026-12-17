import { person, crowd, sign, flag, table, paper, coin, bubble, arrow, burst, smoke, snow, confetti, house, bird, text, rect, ell, line, poly, arc, curve, group, lerp, rnd, shade, INK } from "../../engine/lib.js";

// Michigan men wear blue, Ohio men wear red (1830s frock coats, top hats and caps)
const MI = "#3f66ad", OH = "#b8404f";
const mich = (o) => person({ coat: MI, trim: "#e8c45a", pants: "#33304a", hat: ["kepi", "#2f3f6a"], hair: "#5b3a26", ...o });
const ohio = (o) => person({ coat: OH, trim: "#f1e3c2", pants: "#3a3546", hat: ["tophat", "#2a2530"], hair: "#2d2430", moustache: "#2d2430", ...o });
/** flintlock musket held in the hand, pointing up-forward (angle in degrees from horizontal) */
const musket = (a = 50) => () => group({ r: -a }, () => { line([[-40, 0], [110, 0]], INK, 13); line([[-40, 0], [110, 0]], "#6d4a30", 8); line([[20, -3], [150, -3]], "#55525e", 6); });
const musketMan = (o) => mich({ arms: ["down", "hold"], hold: musket(o.aim ?? 40), ...o });
/** state label board */
const tag = (str, x, y, c, s = 1) => group({ x, y, s }, () => { rect(-110, -34, 220, 68, c, 12); text(str, 0, 2, 40, "#fff", 196); });
/** old paper map: a blue lake with its southern tip (tipY), a border line and a dot for Toledo */
const map = ({ x = 0, y = 0, s = 1, tipY = 0, stamp = 0, r = 0 } = {}) => group({ x, y, s, r }, () => {
  rect(-300, -420, 600, 420, "#f1e3c2", 10, 5); rect(-286, -406, 572, 392, null, 8, 2);
  curve([[-60, -400], [-130, -330], [-120, -230], [-70, -170 + tipY], [-40, -150 + tipY], [-20, -190 + tipY], [10, -280], [-10, -400]], INK, 4, "#6fb0e0");
  text("LAGO", -60, -300, 30, "#2a5a8a", 90);
  line([[-286, -150 + tipY], [286, -150 + tipY]], "#c8302c", 6);
  for (let i = 0; i < 12; i++) line([[-270 + i * 48, -146 + tipY], [-250 + i * 48, -146 + tipY]], "#fff", 3);
  ell(170, -110, 12, 12, INK, 3); text("TOLEDO", 170, -70, 30, INK, 150);
  if (stamp > 0) group({ x: 60, y: -260, r: -14, s: lerp(1.8, 1, stamp) }, () => { rect(-170, -50, 340, 100, "rgba(255,255,255,.4)", 12, 0); rect(-170, -50, 340, 100, null, 12, 9); text("ERRADO", 0, 4, 64, "#c8302c", 300); });
});
const tripod = (x, s = 1) => group({ x, s }, () => { for (const k of [-1, 0, 1]) line([[0, -190], [k * 60, 0]], "#7a4f30", 8); rect(-34, -226, 68, 38, "#c9a24a", 6); ell(40, -207, 12, 12, "#55525e", 3); });
/** folding penknife, blade opened by u (0..1) */
const penknife = (x, y, s, u) => group({ x, y, s }, () => { group({ r: -170 * u }, () => poly([[0, -8], [150, -14], [170, 0], [0, 8]], "#d9dde4", 4)); rect(-130, -18, 140, 36, "#8a5a34", 16, 4); ell(-100, 0, 6, 6, "#e8c45a", 2); ell(-10, 0, 6, 6, "#e8c45a", 2); });
const badge = (x, y, s = 1) => group({ x, y, s }, () => { const p = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 9 : 22, a = -Math.PI / 2 + i * Math.PI / 5; p.push([Math.cos(a) * r, Math.sin(a) * r]); } poly(p, "#f2c53d", 3); });
const nameTag = (str, x, y, s = 1) => group({ x, y, s }, () => { rect(-80, -40, 160, 80, "#fff", 10, 4); text(str, 0, 3, 54, "#c8302c", 140); });
const pickaxe = () => group({ r: -30 }, () => { line([[0, 30], [0, -120]], "#7a4f30", 10); curve([[-70, -100], [0, -132], [70, -100]], INK, 12); curve([[-70, -100], [0, -132], [70, -100]], "#8f8a99", 7); });
const ore = (x, y, s, c) => group({ x, y, s }, () => { poly([[-40, 10], [-46, -20], [-14, -44], [26, -36], [46, -6], [30, 14]], c, 4); poly([[-20, -24], [-6, -34], [8, -20]], shade(c, 1.35), 0); });
const sack = (x, y, s = 1) => group({ x, y, s }, () => { curve([[-70, 0], [-90, -70], [-40, -130], [40, -130], [90, -70], [70, 0]], INK, 4, "#c9a26a"); line([[-34, -126], [34, -126]], "#7a4f30", 8); text("$", 0, -60, 70, "#7a4f30"); });

export default {
  music: { bpm: 112, key: 47 },
  scenes: [
    // 1 hook: two states at war over a wrong map
    { theme: "day", cam: [[0, 1.2], [0, 1.28]], shake: ["errado"], sfx: [["whoosh", "guerra"], ["thunk", "errado"]], draw(s) {
      const w = s.after("guerra");
      ohio({ x: -330, face: w ? "angry" : "neutral", arms: ["down", w ? "point" : "down"] }); tag("OHIO", -300, -470, OH, 0.9);
      mich({ x: 330, flip: true, face: w ? "angry" : "neutral", arms: ["down", w ? "point" : "down"] }); tag("MICHIGAN", 300, -470, MI, 0.9);
      map({ y: 0, s: 0.7 * (0.75 + 0.25 * s.pop("mapa")), stamp: s.after("errado") ? s.ramp("errado", 0.2) : 0 });
    } },
    // 2 the strip of land with Toledo
    { theme: "olive", place: "road", cam: [[-30, 1.2], [30, 1.25]], sfx: [["ting", "Toledo"]], draw(s) {
      sign(["TOLEDO"], { x: 0, w: 260, post: 160 });
      for (const k of [-1, 1]) { rect(k * 200 - 6, -150, 12, 150, "#7a4f30", 2); line([[k * 200, -120], [k * 200 + k * 40, -120]], "#7a4f30", 6); }
      const t = s.after("Toledo");
      ohio({ x: -290, face: t ? "angry" : "smug", arms: ["down", t ? "point" : "hip"] });
      mich({ x: 290, flip: true, face: t ? "angry" : "smug", arms: ["down", t ? "point" : "hip"] });
      group({ x: -230, y: -560, s: s.pop("faixa") }, () => bubble("MINHA!", { y: 0, w: 220 }));
      group({ x: 230, y: -560, s: s.pop("Toledo") }, () => bubble("MINHA!", { y: 0, w: 220, flip: true }));
    } },
    // 3 the old map puts the lake tip too far north
    { theme: "wood", place: "room", cam: [[60, 1.3], [60, 1.4]], sfx: [["brush", "mapa"], ["whoosh", "norte"]], draw(s) {
      table({ x: 120, w: 560, h: 150 });
      person({ x: -250, h: 300, coat: "#6d4a30", trim: "#e8c45a", hat: ["tophat", "#3a3040"], face: s.after("norte") ? "smug" : "neutral", arms: ["down", "point"], moustache: "#8f8a88", hair: "#8f8a88" });
      const up = s.ramp("norte", 0.8);
      map({ x: 150, y: -165, s: 0.68, tipY: -110 * up });
      if (s.after("norte")) arrow(80, -300, 80, -520, "#c8302c", s.once("norte", 0.4));
    } },
    // 4 two militias
    { theme: "golden", cam: [[-20, 1.15], [20, 1.18]], sfx: [["rumble", "mil"], ["thunk", "seiscentos"]], draw(s) {
      for (let i = 0; i < 4; i++) group({ s: i < 2 ? 1 : s.pop(s.at("mil") + (i - 2) * 0.12) }, () => musketMan({ x: -400 + i * 95, h: 270 + rnd(i) * 30, seed: i + 1, face: s.after("mil") ? "angry" : "neutral", aim: 55 }));
      tag("MICHIGAN", -260, -440, MI, 0.9);
      for (let i = 0; i < 3; i++) group({ s: s.pop(s.at("seiscentos") + i * 0.12) }, () => ohio({ x: 170 + i * 100, h: 260 + rnd(i + 4) * 30, flip: true, seed: i + 6, face: "angry", arms: ["down", "hold"], hold: musket(55) }));
      tag("OHIO", 270, -440, OH, 0.9 * s.pop("Ohio"));
    } },
    // 5 the only battle: shots into the air, nobody hurt
    { theme: "teal", cam: [[0, 1.2], [40, 1.3]], shake: ["atirou"], sfx: [["crash", "atirou"], ["laugh_hits", "ninguém"]], draw(s) {
      const f = s.after("atirou");
      for (let i = 0; i < 3; i++) musketMan({ x: -300 + i * 130, face: s.after("ninguém") ? "smile" : "angry", aim: f ? 85 : 30, seed: i + 2 });
      if (f) for (let i = 0; i < 3; i++) smoke(-300 + i * 130 + 30, -330, s.once("atirou", 1.4), 0.5);
      for (let i = 0; i < 3; i++) bird({ x: 150 + i * 120 + (f ? s.since("atirou") * 220 : 0), y: f ? -480 - i * 60 - s.since("atirou") * 120 : -40, fly: f, s: 0.9, color: "#8f97ab", seed: i + 3 });
      if (s.after("ninguém")) group({ x: 300, y: -280, s: s.pop("ninguém") }, () => { ell(0, 0, 80, 80, "#66b558", 6); line([[-34, 0], [-8, 26], [38, -28]], "#fff", 14); });
    } },
    // 6 nine Ohio surveyors arrested
    { theme: "day", cam: [[30, 1.2], [-20, 1.25]], sfx: [["snap", "prendeu"], ["ting", "nove"]], draw(s) {
      const p = s.after("prendeu");
      tripod(-330);
      for (let i = 0; i < 3; i++) ohio({ x: -190 + i * 115, h: 270, hat: ["straw", "#e8c45a"], seed: i + 4, face: p ? "scared" : "smile", arms: p ? ["up", "up"] : ["down", "hold"], moustache: i === 1 ? "#5b3a26" : null });
      musketMan({ x: 260, flip: true, face: "angry", aim: p ? 10 : 40 });
      group({ x: -40, y: -560, s: s.pop("nove") }, () => { ell(0, 0, 90, 90, "#fdf6e6", 6); text("9", 0, 6, 110, "#c8302c"); });
      if (p) line([[-210, -90], [-70, -90], [50, -90], [230, -90]], "#c9a26a", 7);
    } },
    // 7 the only blood came from a penknife
    { theme: "purple", place: "room", cam: [[0, 1.4], [0, 1.5]], sfx: [["sting", "sangue"], ["snap", "canivete"]], draw(s) {
      const u = s.ramp("canivete", 0.35);
      penknife(30, -360, 1.2 + 0.8 * s.pop("veio"), u);
      if (s.after("canivete")) burst(140, -440, s.once("canivete", 0.5), 0.6);
      group({ x: -60, y: -620, s: s.pop("único") }, () => { rect(-170, -50, 340, 100, "#fdf6e6", 14); text("SÓ ISSO?", 0, 4, 56, "#c8302c", 300); });
    } },
    // 8 the sheriff goes to arrest one of the Stickneys
    { theme: "dusk", cam: [[-40, 1.15], [0, 1.2]], sfx: [["creak", "prender"]], draw(s) {
      house({ x: 250, w: 280, h: 300 });
      group({ x: 250, y: -470, s: s.pop("Stickney") }, () => { rect(-150, -40, 300, 80, "#fdf6e6", 10); text("STICKNEY", 0, 3, 46, "#7a4f30", 270); });
      const xs = lerp(-520, -260, s.ramp(0, 1.6));
      mich({ x: xs, hat: ["tophat", "#2a2530"], coat: "#4a5a7a", face: "angry", arms: ["down", s.after("prender") ? "point" : "down"], walk: s.after("prender") ? false : 2 }); badge(xs + 4, -150);
      ohio({ x: 190, h: 320, hat: ["tophat", "#5a4a3a"], coat: "#6d4a30", flip: true, face: s.after("Stickney") ? "angry" : "neutral", arms: ["hip", "hip"], moustache: "#8f8a88", hair: "#8f8a88" });
      ohio({ x: 330, h: 270, hat: null, hair: "#b9772f", moustache: null, coat: "#4b8f5c", flip: true, face: s.after("família") ? "angry" : "neutral", arms: ["down", "down"] });
    } },
    // 9 the son pulls the penknife and pokes the sheriff
    { theme: "wood", place: "room", cam: [[0, 1.3], [0, 1.4]], shake: ["furou"], sfx: [["snap", "puxou"], ["thunk", "furou"], ["laugh_hits", "xerife"]], draw(s) {
      const f = s.after("furou"), u = s.ramp("puxou", 0.3);
      mich({ x: f ? -230 : -180, hat: ["tophat", "#2a2530"], coat: "#4a5a7a", face: f ? "shock" : "angry", arms: f ? ["up", "up"] : ["down", "point"], jump: s.hop("furou", 70) }); badge(f ? -226 : -176, -150);
      ohio({ x: 160, h: 270, hat: null, hair: "#b9772f", moustache: null, coat: "#4b8f5c", flip: true, face: "angry", arms: ["down", "point"], hold: () => penknife(30, 0, 0.75, u) });
      if (f) group({ x: -260, y: -520, s: s.pop("furou") }, () => bubble("AI!", { y: 0, w: 200 }));
    } },
    // 10 the son's name was Two
    { theme: "teal", cam: [[0, 1.45], [0, 1.55]], sfx: [["ting", "Two"], ["laugh_hits", "inglês"]], draw(s) {
      ohio({ x: -40, h: 300, hat: null, hair: "#b9772f", moustache: null, coat: "#4b8f5c", face: s.after("Two") ? "smug" : "neutral", arms: ["down", "down"] });
      nameTag("TWO", -40, -110, s.pop("Two") * 0.7);
      group({ x: 180, y: -420, s: s.pop("dois") }, () => { ell(0, 0, 80, 80, "#ffd84a", 6); text("2", 0, 6, 110, INK); });
    } },
    // 11 the older brother was called One
    { theme: "day", place: "room", cam: [[0, 1.25], [0, 1.35]], sfx: [["ting", "One"]], draw(s) {
      ohio({ x: 0, h: 330, hat: ["tophat", "#5a4a3a"], coat: "#6d4a30", face: s.after("One") ? "smug" : "smile", arms: ["out", "out"], moustache: "#8f8a88", hair: "#8f8a88" });
      ohio({ x: 260, h: 290, hat: null, hair: "#b9772f", moustache: null, coat: "#4b8f5c", flip: true, face: "smile" }); nameTag("TWO", 260, -105, 0.6);
      const k = s.ramp(s.at("irmão") - 0.2, 0.6);
      ohio({ x: lerp(-620, -270, k), walk: k < 1 ? 2.2 : false, h: 310, hat: null, hair: "#5b3a26", moustache: null, coat: "#d99a2b", face: "smile" }); nameTag("ONE", lerp(-620, -270, k), -110, s.pop("One") * 0.6);
    } },
    // 12 Congress gives Toledo to Ohio
    { theme: "lab", place: "room", cam: [[0, 1.25], [0, 1.3]], shake: ["Ohio"], sfx: [["thunk", "Ohio"], ["laugh_hits", "Toledo"]], draw(s) {
      table({ x: 0, w: 520 });
      person({ x: 0, y: -60, h: 260, coat: "#2f2f40", trim: "#e9e4d8", hat: ["tophat", "#2a2530"], face: "neutral", arms: ["down", s.after("Ohio") ? 60 : "up"], moustache: "#5a3b26" });
      paper({ x: 0, y: -400, w: 320, h: 150, lines: ["TOLEDO", "→ OHIO"], s: s.pop("Congresso") });
      const o = s.after("Ohio");
      ohio({ x: -300, face: o ? "laugh" : "neutral", arms: o ? ["cheer", "cheer"] : ["down", "down"], jump: s.hop("Ohio", 60) });
      mich({ x: 300, flip: true, face: o ? "sad" : "neutral" });
    } },
    // 13 the "useless" frozen peninsula
    { theme: "snow", place: "shore", cam: [[-60, 1.25], [-20, 1.3]], sfx: [["creak", "península"], ["sting", "inútil"]], draw(s) {
      snow(80);
      mich({ x: -170, face: s.after("inútil") ? "sad" : "neutral", arms: ["down", "hold"], hold: () => { rect(-30, -40, 60, 50, "#c8302c", 6); line([[0, -40], [0, 10]], "#ffd84a", 6); } });
      sign(["PENÍNSULA"], { x: -330, w: 200, post: 100 });
      if (s.after("inútil")) group({ x: 120, y: -430, r: -10, s: s.pop("inútil") }, () => { rect(-160, -50, 320, 100, "rgba(255,255,255,.6)", 12, 0); rect(-160, -50, 320, 100, null, 12, 8); text("INÚTIL", 0, 4, 60, "#c8302c", 280); });
    } },
    // 14 copper and iron found there
    { theme: "dusk", cam: [[0, 1.35], [0, 1.45]], sfx: [["ting", "cobre"], ["ting", "ferro"]], draw(s) {
      mich({ x: -200, face: s.after("cobre") ? "shock" : "neutral", arms: ["down", "out"], hold: () => group({ r: 60 }, pickaxe), hat: ["cap", "#2f3f6a"] });
      ore(20, -20, 1.5 * s.pop("cobre"), "#c87533"); ore(110, -10, 1.1 * s.pop("cobre"), "#d9844a");
      ore(230, -20, 1.5 * s.pop("ferro"), "#6f6a78");
      group({ x: 40, y: -180, s: s.pop("cobre") }, () => { rect(-90, -34, 180, 68, "#fdf6e6", 10); text("COBRE", 0, 2, 44, "#c87533", 160); });
      group({ x: 230, y: -290, s: s.pop("ferro") }, () => { rect(-90, -34, 180, 68, "#fdf6e6", 10); text("FERRO", 0, 2, 44, "#4d4656", 160); });
    } },
    // 15 punchline: losing the war paid off
    { theme: "golden", cam: [[0, 1.3], [0, 1.4]], shake: ["lucro"], sfx: [["sting", "lucro"]], draw(s) {
      mich({ x: -200, face: s.after("lucro") ? "laugh" : "smug", arms: ["cheer", "cheer"] });
      sack(-20, 0, 1.1 * s.pop("guerra"));
      if (s.after("lucro")) { for (let i = 0; i < 5; i++) coin({ x: -20 + Math.cos(i * 1.25) * 160 * s.ramp("lucro", 0.5), y: -260 - Math.sin(i * 1.25) * 120 * s.ramp("lucro", 0.5), s: 1.2, spin: true }); confetti(s.since("lucro"), 50); }
      ohio({ x: 300, flip: true, face: s.after("lucro") ? "shock" : "smile", arms: ["down", "hold"], hold: () => group({ s: 0.6, flip: true }, () => { rect(-60, -80, 120, 70, "#c99a5b", 8); text("TOLEDO", 0, -45, 30, "#3d2618", 100); }) });
    } },
  ],
};
