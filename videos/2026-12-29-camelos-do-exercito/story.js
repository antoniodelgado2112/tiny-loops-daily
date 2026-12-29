import { ctx, person, animal, crowd, sign, flag, ship, table, tent, crate, coin, paper, bubble, burst, smoke, confetti, text, rect, ell, line, poly, curve, arc, group, lerp, clamp, rnd, shade, INK } from "../../engine/lib.js";

// US Army, 1855-1866: dark blue frock coats, sky-blue trousers, kepis. Confederates in grey. Camels sandy brown.
const BLUE = "#2f4a7a", SKY = "#7f9cc0", GREY = "#8c9096", CAMEL = "#d0a164";
const trooper = (o) => person({ h: 300, coat: BLUE, trim: "#e8c45a", pants: SKY, hat: ["kepi", BLUE], hair: "#5b3a26", ...o });
const rebel = (o) => person({ h: 300, coat: GREY, trim: "#d8d2c0", pants: shade(GREY, 0.8), hat: ["kepi", shade(GREY, 0.85)], hair: "#3a2a20", moustache: "#3a2a20", ...o });
const senator = (o) => person({ h: 310, coat: "#2f2b3a", trim: "#e9e4d8", pants: "#3a3546", hat: ["tophat", "#2a2530"], moustache: "#8f8a88", hair: "#8f8a88", ...o });

/** a camel (faces right) with an optional rider sitting behind the hump and a load on its back */
const camel = ({ x = 0, y = 0, s = 1, flip, face = "smile", walk, jump = 0, r = 0, rider, load = 0, seed = 1, color = CAMEL } = {}) => group({ x, y, s, flip }, () => {
  animal({ kind: "camel", face, walk, jump, r, seed, color });
  group({ y: -jump, r }, () => {
    ell(4, -180, 54, 44, color); // a hump you can see
    if (rider) rect(-104, -186, 64, 18, "#b8323a", 6, 3); // saddle blanket behind the hump
    for (let i = 0; i < load; i++) crate({ x: -6 + (i % 2) * 14, y: -214 - i * 64, s: 0.62, r: (i % 2 ? 4 : -3) });
    if (rider) { line([[-72, -176], [-54, -112]], INK, 18); line([[-72, -176], [-54, -114]], SKY, 12); rider({ x: -74, y: -160, h: 230, sit: true }); }
  });
});
const saguaro = (x, s = 1, y = 0) => group({ x, y, s }, () => { const G = "#5f9a4a"; rect(-24, -300, 48, 300, G, 24); rect(-84, -210, 34, 110, G, 17); rect(-84, -120, 80, 30, G, 15); rect(50, -250, 34, 120, G, 17); rect(4, -150, 80, 30, G, 15); });
const rock = (x, s = 1) => group({ x, s }, () => curve([[-140, 0], [-120, -110], [-40, -170], [60, -150], [130, -80], [150, 0]], INK, 4, "#c27f4e"));
const sun = (x, y, s = 1) => group({ x, y, s }, () => { for (let i = 0; i < 10; i++) { const a = i * 0.628; line([[Math.cos(a) * 80, Math.sin(a) * 80], [Math.cos(a) * 110, Math.sin(a) * 110]], "#ffc93a", 10); } ell(0, 0, 64, 64, "#ffe27a", 4); });
const usflag = (x, pole = 460) => flag({ x, pole, w: 200, h: 126, stripes: ["#c8302c", "#fff", "#c8302c", "#fff", "#c8302c", "#fff", "#c8302c"], emblem: (w, h) => { rect(0, 0, w * 0.42, h * 0.54, "#2f3f80", 0, 0); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) ell(10 + j * 19, 11 + i * 22, 4, 4, "#fff", 0); } });
const canteen = (x, y, s = 1, r = 0) => group({ x, y, s, r }, () => { ell(0, 0, 40, 44, "#8a9aa6", 4); rect(-10, -60, 20, 20, "#5a4a3a", 4); line([[-36, -20], [0, -70], [36, -20]], "#6d4a30", 5); });
const moneybag = (x, y, s = 1) => group({ x, y, s }, () => { curve([[-70, 0], [-80, -80], [-30, -130], [30, -130], [80, -80], [70, 0]], INK, 4, "#c9a86a"); rect(-26, -150, 52, 26, "#a8823e", 6); text("$", 0, -58, 80, "#5a3a14"); });
const gavel = (x, y, a) => group({ x, y, r: a }, () => { line([[0, 0], [0, -90]], "#7a4f30", 10); rect(-36, -114, 72, 34, "#6d4a30", 8); });
const drum = (x, y, s = 1) => group({ x, y, s }, () => { rect(-110, -130, 220, 130, "#c8302c", 10); for (let i = 0; i < 6; i++) line([[-110 + i * 44, -128], [-88 + i * 44, -2]], "#f2c53d", 6); ell(0, -130, 110, 22, "#f6efe0"); });
const calendar = (x, y, label, s = 1) => group({ x, y, s }, () => { rect(-80, -90, 160, 180, "#fdf6e6", 8); rect(-80, -90, 160, 46, "#c8302c", 8); text(label, 0, 22, 60, INK, 140); });

export default {
  hook: "CAMELOS NO EXÉRCITO",
  music: { bpm: 116, key: 47 },
  scenes: [
    // 1 hook: a US soldier in a kepi riding a camel, the troop behind him, from frame 0
    { theme: "desert", cam: [[0, 1.4], [30, 1.48]], sfx: [["ting", "americano"], ["thunk", "tropa"], ["laugh_hits", "camelos"]], draw(s) {
      const fl = s.pop("americano");
      if (fl > 0) group({ x: 290, s: fl }, () => usflag(0, 470));
      camel({ x: -220, s: 0.72, walk: 1.4, seed: 3, face: "smug", rider: (p) => trooper({ ...p, face: "neutral", arms: ["down", 100], seed: 4 }), jump: s.hop("tropa", 26) });
      camel({ x: 60, s: 1.25, walk: 1.4, face: s.after("camelos") ? "laugh" : "smile", rider: (p) => trooper({ ...p, face: s.after("camelos") ? "laugh" : "smile", arms: ["down", "wave"] }), jump: s.hop("camelos", 34) });
    } },
    // 2 teaser: the officer points at the camel, the camel shakes its head
    { theme: "golden", cam: [[60, 1.55], [90, 1.6]], sfx: [["sting", "problema"], ["whoosh", "nem"]], draw(s) {
      trooper({ x: -190, h: 330, face: s.after("problema") ? "angry" : "neutral", arms: ["down", s.after("problema") ? "point" : "down"], moustache: "#5b3a26", seed: 8 });
      const shake = s.after("nem") ? Math.sin(s.since("nem") * 18) * 8 * (1 - clamp(s.since("nem") / 1.2)) : 0;
      camel({ x: 190, s: 1.15, face: s.after("nem") ? "smug" : "shock", r: shake });
      group({ x: -170, y: -540, s: s.pop("problema") }, () => bubble("?", { y: 0, w: 160, size: 80 }));
      if (s.after("nem")) group({ x: 230, y: -560, s: s.pop("nem") }, () => bubble("EU NÃO!", { y: 0, w: 260, flip: true }));
    } },
    // 3 Congress pays thirty thousand dollars
    { theme: "wood", place: "room", cam: [[0, 1.3], [0, 1.4]], shake: ["dólares"], sfx: [["ting", "trinta"], ["thunk", "dólares"], ["ting", "verdade"]], draw(s) {
      table({ x: -60, w: 420 });
      senator({ x: -300, face: s.after("verdade") ? "laugh" : "smile", arms: ["down", "out"] });
      group({ x: -60, y: -142, s: s.pop("trinta") }, () => moneybag(0, 0, 1.1));
      if (s.after("trinta")) group({ x: -60, y: -330, s: s.pop("mil") }, () => { rect(-140, -46, 280, 92, "#fdf6e6", 10); text("$30.000", 0, 2, 58, "#2f7a3a", 250); });
      for (let i = 0; i < 3; i++) coin({ x: -170 + i * 70, y: -170 - s.hop(s.at("dólares") + i * 0.1, 50), s: 0.8 * s.pop(s.at("dólares") + i * 0.1) });
      if (s.after("camelos")) group({ x: 260, y: -40, s: s.pop("camelos") }, () => { paper({ w: 260, h: 320, lines: ["PEDIDO"] }); camel({ x: -10, y: -40, s: 0.62, face: "smug" }); });
    } },
    // 4 a Navy ship brings camels across the sea, heads sticking out of the deck
    { theme: "teal", place: "sea", cam: [[0, 1.2], [80, 1.25]], sfx: [["splash", "navio"], ["ting", "bichos"], ["whoosh", "mediterrâneo"]], draw(s) {
      const sx = lerp(-160, 200, s.u);
      ship({ x: sx, s: 1.25 });
      for (let i = 0; i < 3; i++) { const up = s.pop(s.at("bichos") + i * 0.2); group({ x: sx + (-120 + i * 120) * 1.25, y: -110 - up * 80, s: 1.15 }, () => { line([[0, 60], [20, -30]], INK, 46); line([[0, 60], [20, -30]], CAMEL, 38); group({ x: 26, y: -50 }, () => { ell(0, 0, 34, 32, CAMEL); ell(30, 10, 20, 13, shade(CAMEL, 1.1)); ell(42, 4, 5, 4, INK, 0); ell(6, -8, 7, 7, "#fff", 2); ell(8, -8, 3, 3, INK, 0); for (const k of [-20, 10]) ell(k, -32, 10, 10, CAMEL); }); }); }
      if (s.after("mediterrâneo")) group({ x: sx + 60, y: -620, s: s.pop("mediterrâneo") }, () => bubble("ENJOO...", { y: 0, w: 260 }));
      group({ x: sx + 110, y: -500 }, () => flag({ pole: 1, w: 120, h: 76, stripes: ["#c8302c", "#fff", "#c8302c", "#fff", "#c8302c"] }));
    } },
    // 5 in Texas the camel carries double what a mule carries
    { theme: "desert", cam: [[0, 1.32], [20, 1.38]], shake: ["dobro"], sfx: [["thunk", "carregava"], ["thunk", "dobro"], ["laugh_hits", "mula"]], draw(s) {
      sign(["TEXAS"], { x: -300, w: 170 });
      const loads = 1 + (s.after("carregava") ? 1 : 0) + (s.after("dobro") ? 2 : 0);
      camel({ x: -60, s: 1.15, face: "smug", load: loads, jump: s.hop("dobro", 20) });
      group({ x: 270 }, () => { animal({ kind: "horse", color: "#7a6a5c", s: 0.95, flip: true, face: s.after("mula") ? "sad" : "neutral", seed: 7 }); for (const k of [0, 16]) poly([[-112 * 0.95 + k, -250], [-100 * 0.95 + k, -330], [-90 * 0.95 + k, -248]], "#7a6a5c", 4); crate({ x: -10, y: -160, s: 0.6 }); });
      if (s.after("mula")) group({ x: 270, y: -400, s: s.pop("mula") }, () => { rect(-80, -36, 160, 72, "#fdf6e6", 10); text("MULA", 0, 2, 44, INK, 140); });
      if (s.after("dobro")) group({ x: 130, y: -560, s: s.pop("dobro") }, () => text("x2", 0, 0, 110, "#c8302c"));
    } },
    // 6 days without water: the soldier is parched, the camel fine
    { theme: ["#7fc2e6", "#fbe6b4", "#e7ba6e", "#8a9455", "#ecc47e", "#b9864a", "#fff3c4"], cam: [[-20, 1.4], [20, 1.5]], sfx: [["ting", "dias"], ["scrape", "água"]], draw(s) {
      sun(-240, -760, 0.8);
      const day = s.after("beber") ? "DIA 9" : s.after("sem") ? "DIA 6" : s.after("dias") ? "DIA 3" : "DIA 1";
      group({ x: 220, y: -540, s: s.pop("dias") * 0.9 + 0.1 * (day !== "DIA 1") }, () => calendar(0, 0, day));
      camel({ x: 60, s: 1.1, walk: 1.2, face: "smile" });
      const dry = s.after("água");
      trooper({ x: -260, face: s.after("beber") ? "sad" : "neutral", arms: ["down", dry ? 150 : "hold"], r: s.after("sem") ? 6 : 0, hold: () => canteen(0, 26, 0.5, dry ? 170 : 0) });
      if (dry) { const u = (s.since("água") * 1.2) % 1; text("...", -180, -420 + u * 10, 70, INK); }
    } },
    // 7 the horses panic: a cavalry horse rears and bolts, the rider falls
    { theme: "olive", cam: [[0, 1.2], [-40, 1.25]], shake: ["pânico"], sfx: [["creak", "cavalos"], ["crash", "pânico"], ["laugh_hits", "eles"]], draw(s) {
      camel({ x: 300, s: 1, flip: true, face: s.after("eles") ? "shock" : "smile" });
      const p = s.after("pânico"), run = s.ramp("pânico", 1.6);
      animal({ kind: "horse", color: "#7a4a2a", x: lerp(-60, -760, run), s: 1.05, flip: p, face: p ? "shock" : "neutral", r: p ? -18 : 0, walk: p ? 3.4 : false, seed: 2, jump: s.hop("cavalos", 30) });
      if (!p) trooper({ x: -100, y: -150, h: 240, sit: true, face: "smile", arms: ["down", "out"] });
      else trooper({ x: -120, y: -30, r: -80, face: "shock", arms: ["up", "up"] });
      animal({ kind: "horse", color: "#c9b89a", x: lerp(-330, -900, s.ramp(s.at("pânico") + 0.15, 1.4)), s: 0.8, flip: p, face: p ? "scared" : "neutral", walk: p ? 3.6 : false, seed: 5 });
      if (p) burst(-60, -300, s.once("pânico", 0.5), 0.8);
      if (s.after("eles")) group({ x: 320, y: -520, s: s.pop("eles") }, () => text("?!", 0, 0, 90, "#c8302c"));
    } },
    // 8 Civil War: grey soldiers lead the camels away from the fort
    { theme: "dusk", cam: [[0, 1.3], [30, 1.35]], shake: ["guerra"], sfx: [["rumble", "guerra"], ["snap", "capturaram"], ["whoosh", "camelos"]], draw(s) {
      sign(["CAMP", "VERDE"], { x: -330, w: 170 });
      smoke(-200, -600, s.once("guerra", 2.2), 1.1, "120,110,120");
      if (s.after("guerra")) burst(-180, -640, s.once("guerra", 0.6), 0.6, "#ff8a5a");
      const c = s.after("capturaram"), pull = s.ramp("capturaram", 1.6);
      const cx = lerp(40, -40, pull);
      camel({ x: cx, s: 1, face: c ? "shock" : "neutral", seed: 4 });
      rebel({ x: cx + 290, flip: false, face: c ? "smug" : "neutral", arms: ["down", c ? "out" : "down"], walk: c ? 1.6 : false, seed: 6 });
      if (c) line([[cx + 155, -205], [cx + 350, -170]], "#8a6236", 6);
      rebel({ x: -190, h: 290, face: c ? "laugh" : "neutral", arms: c ? ["cheer", "down"] : ["down", "down"], seed: 11, moustache: null });
    } },
    // 9 auction: the auctioneer bangs the gavel, the camel is sold
    { theme: "golden", place: "room", cam: [[0, 1.3], [0, 1.4]], shake: ["leilão"], sfx: [["thunk", "vendeu"], ["thunk", "leilão"], ["laugh_hits", "todos"]], draw(s) {
      group({ x: 0, y: -700 }, () => { rect(-200, -50, 400, 100, "#fdf6e6", 10); text("LEILÃO", 0, 2, 66, "#c8302c", 360); });
      rect(-300, -50, 320, 50, "#8a6236", 6);
      camel({ x: -140, y: -50, s: 0.95, face: s.after("leilão") ? "shock" : "smile" });
      rect(160, -170, 140, 170, "#8a6236", 8);
      const bang = s.after("leilão") ? Math.max(0, 60 - s.since("leilão") * 400) : s.after("vendeu") ? Math.max(0, 60 - s.since("vendeu") * 400) : 60;
      senator({ x: 230, y: -100, h: 260, flip: true, face: "talk", arms: ["down", "up"], seed: 3, hold: () => gavel(0, 0, -bang) });
      crowd(2, { x: -330, w: 90, h: 220, face: s.after("todos") ? "laugh" : "smile", arms: s.after("vendeu") ? ["down", "up"] : ["down", "down"], y: 0 });
      if (s.after("leilão")) group({ x: -100, y: -500, r: -8, s: s.pop("leilão") }, () => { rect(-150, -40, 300, 80, "#fff", 10, 6); text("VENDIDO", 0, 2, 50, "#2f7a3a", 270); });
    } },
    // 10 some ended up in circuses: camel on a drum, ringmaster, confetti
    { theme: "purple", cam: [[0, 1.3], [0, 1.4]], sfx: [["ting", "circos"], ["laugh_hits", "parar"]], draw(s) {
      tent({ x: -320, s: 2.6, color: "#e2d3b0" }); for (let i = 0; i < 4; i++) poly([[-320 - 130 * 2.6 + i * 90, 0], [-320, -170 * 2.6], [-320 - 130 * 2.6 + i * 90 + 45, 0]], "#c8302c", 0);
      drum(90, 0, 1.1);
      camel({ x: 90, y: -143 - s.hop("circos", 40), s: 0.8, face: "laugh" });
      person({ x: 300, h: 320, flip: true, coat: "#c8302c", trim: "#f2c53d", pants: "#f6efe0", hat: ["tophat", "#2a2530"], moustache: "#2d2430", face: "laugh", arms: ["down", "cheer"], seed: 7 });
      if (s.after("circos")) confetti(s.since("circos"), 50);
    } },
    // 11 others ran off into the desert
    { theme: "dusk", place: "road", cam: [[0, 1.3], [-60, 1.35]], sfx: [["whoosh", "fugiram"], ["dust", "deserto"]], draw(s) {
      saguaro(-330, 1.0);
      const run = s.ramp("fugiram", 1.8);
      for (let i = 0; i < 2; i++) { const x = lerp(260 + i * 200, -260 + i * 220, run); camel({ x, s: 0.9 - i * 0.1, flip: true, walk: s.after("fugiram") ? 3 : false, face: s.after("fugiram") ? "laugh" : "smile", seed: i + 2, jump: s.hop(s.at("fugiram") + i * 0.2, 30) }); smoke(x + 150, -40, (s.t * 0.8 + i * 0.4) % 1, 0.4, "205,170,115"); }
      if (s.after("deserto")) group({ x: 60, y: -560, s: s.pop("deserto") }, () => bubble("LIVRES!", { y: 0, w: 260 }));
    } },
    // 12 punchline: in Arizona a rancher sees a wild camel behind a rock, for decades
    { theme: "desert", cam: [[0, 1.3], [0, 1.4]], shake: ["selvagem"], sfx: [["sting", "camelo"], ["thunk", "selvagem"], ["ting", "décadas"]], draw(s) {
      sign(["ARIZONA"], { x: -330, w: 200 });
      saguaro(360, 0.9);
      const up = s.pop("camelo"), g = ctx();
      g.save(); g.beginPath(); g.rect(-3000, -3000, 6000, 3000); g.clip();
      camel({ x: 170, y: 200 * (1 - up), s: 1.2, flip: true, face: s.after("selvagem") ? "angry" : "smug" });
      g.restore();
      rock(170, 1.35);
      person({ x: -170, h: 320, coat: "#9a5a32", trim: "#e8c45a", pants: "#4a5a7a", hat: ["straw", "#c9a86a"], beard: "#8f8a88", face: s.after("camelo") ? "shock" : "neutral", arms: s.after("selvagem") ? ["up", "up"] : ["down", "down"], jump: s.hop("selvagem", 40), seed: 5 });
      const yr = s.after("décadas") ? (s.since("décadas") > 0.9 ? "1891" : s.since("décadas") > 0.45 ? "1880" : "1870") : null;
      if (yr) group({ x: -170, y: -600, s: s.pop("décadas") }, () => calendar(0, 0, yr, 0.95));
    } },
  ],
};
