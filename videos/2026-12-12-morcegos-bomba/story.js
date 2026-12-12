import { person, crowd, sign, paper, bubble, burst, smoke, fire, zzz, bulb, coin, flag, table, crate, text, rect, ell, line, poly, arc, curve, group, lerp, rnd, shade, INK } from "../../engine/lib.js";

const FUR = "#6a5468", WING = "#4a3a50";
/** Mexican free-tailed bat facing the viewer. flap: wing speed (0 = wings still), bomb: tiny incendiary under the belly, lit: spark on the fuse */
const bat = ({ x = 0, y = 0, s = 1, t = 0, flap = 3, bomb = false, lit = false, face = "smile", seed = 1, r = 0 } = {}) => group({ x, y, s, r }, () => {
  const w = flap ? Math.sin(t * flap * 6.28 + seed * 1.9) : 0.2;
  for (const k of [-1, 1]) poly([[k * 14, -10], [k * 60, -46 - 34 * w], [k * 112, -18 - 44 * w], [k * 96, 8 - 20 * w], [k * 78, 0 - 12 * w], [k * 62, 14 - 8 * w], [k * 44, 6], [k * 20, 16]], WING, 4);
  if (bomb) { line([[-8, 14], [-6, 34]], "#d8c9a0", 3); line([[8, 14], [6, 34]], "#d8c9a0", 3); rect(-13, 30, 26, 40, "#9aa0a8", 10, 3.5); rect(-13, 44, 26, 7, "#c8302c", 2, 0); if (lit) { line([[0, 70], [4, 80]], INK, 3); ell(5, 84, 7 + 3 * Math.sin(t * 30), 7 + 3 * Math.sin(t * 30), "#ffd84a", 2); } }
  ell(0, 0, 24, 30, FUR);
  for (const k of [-1, 1]) poly([[k * 8, -44], [k * 24, -76], [k * 26, -42]], FUR, 3.5);
  ell(0, -40, 23, 21, shade(FUR, 1.1));
  if (face === "sleep") for (const k of [-1, 1]) line([[k * 9 - 5, -42], [k * 9 + 5, -42]], INK, 3);
  else for (const k of [-1, 1]) { const rr = face === "shock" ? 7.5 : 6; ell(k * 9, -43, rr, rr, "#fff", 2.2); ell(k * 9, -42, 2.8, 2.8, INK, 0); }
  if (face === "smug") arc(2, -32, 6, 0.2, 1.9, INK, 2.6); else if (face === "shock") ell(0, -30, 4, 5, "#7a1f35", 2); else if (face !== "sleep") arc(0, -33, 6, 0.3, Math.PI - 0.3, INK, 2.6);
  if (face !== "sleep") for (const k of [-1, 1]) poly([[k * 4, -29], [k * 7, -23], [k * 1, -28]], "#fff", 1.5);
});
/** bat hanging upside down, wings wrapped, asleep */
const hanging = (x, y, s = 1, t = 0, bomb = false, lit = false) => group({ x, y, s }, () => {
  line([[0, 0], [0, 12]], INK, 4);
  curve([[-26, 14], [-30, 50], [-18, 86], [0, 94], [18, 86], [30, 50], [26, 14]], INK, 4, WING);
  ell(0, 92, 18, 16, shade(FUR, 1.1)); for (const k of [-1, 1]) poly([[k * 6, 104], [k * 20, 126], [k * 21, 100]], FUR, 3); for (const k of [-1, 1]) line([[k * 8 - 4, 90], [k * 8 + 4, 90]], INK, 2.6);
  if (bomb) { rect(-11, 26, 22, 32, "#9aa0a8", 9, 3); rect(-11, 36, 22, 6, "#c8302c", 2, 0); if (lit) ell(0, 22, 5 + 2 * Math.sin(t * 30), 5 + 2 * Math.sin(t * 30), "#ffd84a", 2); }
});
const SUIT = "#6d5a48";
/** fedora drawn over a standing person of height h at x (flip-safe) */
const fedora = (x, h, c = "#4a3b30", y = 0) => group({ x, y, s: h / 200 }, () => { ell(0, -168, 52, 10, c, 3.5); rect(-30, -206, 60, 40, c, 12, 3.5); line([[-30, -176], [30, -176]], "#2a2028", 6); });
const adams = (o) => { const h = o.h ?? 300; person({ coat: SUIT, trim: "#e9e2d0", pants: "#4a3e36", hair: "#4a3326", moustache: "#4a3326", seed: 4, ...o }); if (!o.noHat) fedora(o.x ?? 0, h, "#4a3b30", (o.y ?? 0) - (o.jump ?? 0) * h / 200); };
const soldier = (o) => person({ coat: "#6b6e3c", trim: "#4f5230", pants: "#5a5c34", hat: ["helmet", "#5f6438"], hair: "#3a2c24", ...o });
const scientist = (o) => person({ coat: "#f1f1ec", trim: "#c8c8c0", pants: "#3a3546", hair: "#8f8a88", ...o });
const officer = (o) => person({ coat: "#1f2c4a", trim: "#e8c45a", pants: "#1f2c4a", hat: ["cap", "#f4f1ea"], hair: "#8f8a88", ...o });
const usFlag = (x, y = 0, pole = 420) => flag({ x, y, pole, w: 200, h: 124, stripes: Array.from({ length: 13 }, (_, i) => (i % 2 ? "#fff" : "#c8302c")), emblem: (w, h) => { rect(0, 0, w * 0.42, h * 0.54, "#2f4a8a", 0, 0); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) ell(10 + j * 18, 11 + i * 21, 3.5, 3.5, "#fff", 0); } });

/** long wooden army barracks; burn 0..1 */
const barracks = (x, w = 520, burn = 0, s = 1) => group({ x, s }, () => {
  const wall = burn > 0.6 ? "#4a4044" : "#d9c79a"; rect(-w / 2, -190, w, 190, wall, 4); poly([[-w / 2 - 26, -186], [w / 2 + 26, -186], [w / 2 - 20, -270], [-w / 2 + 20, -270]], burn > 0.6 ? "#2f2a30" : "#5f6a4a");
  for (let i = 0; i < 4; i++) rect(-w / 2 + 40 + i * (w - 80) / 3.6, -150, 58, 58, burn > 0.3 ? "#ff9a3a" : "#4a6d94", 3); rect(w / 2 - 90, -120, 58, 120, "#6b4528", 4);
});
/** wooden control tower with a glass cab */
const tower = (x, burn = 0, s = 1) => group({ x, s }, () => {
  const wood = burn > 0.6 ? "#3a3236" : "#a8713f";
  for (const k of [-1, 1]) line([[k * 70, 0], [k * 40, -440]], wood, 16); line([[-62, -150], [58, -300]], wood, 9); line([[62, -150], [-58, -300]], wood, 9);
  rect(-80, -540, 160, 110, burn > 0.6 ? "#2f2a30" : "#e9e2d0", 6); rect(-66, -526, 132, 60, burn > 0.3 ? "#ff9a3a" : "#9ccbe8", 4, 3); poly([[-96, -540], [96, -540], [60, -580], [-60, -580]], burn > 0.6 ? "#2f2a30" : "#c04a35");
});
/** Japanese-style wooden house with an upturned roof; burn 0..1 */
const jhouse = (x, s = 1, burn = 0) => group({ x, s }, () => {
  const ch = burn > 0.6; rect(-120, -170, 240, 170, ch ? "#4a4044" : "#c8a070", 3); for (const k of [-70, 0, 70]) { rect(k - 30, -140, 60, 90, ch ? "#3a3236" : "#f6eedb", 2, 3); line([[k, -140], [k, -50]], "#8a6236", 3); line([[k - 30, -95], [k + 30, -95]], "#8a6236", 3); }
  curve([[-170, -160], [-120, -176], [0, -250], [120, -176], [170, -160], [150, -184], [0, -270], [-150, -184]], INK, 4, ch ? "#2a2428" : "#5a4a52");
});
const cave = (x, s = 1) => group({ x, s }, () => { curve([[-330, 0], [-300, -300], [-150, -470], [60, -480], [250, -360], [330, 0]], INK, 5, "#8a7a6a"); curve([[-150, 0], [-130, -190], [-40, -260], [70, -250], [150, -170], [160, 0]], INK, 4, "#2a2030"); for (const [a, b] of [[-240, -220], [190, -280], [-90, -380]]) ell(a, b, 30, 14, "#7a6a5a", 3); });
const car41 = ({ x = 0, s = 1, t = 0, seat } = {}) => group({ x, s }, () => {
  curve([[-250, -60], [-240, -130], [-150, -150], [-90, -240], [60, -244], [120, -160], [240, -140], [262, -70], [250, -60]], INK, 4, "#2f4a6a");
  poly([[-80, -226], [50, -230], [100, -160], [-140, -156]], "#9ccbe8", 3.5); seat?.(); poly([[-246, -150], [244, -150], [262, -70], [250, -60], [-250, -60]], "#2f4a6a", 0); line([[-250, -150], [244, -150]], INK, 3); line([[-24, -228], [-24, -156]], INK, 6);
  for (const wx of [-150, 150]) { ell(wx, -50, 50, 50, "#2a2530", 4); ell(wx, -50, 22, 22, "#c8c8c0", 3); line([[wx, -50], [wx + Math.cos(t * 9) * 20, -50 + Math.sin(t * 9) * 20]], INK, 3); }
  ell(246, -110, 13, 13, "#f2e08a", 3);
});
const whiteHouse = (x, s = 1) => group({ x, s }, () => {
  rect(-300, -260, 600, 260, "#f6f4ee", 3); poly([[-130, -260], [130, -260], [0, -340]], "#f6f4ee"); for (let i = 0; i < 6; i++) rect(-118 + i * 44, -250, 18, 250, "#e2ded4", 2, 3);
  for (const k of [-250, -190, 190, 250]) rect(k - 18, -210, 36, 60, "#7a8aa0", 2, 3); for (const k of [-250, -190, 190, 250]) rect(k - 18, -110, 36, 60, "#7a8aa0", 2, 3); rect(-320, -270, 640, 14, "#e2ded4", 2, 3);
});
const envelope = (x, y, s = 1, r = 0) => group({ x, y, s, r }, () => { rect(-70, -45, 140, 90, "#fdf6e6", 6); line([[-70, -45], [0, 8], [70, -45]], INK, 3.5); });
/** 1940s refrigerator; open 0..1 swings the door, then shows the shelf of sleeping bats */
const fridge = (x, open = 0, t = 0, s = 1) => group({ x, s }, () => {
  rect(-130, -520, 260, 520, "#f2f2ec", 50); rect(-110, -40, 220, 30, "#c8c8c0", 6, 3);
  if (open > 0.3) { rect(-106, -480, 212, 420, "#cfe6f2", 30); for (const yy of [-330, -190]) line([[-104, yy], [104, yy]], "#9aa8b0", 6); for (let i = 0; i < 4; i++) { hanging(-75 + i * 50, -460, 0.5); hanging(-75 + i * 50, -320, 0.5); } for (let i = 0; i < 8; i++) ell(-90 + rnd(i) * 180, -470 + ((rnd(i + 3) * 400 + t * 60) % 400), 5, 5, "#fff", 0); }
  group({ x: -130, sx: Math.max(0.12, 1 - open), y: 0 }, () => { rect(0, -520, 260, 470, "#f6f6f0", 46); rect(210, -360, 18, 100, "#b8bcc4", 6, 3); });
  if (open > 0.3) group({ x: -130, sx: -0.55 }, () => { rect(0, -520, 260, 470, "#e8e8e2", 46); });
});
const calendar = (x, y, year, s = 1, month = "") => group({ x, y, s }, () => { rect(-130, -170, 260, 300, "#fdf6e6", 10); rect(-130, -170, 260, 80, "#c8302c", 10); text(month || "ANO", 0, -128, 42, "#fff", 220); text(year, 0, 20, 92, INK, 230); for (const k of [-60, 60]) ell(k, -170, 10, 10, "#8f8a99", 3); });
const flames = (x, y, s, u) => { if (u <= 0) return; fire(x, y, s * Math.min(1, u * 1.5)); fire(x - 60 * s, y + 10, s * 0.7 * Math.min(1, u * 1.5)); fire(x + 60 * s, y + 10, s * 0.75 * Math.min(1, u * 1.5)); };

export default {
  music: { bpm: 112, key: 47 },
  scenes: [
    // 1 hook: armed bats set an American base on fire
    { theme: "dusk", cam: [[0, 1.2], [30, 1.3]], shake: ["incendiaram"], sfx: [["whoosh", 0.2], ["crash", "incendiaram"]], draw(s) {
      usFlag(-330, 0, 400);
      const b = s.ramp("incendiaram", 0.8); barracks(80, 480, b);
      flames(0, -270, 1.2, b); flames(220, -270, 1.0, s.ramp(s.at("incendiaram") + 0.4, 0.8)); smoke(100, -380, (s.t * 0.4) % 1, 1, "80,70,80");
      for (let i = 0; i < 4; i++) bat({ x: -260 + i * 170 + Math.sin(s.t * 2 + i) * 30, y: -560 - (i % 2) * 120, s: 0.85, t: s.t, bomb: true, lit: true, seed: i, face: "smug" });
      soldier({ x: -220, face: s.after("base") ? "scared" : "shock", arms: s.after("exército") ? ["up", "up"] : ["down", "down"], jump: s.hop("base", 50) });
    } },
    // 2 a dentist at a bat cave
    { theme: "golden", cam: [[-40, 1.2], [0, 1.3]], sfx: [["ting", "dentista"], ["whoosh", "morcegos"]], draw(s) {
      cave(190, 1);
      adams({ x: -240, face: s.after("morcegos") ? "shock" : "smile", arms: ["down", s.after("dentista") ? "point" : "down"] });
      group({ x: -240, y: -560, s: s.pop("dentista") }, () => { ell(0, 0, 80, 80, "#fff", 5); curve([[-36, -34], [0, -44], [36, -34], [30, 10], [16, 46], [4, 14], [-4, 14], [-16, 46], [-30, 10]], INK, 4, "#fdfcf6"); });
      if (s.after("morcegos")) for (let i = 0; i < 9; i++) { const u = Math.min(1, s.since("morcegos") * 0.9 + rnd(i) * 0.25); bat({ x: lerp(200, -50 + rnd(i + 4) * 450, u), y: lerp(-110, -330 - rnd(i + 1) * 380, u), s: 0.35 + 0.25 * u, t: s.t, seed: i, flap: 4 }); }
    } },
    // 3 the radio in the car: Pearl Harbor
    { theme: "night", place: "road", cam: [[0, 1.25], [20, 1.3]], shake: ["atacou"], sfx: [["creak", 0.2], ["rumble", "atacou"]], draw(s) {
      car41({ x: lerp(-80, 40, s.u), s: 1.05, t: s.t, seat: () => adams({ x: -40, y: -60, h: 180, walk: false, face: s.after("atacou") ? "shock" : "smile", noHat: false }) });
      group({ x: 160, y: -560, s: s.pop("rádio") }, () => { rect(-140, -90, 280, 180, "#8a5a34", 30); ell(-55, 0, 52, 52, "#d9c79a", 4); for (let k = -1; k < 2; k++) line([[-90, k * 22], [-20, k * 22]], "#8a6236", 4); rect(20, -40, 90, 50, "#f2e08a", 6, 3); line([[40 + 40 * s.u, -36], [40 + 40 * s.u, 6]], "#c8302c", 4); ell(45, 50, 14, 14, "#3a3040", 3); ell(90, 50, 14, 14, "#3a3040", 3); });
      if (s.after("Pearl")) group({ x: 120, y: -830, s: s.pop("Pearl") }, () => bubble("PEARL HARBOR!", { x: 0, y: 0, w: 480, size: 52 }));
      burst(160, -560, s.once("atacou", 0.5), 0.7, "#ff8a5a");
    } },
    // 4 the idea: a bat with a tiny bomb
    { theme: "wood", place: "room", cam: [[0, 1.3], [0, 1.4]], sfx: [["ting", "ideia"], ["sting", "bombinhas"]], draw(s) {
      adams({ x: -230, walk: false, face: s.after("ideia") ? "laugh" : "neutral", arms: ["down", s.after("bombinhas") ? "point" : "hip"] });
      if (s.after("ideia")) bulb({ x: -230, y: -560, s: s.pop("ideia") * 1.2 });
      bat({ x: 190, y: -380, s: 1.6 * s.pop("prender", 0.4) + 0.001, t: s.t, bomb: s.after("bombinhas"), lit: s.after("bombinhas"), flap: 2, face: s.after("bombinhas") ? "shock" : "smile" });
      if (s.after("bombinhas")) burst(190, -230, s.once("bombinhas", 0.4), 0.4);
    } },
    // 5 released over Japan, they hide under wooden roofs
    { theme: "night", cam: [[0, 1.2], [0, 1.3]], sfx: [["whoosh", "Soltos"], ["leaves", "telhados"]], draw(s) {
      jhouse(-210, 1); jhouse(210, 1.05);
      for (let i = 0; i < 6; i++) { const tx = (i < 3 ? -210 : 210) + ((i % 3) - 1) * 110, u = s.ramp(s.at("Soltos") + i * 0.15, 1.6), hid = s.after("telhados") && u >= 1;
        if (hid) hanging(tx, -178, 0.55, s.t, true); else bat({ x: lerp(-60 + i * 30, tx, u), y: lerp(-900, -230, u), s: 0.55, t: s.t, bomb: true, seed: i, flap: 4 }); }
      if (s.after("madeira")) group({ x: 0, y: -620, s: s.pop("madeira") }, () => sign(["MADEIRA"], { w: 300, post: 0 }));
    } },
    // 6 the letter to the White House
    { theme: "day", cam: [[-40, 1.15], [60, 1.2]], sfx: [["whoosh", "escreveu"], ["ting", "Branca"]], draw(s) {
      whiteHouse(240, 0.9); usFlag(240, -306, 160);
      adams({ x: -320, face: "smile", arms: ["down", s.after("escreveu") ? "out" : "hold"] });
      const u = s.ramp("escreveu", 1.0); envelope(lerp(-240, 240, u), lerp(-170, -150, u) - Math.sin(u * Math.PI) * 220, 0.9, u * 360 * (u < 1 ? 1 : 0));
    } },
    // 7 Roosevelt: not a nut
    { theme: "purple", place: "room", cam: [[0, 1.35], [0, 1.45]], sfx: [["ting", "Roosevelt"], ["laugh_hits", "maluco"]], draw(s) {
      usFlag(-280, 0, 460);
      person({ x: 30, h: 360, coat: "#2a3350", trim: "#f4f1ea", pants: "#2a3350", hair: "#a8a4a8", face: s.after("maluco") ? "laugh" : "neutral", arms: ["down", s.after("maluco") ? "point" : "down"] });
      table({ x: 30, w: 420, h: 130, color: "#7a4f30" }); envelope(120, -160, 0.6, -8);
      if (s.after("disse")) group({ x: 90, y: -640, s: s.pop("disse") }, () => bubble(s.after("maluco") ? "NÃO É MALUCO!" : "ESSE HOMEM...", { x: 0, y: 0, w: 480, size: 50, flip: true }));
    } },
    // 8 thousands of bats into the fridge
    { theme: "lab", place: "room", cam: [[0, 1.2], [20, 1.3]], sfx: [["creak", "geladeira"]], draw(s) {
      const o = s.ramp("geladeira", 0.6); fridge(220, o, s.t);
      group({ x: -230, y: 0 }, () => { crate({ s: 1.6, label: "" }); for (let i = 0; i < 6; i++) bat({ x: -60 + (i % 3) * 60, y: -150 - Math.floor(i / 3) * 34 - s.hop(s.at("milhares") + i * 0.1, 30), s: 0.35 * s.pop(s.at("milhares") + i * 0.08), t: s.t, seed: i, flap: 3 }); });
      soldier({ x: -10, h: 300, face: "smile", arms: ["down", s.after("geladeira") ? "point" : "down"] });
      if (o > 0.5) zzz(240, -540, 1);
    } },
    // 9 gluing a tiny bomb on a sleeping bat
    { theme: "lab", place: "room", cam: [[30, 1.45], [30, 1.55]], sfx: [["thunk", "bombinha"]], draw(s) {
      table({ x: 120, w: 380, h: 150, color: "#a8713f" });
      group({ x: 120, y: -230, r: 0 }, () => bat({ s: 1.2, t: s.t, flap: 0, face: "sleep", bomb: s.after("bombinha") }));
      zzz(170, -330, 0.9);
      const reach = s.ramp(s.at("bombinha") - 0.6, 0.6); scientist({ x: -140, face: "smile", arms: ["down", lerp(40, 85, reach)], hold: s.after("bombinha") ? null : () => rect(-12, -6, 24, 34, "#9aa0a8", 9, 3) });
      burst(120, -160, s.once("bombinha", 0.4), 0.3);
    } },
    // 10 May 1943: some escape, armed
    { theme: "golden", cam: [[0, 1.2], [-30, 1.25]], shake: ["escaparam"], sfx: [["creak", "maio"], ["whoosh", "escaparam"]], draw(s) {
      calendar(-290, -520, "1943", 0.8, "MAIO");
      crate({ x: 120, s: 1.5 }); if (s.after("escaparam")) line([[30, -136], [-10, -230]], "#b98a52", 14);
      soldier({ x: -150, face: s.after("escaparam") ? "scared" : "neutral", arms: s.after("escaparam") ? ["up", "up"] : ["down", "down"] });
      if (s.after("escaparam")) for (let i = 0; i < 5; i++) { const u = Math.min(1, s.since("escaparam") * 0.7 + i * 0.05); bat({ x: lerp(120, -200 + i * 130, u), y: lerp(-150, -480 - (i % 2) * 180, u), s: 0.6, t: s.t, bomb: true, lit: true, seed: i, flap: 4, face: "smug" }); }
    } },
    // 11 they sleep under the roofs of the base
    { theme: "dusk", cam: [[0, 1.4], [20, 1.5]], sfx: [["snore", "dormir"], ["ting", "base"]], draw(s) {
      barracks(0, 600, 0);
      for (let i = 0; i < 5; i++) { const u = s.ramp(s.at("dormir") + i * 0.12, 0.8); if (u < 1) bat({ x: lerp(-400 + i * 200, -220 + i * 110, u), y: lerp(-700, -300, u), s: 0.5, t: s.t, bomb: true, seed: i }); else hanging(-220 + i * 110, -186, 0.6, s.t, true, s.after("base")); }
      if (s.after("base")) zzz(0, -380, 0.9);
      sign(["BASE"], { x: 0, y: -268, post: 0, w: 200 });
    } },
    // 12 the control tower and barracks burn
    { theme: "night", cam: [[0, 1.15], [20, 1.2]], shake: ["Queimaram"], flash: "torre", sfx: [["crash", "torre"], ["crash", "alojamentos"]], draw(s) {
      const a = s.ramp("torre", 0.6), b = s.ramp("alojamentos", 0.6);
      tower(-250, a); flames(-250, -560, 0.9, a);
      barracks(170, 420, b); flames(120, -260, 1.1, b); flames(290, -250, 0.9, b);
      smoke(-250, -650, (s.t * 0.4) % 1, 1, "70,60,70");
      soldier({ x: 0, flip: true, walk: 3, face: "scared", arms: ["up", "up"] });
    } },
    // 13 mock Japanese village burns down
    { theme: "desert", cam: [[0, 1.15], [30, 1.2]], sfx: [["whoosh", "teste"], ["crash", "queimou"]], draw(s) {
      const q = s.ramp("queimou", 0.8); jhouse(-150, 0.85, q); jhouse(150, 0.85, s.ramp(s.at("queimou") + 0.3, 0.8));
      flames(-150, -200, 0.8, q); flames(150, -200, 0.8, s.ramp(s.at("queimou") + 0.3, 0.8));
      sign(["TESTE"], { x: -330, w: 160 });
      scientist({ x: 340, flip: true, face: s.after("queimou") ? "laugh" : "neutral", arms: ["down", s.after("queimou") ? "cheer" : "down"] });
      for (let i = 0; i < 3; i++) bat({ x: -200 + i * 200, y: lerp(-800, -500, s.ramp("teste", 1)), s: 0.45, t: s.t, bomb: true, seed: i });
    } },
    // 14 but only ready in 1945
    { theme: "teal", place: "room", cam: [[0, 1.35], [0, 1.4]], sfx: [["ting", "pronto"], ["thunk", "cinco"]], draw(s) {
      const y = s.after("cinco") ? "1945" : s.after("mil") ? "1944" : "1943";
      calendar(160, -480, y, 1.15, "PRONTO");
      officer({ x: -200, face: s.after("cinco") ? "angry" : "neutral", arms: s.after("cinco") ? ["hip", "hip"] : ["down", "point"] });
      burst(-200, -560, s.once("cinco", 0.4), 0.5, "#ff8a5a");
    } },
    // 15 two million dollars, cancelled
    { theme: "wood", place: "room", cam: [[0, 1.3], [0, 1.35]], shake: ["cancelaram"], sfx: [["ting", "dólares"], ["thunk", "cancelaram"]], draw(s) {
      paper({ x: 120, y: -80, w: 360, h: 440, lines: ["X-RAY"] }); bat({ x: 120, y: -270, s: 0.9, t: s.t, bomb: true, flap: 0.5 });
      for (let i = 0; i < 6; i++) coin({ x: -170 + (i % 3) * 70, y: -60 - Math.floor(i / 3) * 70, s: s.pop(s.at("milhões") + i * 0.08) });
      officer({ x: -330, h: 280, face: "sad", arms: ["down", "down"] });
      if (s.after("cancelaram")) group({ x: 120, y: -330, r: -14, s: lerp(2, 1, s.ramp("cancelaram", 0.15)) }, () => { rect(-200, -46, 400, 92, "rgba(255,255,255,.6)", 10, 0); rect(-200, -46, 400, 92, null, 10, 8); text("CANCELADO", 0, 4, 54, "#c8302c", 370); });
    } },
    // 16 punchline: the only base burned was theirs
    { theme: "dusk", cam: [[0, 1.4], [0, 1.5]], shake: ["deles"], sfx: [["sting", "única"], ["thunk", "deles"]], draw(s) {
      barracks(150, 380, 1); smoke(150, -300, (s.t * 0.35) % 1, 0.8, "70,60,70");
      usFlag(-120, 0, 360);
      soldier({ x: -280, face: s.after("deles") ? "angry" : "sad", coat: "#4a4a34", arms: ["down", s.after("deles") ? "point" : "down"] });
      hanging(60, -270, 0.8, s.t); hanging(150, -270, 0.8, s.t); hanging(240, -270, 0.8, s.t);
      if (s.after("deles")) group({ x: 150, y: -560, s: s.pop("deles") }, () => sign(["NOSSA BASE"], { w: 340, post: 0, color: "#e9e2d0" }));
    } },
  ],
};
