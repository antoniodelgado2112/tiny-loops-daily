import { person, crowd, sign, paper, bubble, burst, smoke, confetti, bulb, table, text, rect, ell, line, poly, arc, curve, group, lerp, rnd, shade, INK } from "../../engine/lib.js";

const BEARD = "#7a5232", GREY = "#b9b4ae";
/** long beard hanging from the chin, in the person's frame (h = person height) */
const longBeard = (x, y, h, color, len = 1, flip) => group({ x, y, s: h / 200, flip }, () => {
  curve([[-30, -122], [-36, -96], [-26, -96 + 60 * len], [0, -84 + 80 * len], [26, -96 + 60 * len], [36, -96], [30, -122]], INK, 4, color);
  for (const k of [-12, 0, 12]) line([[k, -104], [k * 1.1, -92 + 50 * len]], shade(color, 0.8), 3);
});
const furHat = (x, y, h, color = "#6b4a33", flip) => group({ x, y, s: h / 200, flip }, () => { rect(-34, -238, 68, 72, color, 22); rect(-40, -180, 80, 16, shade(color, 0.75), 8, 3); });
/** Russian boyar / townsman: long coat, fur hat, long beard unless shaved */
const boyar = (o) => {
  const { shaved, len = 1, beardColor = BEARD, cap = "#6b4a33", ...p } = o, h = p.h ?? 300;
  person({ coat: "#b8404f", trim: "#e8c45a", dress: true, hair: beardColor, moustache: shaved ? null : beardColor, ...p });
  if (!shaved) longBeard(p.x ?? 0, (p.y ?? 0) - (p.jump ?? 0), h, beardColor, len, p.flip);
  if (cap) furHat(p.x ?? 0, (p.y ?? 0) - (p.jump ?? 0), h, cap, p.flip);
};
const peter = (o) => person({ h: 380, coat: "#2f6a4a", trim: "#e8c45a", pants: "#e9e3d3", hair: "#2d2430", moustache: "#2d2430", hat: ["crown", "#f2c53d"], seed: 4, ...o });
const inspector = (o) => person({ coat: "#3f4a6a", trim: "#c8302c", pants: "#2f2b3a", hat: ["kepi", "#2f3a5a"], moustache: "#3a2a20", hair: "#3a2a20", ...o });
/** straight razor, blade pointing up-right; open 0..1 */
const razor = (s = 1, r = -30) => group({ s, r }, () => { rect(-10, -6, 120, 26, "#6b4226", 10); ell(0, 7, 7, 7, "#d6b25a", 2); poly([[0, -2], [-14, -40], [-150, -58], [-160, -30], [-20, 4]], "#e7ecf2"); line([[-20, -36], [-148, -50]], "#a9b6c4", 4); });
const scissors = (s = 1, open = 0.3) => group({ s }, () => { for (const k of [-1, 1]) group({ r: k * open * 20 }, () => { poly([[0, -6], [170, -4 * k - 10], [170, -4 * k + 4], [0, 8]], "#dfe5ec"); ell(-44, k * 22, 24, 16, null, 9); ell(-44, k * 22, 24, 16, null, 4); }); ell(0, 0, 7, 7, "#8a8f99", 2); });
const churchBldg = (x, s = 1) => group({ x, s }, () => {
  rect(-150, -300, 300, 300, "#f1e6cf", 4); rect(-60, -560, 120, 260, "#f1e6cf", 4);
  for (const [cx, cy, r] of [[0, -560, 78], [-110, -300, 46], [110, -300, 46]]) { curve([[cx - r, cy], [cx - r * 1.1, cy - r * 0.9], [cx, cy - r * 1.7], [cx + r * 1.1, cy - r * 0.9], [cx + r, cy]], INK, 4, "#3f8f7a"); line([[cx, cy - r * 1.7], [cx, cy - r * 2.3]], "#d6b25a", 6); line([[cx - 16, cy - r * 2.1], [cx + 16, cy - r * 2.1]], "#d6b25a", 6); }
  rect(-40, -130, 80, 130, "#6b4528", 40); for (const k of [-100, 100]) rect(k - 20, -230, 40, 70, "#4a6d94", 20, 3);
});
const onionHouse = (x, s = 1, wall = "#e8c9a0", dome = "#c04a35") => group({ x, s }, () => { rect(-110, -260, 220, 260, wall, 4); curve([[-80, -260], [-90, -330], [0, -400], [90, -330], [80, -260]], INK, 4, dome); rect(-30, -110, 60, 110, "#6b4528", 8); for (const k of [-70, 70]) rect(k - 18, -210, 36, 50, "#4a6d94", 4, 3); });
const sack = (x, y, s, label) => group({ x, y, s }, () => { curve([[-70, 0], [-84, -80], [-36, -140], [-24, -160], [24, -160], [36, -140], [84, -80], [70, 0]], INK, 4, "#c9a46a"); line([[-30, -142], [30, -142]], "#6b4226", 8); text(label, 0, -62, 40, "#5a3a20", 130); });
const coinR = (x, y, s = 1, label = "") => group({ x, y, s }, () => { ell(0, 0, 34, 34, "#d8a24a"); ell(0, 0, 24, 24, null, 3); if (label) text(label, 0, 2, 28, "#7a4f14"); });
/** the beard token: copper disc, front shows nose, moustache and beard; back says money taken */
const token = (x, y, s, side = 0, beardU = 1) => group({ x, y, s }, () => {
  ell(0, 0, 150, 150, "#c8793a", 7); ell(0, 0, 124, 124, null, 4); for (let i = 0; i < 24; i++) ell(Math.cos(i * 0.2618) * 137, Math.sin(i * 0.2618) * 137, 4, 4, "#8a4a1e", 0);
  if (side === 0) { poly([[0, -96], [-20, -20], [14, -20]], "#b0652c", 4); for (const k of [-1, 1]) curve([[0, -10], [k * 40, -18], [k * 74, -2]], "#6a3612", 10);
    if (beardU > 0) group({ y: 10, sy: beardU }, () => curve([[-64, 0], [-60, 50], [-30, 96], [0, 110], [30, 96], [60, 50], [64, 0]], INK, 4, "#a5582a")); }
  else { text("DINHEIRO", 0, -26, 44, "#5a2a0e", 210); text("RECEBIDO", 0, 30, 44, "#5a2a0e", 210); }
});
const cutBeard = (x, y, s = 1, r = 0, color = BEARD) => group({ x, y, s, r }, () => { poly([[-40, -40], [-20, -30], [0, -40], [20, -30], [40, -40], [46, 0], [34, 40], [24, 30], [14, 74], [0, 52], [-14, 78], [-24, 30], [-36, 44], [-46, 0]], color, 4); for (const k of [-24, -8, 8, 24]) curve([[k, -24], [k + 6, 0], [k - 4, 24], [k + 2, 44]], shade(color, 0.72), 4); curve([[-40, -40], [-20, -52], [0, -44], [20, -52], [40, -40]], INK, 4); });
const box = (x, y, s = 1, lid = 0) => group({ x, y, s }, () => { rect(-80, -70, 160, 70, "#a8713f", 6); line([[-80, -36], [80, -36]], "#7a4f30", 4); group({ x: -80, y: -70, r: -lid * 100 }, () => rect(0, -14, 160, 16, "#8a5a30", 5)); });
const coffin = (x, y, s = 1) => group({ x, y, s }, () => { poly([[-60, 0], [-95, -330], [-60, -440], [60, -440], [95, -330], [60, 0]], "#8a5a30", 5); poly([[-42, -20], [-72, -326], [-44, -418], [44, -418], [72, -326], [42, -20]], "#4a2f1d", 3); line([[0, -380], [0, -250]], "#d6b25a", 10); line([[-34, -340], [34, -340]], "#d6b25a", 10); });
const robe = (x, y, h, color, flip) => group({ x, y, s: h / 200, flip }, () => poly([[-44, -26], [44, -26], [50, -4], [-50, -4]], color, 4));
const scale = (x, tip, left, right) => group({ x }, () => {
  rect(-12, -380, 24, 380, "#8a6236", 3); rect(-80, -20, 160, 20, "#6b4528", 6);
  group({ y: -380, r: tip }, () => { line([[-200, 0], [200, 0]], "#d6b25a", 12); ell(0, 0, 16, 16, "#d6b25a", 3);
    for (const k of [-1, 1]) group({ x: k * 190, r: -tip }, () => { line([[0, 0], [-60, 120]], INK, 3); line([[0, 0], [60, 120]], INK, 3); poly([[-80, 120], [80, 120], [56, 150], [-56, 150]], "#d6b25a"); group({ y: 118 }, k < 0 ? left : right); }); });
});
const cloud = (x, y, s = 1) => group({ x, y, s }, () => { for (const [a, b, r] of [[-90, 0, 70], [0, -30, 95], [95, 0, 75], [0, 20, 80]]) ell(a, b, r, r * 0.7, "#fbfcff", 3); });

export default {
  music: { bpm: 112, key: 47 },
  scenes: [
    // 1 hook: a price tag on a beard
    { theme: "day", place: "road", cam: [[0, 1.5], [20, 1.58]], sfx: [["ting", "imposto"], ["thunk", "pagar"]], draw(s) {
      onionHouse(-300, 0.9); onionHouse(330, 0.85, "#d9e0c8", "#3f8f7a");
      boyar({ x: -60, h: 340, len: 1.1, face: s.after("pagar") ? "shock" : "smug", arms: ["down", s.after("pagar") ? "up" : "hip"] });
      inspector({ x: 200, flip: true, h: 300, face: "smug", arms: ["down", "point"] });
      group({ x: -60, y: -150, r: 8 + Math.sin(s.t * 3) * 6, s: s.pop("imposto") * 1.2 }, () => { line([[0, 0], [0, 50]], INK, 3); rect(-90, 50, 180, 70, "#fdf6e6", 12); text("IMPOSTO", 0, 86, 40, "#c8302c", 160); });
    } },
    // 2 Peter the Great grows on "Grande"
    { theme: "purple", place: "room", cam: [[0, 1.35], [0, 1.4]], sfx: [["whoosh", "czar"], ["sting", "Grande"]], draw(s) {
      const g = s.ramp("Grande", 0.5);
      boyar({ x: -280, h: 270, face: s.after("Grande") ? "shock" : "smile", look: 0.8, seed: 2 });
      boyar({ x: 270, h: 260, flip: true, face: s.after("Grande") ? "shock" : "smile", beardColor: "#4a3a30", cap: "#4a3a30", seed: 7 });
      group({ s: s.pop("czar") }, () => peter({ x: 0, h: lerp(330, 470, g), face: s.after("Grande") ? "laugh" : "smug", arms: ["hip", s.after("Grande") ? "cheer" : "hip"] }));
    } },
    // 3 Europe: everyone shaves
    { theme: "teal", cam: [[-30, 1.35], [30, 1.4]], sfx: [["brush", "raspavam"], ["ting", "rosto"]], draw(s) {
      sign(["EUROPA"], { x: -20, w: 230, post: 300 });
      const shave = s.after("raspavam");
      person({ x: 130, h: 300, coat: "#7a53a8", hat: ["tophat", "#2a2530"], face: "smug", arms: ["down", shave ? 150 : "down"], hold: shave ? () => razor(0.5, 160) : null, seed: 3 });
      if (shave) for (let i = 0; i < 4; i++) ell(130 + 18 + (i - 1.5) * 16, -186 - (i % 2) * 8, 16, 12, "#fff", 2);
      person({ x: 300, h: 280, coat: "#4b8f5c", hat: ["tophat", "#3a3040"], face: "smile", seed: 6, flip: true });
      peter({ x: -230, h: 360, face: s.after("rosto") ? "laugh" : "shock", arms: ["down", s.after("rosto") ? 150 : "down"] });
      if (s.after("rosto")) bulb({ x: -230, y: -560, s: s.pop("rosto") * 1.1 });
    } },
    // 4 welcome party: an enormous razor
    { theme: "wood", place: "room", cam: [[0, 1.25], [30, 1.3]], sfx: [["sting", "navalha"], ["scrape", "enorme"]], draw(s) {
      for (const k of [-380, 380]) rect(k - 8, -620, 16, 620, "#7a4f30", 2); curve([[-380, -600], [0, -540], [380, -600]], "#c8302c", 10);
      rect(-200, -640, 400, 80, "#fdf6e6", 10); text("BEM-VINDO", 0, -600, 46, "#c8302c", 370);
      table({ x: 40, w: 260, h: 120 }); ell(40, -150, 60, 22, "#f2c53d", 3); ell(-10, -146, 16, 10, "#d8392f", 2); ell(90, -146, 16, 10, "#d8392f", 2);
      const n = s.after("navalha");
      boyar({ x: 230, h: 280, flip: true, face: n ? "scared" : "laugh", seed: 3 }); boyar({ x: 360, h: 270, flip: true, face: n ? "shock" : "smile", beardColor: "#4a3a30", seed: 8 });
      peter({ x: -230, h: 380, face: n ? "smug" : "smile", arms: ["down", n ? 150 : "down"], hold: n ? () => razor(1.3 * s.pop("navalha") * (s.after("enorme") ? 1.25 : 1), 160) : null });
    } },
    // 5 he shaves them himself
    { theme: "wood", place: "room", cam: [[-30, 1.5], [-10, 1.6]], shake: ["barba"], sfx: [["brush", "raspou"], ["whoosh", "nobres"]], draw(s) {
      const cut = s.after("barba"), u = s.since("barba");
      boyar({ x: 80, h: 300, flip: true, shaved: cut, face: cut ? "shock" : "scared", arms: ["down", "down"] });
      if (cut) cutBeard(80, lerp(-130, -40, Math.min(1, u * 1.6)), 1.4, u * 40);
      peter({ x: -140, h: 360, face: "smug", arms: ["down", s.after("raspou") ? 80 + Math.sin(s.t * 12) * 12 : 60], hold: () => razor(0.9, 150) });
      if (s.after("nobres")) boyar({ x: lerp(330, 560, s.ramp("nobres", 1)), h: 280, flip: false, walk: 3.4, face: "scared", beardColor: "#4a3a30", seed: 5 });
    } },
    // 6 the Church: sin
    { theme: "dusk", cam: [[-20, 1.2], [20, 1.25]], shake: ["pecado"], sfx: [["creak", "Igreja"], ["sting", "pecado"]], draw(s) {
      churchBldg(-250, 0.95);
      person({ x: 60, h: 320, coat: "#2a2530", trim: "#d6b25a", dress: true, hair: GREY, moustache: GREY, face: s.after("pecado") ? "angry" : "neutral", arms: ["down", s.after("raspar") ? "point" : "hold"] });
      longBeard(60, 0, 320, GREY, 1.6); group({ x: 60, s: 1.6 }, () => rect(-30, -250, 60, 84, "#2a2530", 6));
      boyar({ x: 300, h: 280, flip: true, shaved: true, face: s.after("pecado") ? "scared" : "smile", seed: 4 });
      if (s.after("pecado")) group({ x: 60, y: -660, s: s.pop("pecado") }, () => bubble("PECADO!", { x: 0, y: 0, w: 320 }));
    } },
    // 7 beard or money: the scale
    { theme: "purple", place: "room", cam: [[10, 1.3], [30, 1.35]], sfx: [["thunk", "barba"], ["ting", "pagasse"]], draw(s) {
      const tip = s.after("pagasse") ? lerp(-12, 12, s.ramp("pagasse", 0.4)) : -12 * s.ramp("barba", 0.3);
      peter({ x: -230, h: 380, face: "smug", arms: ["hip", "point"] });
      scale(160, tip, () => { if (s.after("barba")) cutBeard(0, -64, s.pop("barba") * 1.1, 0); }, () => { if (s.after("pagasse")) for (let i = 0; i < 6; i++) coinR(-44 + (i % 3) * 44, -24 - Math.floor(i / 3) * 34 - (1 - s.ramp(s.at("pagasse") + i * 0.06, 0.3)) * 300, 0.8); });
    } },
    // 8 rich merchant: 100 rubles a year
    { theme: "golden", cam: [[0, 1.45], [-20, 1.5]], sfx: [["thunk", "cem"], ["ting", "ano"]], draw(s) {
      table({ x: 20, w: 300, h: 110 });
      boyar({ x: -250, h: 320, coat: "#7a53a8", len: 0.9, face: s.after("cem") ? "sad" : "smug", arms: ["down", s.after("cem") ? "out" : "hip"], seed: 3 });
      inspector({ x: 260, flip: true, face: "laugh", arms: ["down", s.after("ano") ? "cheer" : "hold"] });
      if (s.after("cem")) sack(20, -122, s.pop("cem") * 1.05, "100");
      if (s.after("ano")) group({ x: 20, y: -470, s: s.pop("ano") }, () => { rect(-110, -70, 220, 140, "#fdf6e6", 10); rect(-110, -70, 220, 40, "#c8302c", 10); text("POR ANO", 0, 22, 40, INK, 190); });
    } },
    // 9 a peasant pays a kopek at every city gate
    { theme: "snow", cam: [[-20, 1.3], [10, 1.35]], sfx: [["ting", "copeque"], ["ting", "vez"], ["creak", "cidade"]], draw(s) {
      for (const k of [-1, 1]) { rect(k * 200 - 70, -560, 140, 560, "#e0c9a6", 4); curve([[k * 200 - 70, -560], [k * 200 - 60, -620], [k * 200, -680], [k * 200 + 60, -620], [k * 200 + 70, -560]], INK, 4, "#3f8f7a"); }
      rect(-140, -580, 280, 60, "#e0c9a6", 4); rect(-130, -420, 260, 70, "#c99a5b", 8); text("MOSCOU", 0, -384, 44, "#3d2618", 230);
      inspector({ x: 180, flip: true, h: 290, face: "smug", arms: ["down", "out"], seed: 2 });
      const px = s.after("cidade") ? lerp(-260, 40, s.ramp("cidade", 1.2)) : -260;
      boyar({ x: px, h: 280, coat: "#8a6a4a", trim: "#5a4030", cap: "#5a4a40", len: 1.1, face: s.after("vez") ? "sad" : "neutral", walk: s.after("cidade") ? 2.2 : false, arms: ["down", s.after("copeque") && !s.after("cidade") ? "out" : "down"], seed: 6 });
      if (s.after("copeque")) { const u = s.ramp("copeque", 0.6); coinR(lerp(-180, 130, u), -150 - Math.sin(u * Math.PI) * 180, 1, "1"); }
      if (s.after("vez")) group({ x: -40, y: -600, s: s.pop("vez") }, () => bubble("DE NOVO?", { x: 0, y: 0, w: 280, size: 40 }));
    } },
    // 10 close-up of the beard token
    { theme: "wood", place: "room", cam: [[0, 1.4], [0, 1.5]], sfx: [["ting", "recebia"], ["brush", "barba"]], draw(s) {
      table({ x: 0, w: 640, h: 120 });
      token(0, -360, s.pop("recebia") * (s.after("moedinha") ? 1.3 + 0.1 * s.hop("moedinha", 1) : 1.1), 0, s.ramp("barba", 0.5));
      if (s.after("barba")) burst(0, -360, s.once("barba", 0.5), 1.3, "rgba(255,216,74,.5)");
    } },
    // 11 the token flips: "money taken"
    { theme: "golden", place: "road", cam: [[0, 1.3], [0, 1.4]], sfx: [["whoosh", "escrito"], ["ting", "dinheiro"]], draw(s) {
      const flipU = s.ramp("escrito", 0.4), sx = Math.cos(flipU * Math.PI) || 0.01;
      boyar({ x: -180, h: 300, coat: "#4b6a8a", len: 0.9, face: "laugh", arms: ["down", "cheer"], seed: 9 });
      inspector({ x: 250, flip: true, face: s.after("dinheiro") ? "smile" : "neutral", arms: ["down", "down"] });
      group({ x: 20, y: -540, sx: Math.abs(sx) }, () => token(0, 0, 1.05, sx < 0 ? 1 : 0));
    } },
    // 12 street inspector shaves on the spot
    { theme: "teal", place: "road", cam: [[0, 1.45], [-20, 1.5]], shake: ["raspavam"], sfx: [["whoosh", "fiscais"], ["brush", "raspavam"]], draw(s) {
      onionHouse(-360, 0.9, "#e8c9a0", "#4a6d94");
      const r = s.after("raspavam");
      boyar({ x: 140, h: 300, shaved: r, face: r ? "shock" : "scared", flip: true, seed: 5, arms: ["down", "down"] });
      inspector({ x: lerp(-320, -50, s.ramp("fiscais", 0.8)), walk: s.after("raspavam") ? false : 3, face: "angry", arms: ["down", 90], hold: () => razor(0.8, 120) });
      if (r) { smoke(140, -230, (s.since("raspavam") * 0.8) % 1, 0.4, "122,82,50"); cutBeard(150, lerp(-120, -30, Math.min(1, s.since("raspavam") * 1.5)), 1.3, s.since("raspavam") * 60); }
    } },
    // 13 long coats cut short
    { theme: "olive", cam: [[0, 1.55], [-10, 1.6]], sfx: [["snap", "encurtavam"], ["thunk", "força"]], draw(s) {
      const c = s.after("encurtavam"), u = s.since("encurtavam");
      boyar({ x: 160, h: 320, shaved: true, dress: !c, coat: "#4b8f5c", face: c ? "angry" : "neutral", flip: true, seed: 2 });
      if (!c) robe(160, 0, 320, "#4b8f5c", true); else group({ x: 160 + u * 40, y: Math.min(1, u * 2) * 20, r: Math.min(1, u * 2) * 12 }, () => robe(0, 0, 320, "#4b8f5c", true));
      inspector({ x: -220, h: 310, face: "smug", arms: ["down", 80] });
      group({ x: -90, y: -40, r: c ? 0 : -10 }, () => scissors(1.4, c ? 0.05 : 0.4 + 0.2 * Math.sin(s.t * 10)));
    } },
    // 14 old carpenter keeps his cut beard
    { theme: "wood", place: "room", cam: [[40, 1.5], [60, 1.55]], sfx: [["creak", "carpinteiro"], ["thunk", "guardou"]], draw(s) {
      table({ x: 220, w: 300, h: 130 }); rect(250, -166, 120, 22, "#d6b07a", 4); rect(300, -200, 14, 34, "#6b4226", 3); rect(280, -214, 54, 18, "#8f8a99", 4);
      const g = s.ramp("guardou", 0.7);
      box(180, -142, 0.9, 0.75 * (1 - s.ramp(s.at("guardou") + 0.75, 0.3)));
      person({ x: -110, h: 320, coat: "#8a6a4a", trim: "#5a4030", hair: GREY, face: s.after("guardou") ? "smile" : "sad", arms: ["down", s.after("guardou") ? lerp(40, 90, g) : 40], seed: 8 });
      cutBeard(lerp(-30, 180, g), lerp(-200, -190, g) - Math.sin(g * Math.PI) * 120, 1.1, 0, GREY);
    } },
    // 15 he wants it in his coffin
    { theme: "dusk", cam: [[0, 1.4], [20, 1.45]], sfx: [["thunk", "caixão"], ["ting", "ela"]], draw(s) {
      if (s.after("caixão")) group({ s: s.pop("caixão") }, () => coffin(170, 0, 1));
      person({ x: -230, h: 320, coat: "#8a6a4a", trim: "#5a4030", hair: GREY, face: "smile", arms: ["down", "point"], seed: 8 });
      group({ x: -40, y: -480, s: s.pop("enterrado") }, () => bubble("COM A BARBA!", { x: 0, y: 0, w: 340, size: 40 }));
      if (s.after("ela")) { const u = s.ramp("ela", 0.5); box(lerp(-140, 170, u), lerp(-160, -60, u) - Math.sin(u * Math.PI) * 100, 0.6, 0); }
    } },
    // 16 punch: explaining to Saint Nicholas in heaven
    { theme: ["#9fd0f0", "#fbe6f0", "#f4f6ff", "#e8eefc", "#f4f6ff", "#dfe6f8", "#ffe9a0"], cam: [[0, 1.45], [0, 1.5]], sfx: [["sting", "Nicolau"], ["laugh_hits", "céu"]], draw(s) {
      const n = s.pop("Nicolau");
      person({ x: 200, h: 340, coat: "#c8302c", trim: "#f2c53d", dress: true, hair: "#f4f4f4", moustache: "#f4f4f4", flip: true, face: s.after("céu") ? "shock" : "neutral", alpha: Math.min(1, n), arms: ["down", "down"], seed: 3 });
      if (n > 0) { longBeard(200, 0, 340, "#f4f4f4", 0.7, true); arc(200, -238, 100, Math.PI * 1.15, Math.PI * 1.85, "#f2c53d", 10); }
      person({ x: -200, h: 320, coat: "#8a6a4a", trim: "#5a4030", hair: GREY, face: s.after("céu") ? "laugh" : "talk", arms: ["down", 80], seed: 8 });
      arc(-200, -224, 92, Math.PI * 1.15, Math.PI * 1.85, "#f2c53d", 8);
      cutBeard(-60, -200, 1.2, Math.sin(s.t * 4) * 6, GREY);
      for (const [x, k] of [[-420, 1], [0, 1.2], [420, 1]]) cloud(x, 40, k);
      if (s.after("céu")) confetti(s.since("céu"), 30);
    } },
  ],
};
