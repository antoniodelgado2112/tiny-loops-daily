import { person, flag, warship, table, paper, bubble, burst, smoke, arrow, confetti, text, rect, ell, line, poly, curve, arc, group, lerp, clamp, rnd, wob, shade, INK } from "../../engine/lib.js";

// Lobster War, 1961-1963: Brazil (green and yellow) against France (blue, white, red) over spiny lobsters off the Northeast.
const LOB = "#d4552a", LOB2 = "#a3381c", BRG = "#2f9e44", BRY = "#f2c53d", BRB = "#2f4fa8", FRB = "#2f4fa8", FRR = "#d8392f";

/** spiny lobster seen from the side, facing right, feet on y = 0 (about 380 long at s = 1). tail: -1..1 flick, walk: legs move */
const lobster = ({ x = 0, y = 0, s = 1, flip, face = "smile", walk, jump = 0, r = 0, tail = 0, look = 0 } = {}) => group({ x, y: y - jump, s, flip, r }, () => {
  ell(0, 4, 150, 14, "rgba(30,20,50,.2)", 0);
  for (const k of [0, 1]) { const a = [[78, -84], [150 - k * 26, -150 + wob(0.7, k) * 6], [170 - k * 40, -250], [120 - k * 60, -320 + k * 20]]; curve(a, INK, 12); curve(a, LOB2, 6); }
  for (let i = 0; i < 4; i++) { const lx = 6 + i * 26, sw = walk ? wob(2.4, i * 1.7) * 14 : 0; const p = [[lx, -40], [lx + 14 + sw, -22], [lx + 4 + sw * 1.4, 0]]; line(p, INK, 10); line(p, LOB2, 5); }
  group({ x: -14, y: -52, r: tail * 28 }, () => {
    poly([[-150, 0], [-206, -34], [-216, 4], [-204, 40]], LOB2);
    for (const [a, rx, ry] of [[-138, 22, 20], [-106, 26, 24], [-72, 30, 28], [-34, 34, 31]]) ell(a, 4, rx, ry, LOB);
  });
  ell(42, -58, 64, 42, LOB);
  for (let i = 0; i < 5; i++) poly([[0 + i * 20, -96 + Math.abs(i - 2) * 4], [8 + i * 20, -112 + Math.abs(i - 2) * 4], [14 + i * 20, -94 + Math.abs(i - 2) * 4]], LOB2, 3);
  for (const [a, b] of [[20, -62], [52, -40], [66, -74]]) ell(a, b, 8, 6, "#f2a060", 0);
  line([[84, -82], [94, -102]], INK, 7);
  const big = face === "shock" || face === "scared" ? 17 : 14;
  ell(96, -108, big, big, "#fff", 3); ell(99 + look * 4, -107, 5.5, 5.5, INK, 0);
  if (face === "angry") line([[82, -128], [110, -120]], INK, 5);
  if (face === "sad" || face === "scared") line([[82, -120], [110, -128]], INK, 5);
  const mx = 104, my = -62;
  if (face === "smile" || face === "smug") arc(mx, my - 6, 9, 0.3, Math.PI - 0.3, INK, 4);
  else if (face === "shock" || face === "scared") ell(mx, my, 6, 8, "#7a1f35", 3);
  else if (face === "sad" || face === "angry") arc(mx, my + 6, 9, Math.PI + 0.4, -0.4, INK, 4);
  else line([[mx - 7, my], [mx + 7, my]], INK, 4);
});

/** kangaroo facing right, feet on y = 0, about 330 tall; wings: 0..1 */
const kangaroo = ({ x = 0, y = 0, s = 1, jump = 0, wings = 0, face = "smile" } = {}) => group({ x, y: y - jump, s }, () => {
  const K = "#c08850", K2 = "#9a6a3a";
  ell(0, 4, 90, 12, "rgba(30,20,50,.2)", 0);
  curve([[-40, -90], [-110, -40], [-170, -6]], INK, 34); curve([[-40, -90], [-110, -40], [-170, -6]], K2, 24);
  if (wings > 0) group({ x: -30, y: -190, s: wings, r: -10 + wob(3) * 8 }, () => { for (let i = 0; i < 4; i++) poly([[0, 0], [-120 + i * 18, -110 + i * 30], [-70 + i * 18, -96 + i * 30]], i % 2 ? "#fff" : "#e6eef8", 4); });
  ell(0, -150, 58, 88, K, 4, 0.25); ell(16, -140, 30, 60, "#e9c99a", 0, 0.25);
  ell(-10, -56, 44, 52, K2); ell(30, -10, 58, 13, K2);
  line([[40, -190], [72, -158]], INK, 13); line([[40, -190], [72, -158]], K2, 7);
  group({ x: 54, y: -262 }, () => {
    ell(-12, -40, 10, 26, K, 4, -0.2); ell(8, -42, 10, 26, K, 4, 0.15);
    ell(0, 0, 34, 30, K); ell(30, 8, 24, 16, "#e9c99a"); ell(50, 2, 6, 5, INK, 0);
    const w = face === "shock" ? 11 : 9; ell(8, -8, w, w, "#fff", 2.5); ell(10, -7, 4, 4, INK, 0);
    if (face === "smug") line([[0, -14], [18, -14]], INK, 3);
    arc(36, 16, 7, 0.3, 2.4, INK, 3);
  });
});

/** Brazilian flag and French flag on a pole */
const brFlag = (x, y = 0, pole = 300, sc = 1) => group({ x, y, s: sc }, () => flag({ pole, w: 170, h: 116, stripes: [BRG], emblem: (w, h) => { poly([[w * 0.1, h / 2], [w / 2, h * 0.1], [w * 0.9, h / 2], [w / 2, h * 0.9]], BRY, 0); ell(w / 2, h / 2, h * 0.22, h * 0.22, BRB, 0); } }));
const frFlag = (x, y = 0, pole = 300, sc = 1) => group({ x, y, s: sc }, () => flag({ pole, w: 170, h: 116, stripes: [FRB, "#fff", FRR], dir: "v" }));
/** small rigid flag (for masts) */
const mini = (x, y, kind, s = 1) => group({ x, y, s }, () => {
  line([[0, 0], [0, -70]], INK, 5);
  if (kind === "br") { rect(0, -70, 72, 48, BRG, 3, 3); poly([[8, -46], [36, -64], [64, -46], [36, -28]], BRY, 0); ell(36, -46, 10, 10, BRB, 0); }
  else { rect(0, -70, 24, 48, FRB, 0, 0); rect(24, -70, 24, 48, "#fff", 0, 0); rect(48, -70, 24, 48, FRR, 0, 0); rect(0, -70, 72, 48, null, 3, 3); }
});
/** steel warship with the nation's flag on the mast; name is drawn unmirrored */
const navio = ({ x = 0, y = 0, s = 1, flip, kind = "br", name = "", color } = {}) => {
  if (s < 0.05) return;
  warship({ x, y, s, flip, color: color ?? (kind === "br" ? "#7d8a8f" : "#6f7d96") });
  const d = flip ? -1 : 1; mini(x - 30 * s * d, y - 286 * s, kind, Math.max(0.8, s * 1.1));
  if (name) text(name, x - 10 * s * d, y - 30 * s, 36 * s, "#fff", 240 * s);
};
/** 1960s Breton lobster boat: small wooden hull, wheelhouse, French flag */
const barco = ({ x = 0, y = 0, s = 1, flip, color = "#3f66ad", net = 0 } = {}) => group({ x, y: y + wob(0.4, x) * 6, s, flip, r: wob(0.3, x) * 2 }, () => {
  line([[60, -60], [60, -260]], "#5a3a24", 8); line([[60, -250], [150, -150]], INK, 3);
  poly([[-170, -70], [170, -80], [130, 10], [-140, 10]], color); line([[-160, -48], [160, -56]], "#f1e3c2", 9);
  rect(-110, -150, 110, 82, "#f1e3c2", 6); rect(-92, -136, 34, 28, "#7fb6d9", 3, 3); rect(-50, -136, 34, 28, "#7fb6d9", 3, 3); rect(-120, -162, 130, 16, "#c04a35", 4);
  mini(-170, -66, "fr", 0.8);
  if (net > 0) { const ny = lerp(40, -120, net); line([[150, -150], [150, ny - 40]], INK, 3); curve([[110, ny - 40], [100, ny], [150, ny + 30], [200, ny], [190, ny - 40]], INK, 3, "rgba(240,230,200,.55)"); for (let i = 0; i < 3; i++) group({ x: 128 + i * 22, y: ny + 6 - (i % 2) * 14, s: 0.2, r: 30 }, () => lobster({ face: "scared" })); }
});
/** 1960s patrol plane, facing right */
const plane = ({ x = 0, y = 0, s = 1 } = {}) => group({ x, y: y + wob(0.6, x) * 6, s }, () => {
  poly([[-130, -10], [-178, -70], [-150, -70], [-100, -12]], "#8d97a3");
  ell(0, 0, 160, 28, "#a9b2bd"); ell(124, -6, 34, 16, "#7fb6d9", 3);
  poly([[-30, -6], [40, -6], [10, 70], [-40, 70]], "#8d97a3");
  ell(-60, 0, 16, 16, BRG, 3); ell(-60, 0, 10, 10, BRY, 0); ell(-60, 0, 5, 5, BRB, 0);
  ell(166, 0, 6, 30, "rgba(42,26,51,.35)", 0);
});

// people: Brazilian diplomat (green and yellow), French diplomat (blue with red trim), Brazilian admiral (white), French officer (navy)
const brasileiro = (o) => person({ coat: "#2f8c4a", trim: BRY, pants: "#2d3a30", hair: "#2d2430", moustache: "#2d2430", ...o });
const frances = (o) => person({ coat: FRB, trim: FRR, pants: "#2a2d40", hair: "#8f8a88", hat: ["beret", "#2a2530"], ...o });
const almirante = (o) => person({ coat: "#f4f1ea", trim: "#e8c45a", pants: "#f4f1ea", hat: ["cap", "#f4f1ea"], hair: "#8f8a88", moustache: "#8f8a88", ...o });
const oficialFr = (o) => person({ coat: "#1f2f5c", trim: "#e8c45a", pants: "#1f2f5c", hat: ["kepi", "#1f2f5c"], hair: "#5b3a26", ...o });
const rock = (x, w = 260) => curve([[x - w / 2, 20], [x - w * 0.4, -30], [x - w * 0.1, -46], [x + w * 0.3, -36], [x + w / 2, 20]], INK, 4, "#8f8a99");
const wide = (str, x, y, c, s = 1, r = 0) => group({ x, y, s, r }, () => { rect(-290, -62, 580, 124, "#fdf6e6", 16); text(str, 0, 5, 66, c, 540); });
const board = (str, x, y, c, s = 1, r = 0) => group({ x, y, s, r }, () => { rect(-140, -50, 280, 100, "#fdf6e6", 14); text(str, 0, 4, 58, c, 250); });
const stamp = (str, x, y, u, c = "#c8302c", r = -12) => { if (u <= 0) return; group({ x, y, r, s: lerp(1.8, 1, clamp(u)) }, () => { rect(-170, -54, 340, 108, "rgba(255,255,255,.55)", 12, 0); rect(-170, -54, 340, 108, null, 12, 9); text(str, 0, 4, 64, c, 300); }); };

export default {
  hook: "GUERRA DA LAGOSTA",
  music: { bpm: 116, key: 48 },
  scenes: [
    // 1 hook: two warships aiming at one lobster on a rock
    { theme: "day", place: "sea", cam: [[0, 1.2], [0, 1.28]], shake: ["guerra"], sfx: [["whoosh", "Brasil"], ["crash", "guerra"], ["sting", "lagostas"]], draw(s) {
      navio({ x: -330, y: 10, s: 0.6 + 0.04 * s.pop("Brasil"), kind: "br" });
      navio({ x: 330, y: 10, s: 0.6 + 0.04 * s.pop("França"), kind: "fr", flip: true });
      if (s.after("guerra")) { burst(-200, -100, s.once("guerra", 0.5), 0.4); burst(200, -100, s.once("guerra", 0.5), 0.4); smoke(-200, -90, s.once("guerra", 1.2), 0.45, "250,240,230"); smoke(200, -90, s.once("guerra", 1.2), 0.45, "250,240,230"); }
      rock(0, 330);
      lobster({ x: 10, y: -40, s: 1.0, face: s.after("guerra") ? "scared" : "smile", jump: s.hop("lagostas", 70) + s.hop("guerra", 30), tail: s.after("guerra") ? wob(4) * 0.4 : 0 });
      group({ x: -380, y: -390, s: 0.7 + 0.3 * s.pop("Brasil") }, () => brFlag(0, 0, 0, 1));
      group({ x: 380, y: -390, s: 0.7 + 0.3 * s.pop("França") }, () => frFlag(-170, 0, 0, 1));
    } },
    // 2 the question: does a lobster walk or swim?
    { theme: "purple", place: "room", cam: [[0, 1.35], [0, 1.45]], sfx: [["ting", "pergunta"], ["thunk", "anda"], ["splash", "nada"]], draw(s) {
      const sw = s.ramp("nada", 0.5);
      lobster({ x: lerp(60, -40, s.ramp("anda", 0.8)), y: -sw * 120, s: 1.25, walk: s.after("anda") && !s.after("nada"), face: s.after("nada") ? "shock" : "neutral", look: 0, tail: s.after("nada") ? wob(3) * 0.6 : 0, r: -sw * 8 });
      group({ x: 0, y: -560, s: s.pop("pergunta") }, () => { ell(0, 0, 80, 80, "#ffd84a", 6); text("?", 0, 8, 120, INK); });
      board("ANDA?", -230, -420, "#2f8c4a", 0.9 * s.pop("anda"), -6);
      board("NADA?", 230, -420, FRB, 0.9 * s.pop("nada"), 6);
      if (s.after("nada")) for (let i = 0; i < 4; i++) ell(170 + i * 24, -240 - ((s.since("nada") * 140 + i * 40) % 200), 12 - i * 2, 12 - i * 2, "rgba(200,230,255,.8)", 3);
    } },
    // 3 French boats hauling lobsters off the Northeast coast
    { theme: "day", place: "shore", cam: [[60, 1.2], [120, 1.25]], sfx: [["splash", "pescavam"], ["ting", "Nordeste"]], draw(s) {
      for (const [px, h] of [[-330, 330], [-200, 270]]) { curve([[px, 0], [px + 14, -h * 0.5], [px + 40, -h]], INK, 18); curve([[px, 0], [px + 14, -h * 0.5], [px + 40, -h]], "#9a6a3a", 11); for (let k = 0; k < 5; k++) group({ x: px + 40, y: -h, r: k * 72 + wob(0.5, px) * 6 }, () => curve([[0, 0], [50, -24], [100, 6]], INK, 4, "#4f9a48")); }
      group({ x: -130, y: -470, s: s.pop("Nordeste") }, () => board("NORDESTE", 0, 0, "#2f8c4a", 0.85));
      barco({ x: 330, y: 0, s: 1.0, net: s.ramp("pescavam", 1.0) });
    } },
    // 4 Brazil: it walks on the seabed, so it's ours
    { theme: "wood", place: "room", cam: [[60, 1.3], [80, 1.38]], sfx: [["brush", "anda"], ["thunk", "nossa"]], draw(s) {
      rect(-120, -620, 560, 330, "#2f5a46", 10, 8); line([[-90, -340], [410, -340]], "#e9efe6", 5); text("FUNDO", 340, -312, 30, "#e9efe6", 120);
      group({ x: lerp(0, 250, s.ramp("anda", 1.2)), y: -342, s: 0.55 }, () => lobster({ walk: s.after("anda"), face: "smile" }));
      if (s.after("anda")) arrow(-60, -560, 300, -560, "#e9efe6", s.once("anda", 0.6));
      brasileiro({ x: -250, h: 320, face: s.after("nossa") ? "smug" : "talk", arms: ["down", s.after("nossa") ? "cheer" : "point"] });
      stamp("É NOSSA!", 170, -180, s.ramp("nossa", 0.25), BRG);
      group({ x: -130, y: 0, s: 0.6 * (0.4 + 0.6 * s.pop("disse")) }, () => brFlag(0, 0, 300, 1));
    } },
    // 5 France: it jumps, so it's a fish
    { theme: "teal", cam: [[0, 1.3], [0, 1.38]], sfx: [["whoosh", "pula"], ["ting", "peixe"]], draw(s) {
      const j = s.after("pula") ? Math.abs(Math.sin(s.since("pula") * 4.2)) * 220 : 0;
      lobster({ x: -130, s: 1.1, jump: j, tail: j > 20 ? 0.7 : 0, face: s.after("peixe") ? "shock" : "neutral" });
      frances({ x: 290, flip: true, h: 320, face: s.after("pula") ? "smug" : "talk", arms: [s.after("respondeu") ? "cheer" : "down", "point"], hold: () => group({ s: 0.9 }, () => mini(0, 0, "fr", 1)) });
      if (s.after("peixe")) group({ x: -60, y: -560, s: s.pop("peixe") }, () => { rect(-160, -60, 320, 120, "#fdf6e6", 16); curve([[-120, 0], [-80, -30], [-20, -30], [10, 0], [-20, 30], [-80, 30]], INK, 4, "#7fb6d9"); poly([[-120, 0], [-150, -26], [-150, 26]], "#7fb6d9"); ell(-30, -6, 5, 5, INK, 0); text("PEIXE", 80, 4, 52, FRB, 140); });
    } },
    // 6 the admiral: then a kangaroo is a bird
    { theme: "golden", cam: [[40, 1.25], [40, 1.32]], sfx: [["thunk", "canguru"], ["laugh_hits", "ave"]], draw(s) {
      almirante({ x: -250, h: 330, face: s.after("canguru") ? "smug" : "talk", arms: ["down", s.after("então") ? "point" : "hip"] });
      const k = s.ramp("canguru", 0.5);
      kangaroo({ x: lerp(620, 200, k), s: 1.1, jump: k < 1 && s.after("canguru") ? Math.abs(Math.sin(s.since("canguru") * 9)) * 90 : s.hop("ave", 60), wings: 1.4 * s.ramp("ave", 0.35), face: s.after("ave") ? "shock" : "smile" });
      if (s.after("ave")) board("AVE?", 220, -620, "#c8302c", 0.9 * s.pop("ave"), 5);
    } },
    // 7 Brazil arrests three French boats
    { theme: "day", place: "sea", cam: [[70, 1.3], [90, 1.34]], sfx: [["snap", "prendeu"], ["ting", "três"]], draw(s) {
      navio({ x: -140, y: 10, s: 0.62, kind: "br" });
      for (let i = 0; i < 3; i++) { const bx = 140 + i * 130; barco({ x: bx, y: 6, s: 0.46 * s.pop(s.at("três") - 0.3 + i * 0.12) || 0.01, color: ["#3f66ad", "#c04a35", "#4b8f5c"][i] }); if (s.after("prendeu")) line([[20, -50], [lerp(20, bx - 70, s.ramp("prendeu", 0.4)), -30]], "#c9a26a", 7); }
      group({ x: 330, y: -470, s: s.pop("três") }, () => { ell(0, 0, 80, 80, "#fdf6e6", 6); text("3", 0, 8, 110, "#c8302c"); });
      if (s.after("prendeu")) stamp("PRESOS!", 40, -340, s.ramp("prendeu", 0.25));
    } },
    // 8 France sends a warship: the Tartu
    { theme: "olive", place: "sea", cam: [[0, 1.3], [40, 1.36]], shake: ["guerra"], sfx: [["rumble", "mandou"], ["sting", "guerra"]], draw(s) {
      const k = s.ramp(0, 1.3);
      navio({ x: lerp(300, 100, k), y: 10, s: 0.85, kind: "fr", flip: true, name: "TARTU" });
      if (s.after("guerra")) { burst(-60, -120, s.once("guerra", 0.5), 0.4); smoke(-60, -110, s.once("guerra", 1.3), 0.4, "250,240,230"); }
      group({ x: -300, y: 0, s: 0.42 }, () => barco({ flip: false }));
      if (s.after("guerra")) wide("NAVIO DE GUERRA", 40, -580, FRB, 0.75 * s.pop("guerra"), -4);
    } },
    // 9 Brazil answers with destroyers and planes
    { theme: "day", place: "sea", cam: [[-20, 1.22], [0, 1.26]], sfx: [["whoosh", "destróieres"], ["rumble", "aviões"]], draw(s) {
      navio({ x: lerp(-330, -200, s.ramp(0, 0.9)), y: 10, s: 0.6, kind: "br" });
      navio({ x: 220, y: 10, s: 0.55 * s.pop("destróieres"), kind: "br", color: "#8a979c" });
      const p = s.ramp("aviões", 1.4);
      plane({ x: lerp(-760, 120, p), y: -560, s: 1.0 });
      plane({ x: lerp(-1000, -160, p), y: -400, s: 0.75 });
    } },
    // 10 face to face at sea
    { theme: "dusk", place: "sea", cam: [[0, 1.3], [0, 1.5]], shake: ["frente"], sfx: [["creak", "ficaram"], ["sting", "frente"]], draw(s) {
      const k = s.ramp(0, 1.4);
      navio({ x: lerp(-520, -300, k), y: 10, s: 0.55, kind: "br" });
      navio({ x: lerp(520, 300, k), y: 10, s: 0.55, kind: "fr", flip: true });
      for (const d of [-1, 1]) if (s.after("frente")) group({ x: d * 220, y: -420, s: s.pop("frente") }, () => { text("!", 0, 0, 120, "#ffd84a"); });
      group({ x: 0, y: 30, s: 0.5 }, () => lobster({ y: lerp(80, 0, s.ramp("mar", 0.4)), face: "scared", look: 0 }));
    } },
    // 11 the commanders just salute and sail on
    { theme: "dusk", place: "sea", cam: [[0, 1.35], [0, 1.4]], sfx: [["ting", "continência"], ["whoosh", "seguiram"]], draw(s) {
      const go = s.ramp("seguiram", 1.0);
      for (const d of [-1, 1]) group({ x: d * (230 + go * 220) }, () => {
        rect(-170, -30, 340, 50, d < 0 ? "#7d8a8f" : "#6f7d96", 6); line([[-170, -110], [170, -110]], INK, 5); for (let i = 0; i < 6; i++) line([[-160 + i * 64, -110], [-160 + i * 64, -30]], INK, 4);
      });
      const sal = s.after("continência");
      almirante({ x: -230 - go * 220, y: -30, h: 300, face: sal ? "smile" : "neutral", arms: ["down", sal ? 172 : "down"] });
      oficialFr({ x: 230 + go * 220, y: -30, h: 300, flip: true, face: sal ? "smile" : "neutral", arms: ["down", sal ? 172 : "down"] });
      mini(-380 - go * 220, -40, "br", 1.1); mini(320 + go * 220, -40, "fr", 1.1);
      if (s.after("bateram")) wide("NENHUM TIRO", 0, -560, "#4b8f5c", 0.8 * s.pop("bateram"));
    } },
    // 12 punchline: the lobster alone on its rock
    { theme: "golden", place: "sea", cam: [[0, 1.3], [20, 1.6]], sfx: [["ting", "lagosta"], ["laugh_hits", "Ninguém"], ["thunk", "perguntou"]], draw(s) {
      navio({ x: -430 - s.t * 40, y: 0, s: 0.25, kind: "br" }); navio({ x: 430 + s.t * 40, y: 0, s: 0.25, kind: "fr", flip: true });
      rock(0, 330);
      const n = s.after("Ninguém");
      lobster({ x: 10, y: -30, s: 1.1, face: n ? "sad" : "neutral", look: n ? Math.sin(s.since("Ninguém") * 4) : 0, jump: s.hop("lagosta", 40) });
      if (s.after("perguntou")) { group({ x: -150, y: -30, s: 0.45 * s.pop("perguntou") }, () => brFlag(-170, 0, 260, 1)); group({ x: 160, y: -30, s: 0.45 * s.pop(s.at("perguntou") + 0.2) }, () => frFlag(0, 0, 260, 1)); }
      group({ x: 120, y: -470, s: s.pop("lagosta") }, () => bubble("E EU?", { y: 0, w: 230 }));
    } },
  ],
};
