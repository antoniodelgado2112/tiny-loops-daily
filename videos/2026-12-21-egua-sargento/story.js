import { person, animal, flag, paper, bubble, burst, confetti, smoke, zzz, table, tent, text, rect, ell, line, poly, curve, arc, group, lerp, clamp, rnd, INK } from "../../engine/lib.js";

// Korean War, 1952-1953: US Marines in olive drab utilities and steel helmets, a small chestnut mare with a white blaze
const OD = "#6a6c3c", OD2 = "#565830", HELM = "#5c6036", MARE = "#a5552c";
const marine = (o) => person({ h: 320, coat: OD, trim: OD2, pants: OD2, hat: ["helmet", HELM], hair: "#5b3a26", ...o });
const lieut = (o) => marine({ hat: ["cap", OD], seed: 6, ...o });
const gunny = (o) => marine({ hat: ["cap", OD], moustache: "#4a3020", hair: "#3a2a20", seed: 9, ...o });
const stableboy = (o) => person({ h: 300, coat: "#efe9dc", trim: "#c8b89a", pants: "#e4ddcc", hair: "#1f1a22", skin: "#e8b48a", seed: 12, ...o });

/** sergeant chevrons: three yellow stripes pointing up */
const chevrons = (x, y, s = 1) => group({ x, y, s }, () => { for (let k = 0; k < 3; k++) { line([[-24, k * 13 + 15], [0, k * 13], [24, k * 13 + 15]], INK, 11); line([[-24, k * 13 + 15], [0, k * 13], [24, k * 13 + 15]], "#f2c53d", 6); } });
/** recoilless-rifle shell lying sideways */
const shell = (x, y, s = 1) => group({ x, y, s }, () => { rect(0, -10, 70, 20, "#7d7a3a", 4, 3); poly([[70, -10], [94, 0], [70, 10]], "#c9a03a", 3); line([[14, -10], [14, 10]], "#c9a03a", 4); });
/** poker chip */
const chip = (x, y, s = 1, c = "#c8302c") => group({ x, y, s }, () => { ell(0, 0, 30, 30, c, 4); ell(0, 0, 18, 18, null, 3); for (let i = 0; i < 4; i++) group({ r: i * 90 }, () => rect(-5, -29, 10, 9, "#fff", 2, 0)); });
const stack = (x, y, n, s = 1) => { for (let i = 0; i < n; i++) group({ x, y: y - i * 11 * s, s, sy: 0.4 }, () => chip(0, 0, 1, ["#c8302c", "#fff", "#3f66ad"][i % 3])); };
const usflag = (x, y = 0, pole = 460) => flag({ x, y, pole, w: 200, h: 126, stripes: ["#c8302c", "#fff", "#c8302c", "#fff", "#c8302c", "#fff", "#c8302c"], emblem: (w, h) => { rect(0, 0, w * 0.42, h * 0.54, "#2f3f80", 0, 0); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) ell(10 + j * 19, 11 + i * 22, 4, 4, "#fff", 0); } });
const slope = (x0 = -300, x1 = 760, k = 0.56, c = "#7c8a4a") => { poly([[x0, 4], [x1, 4], [x1, -(x1 - x0) * k]], c); for (let i = 0; i < 6; i++) { const x = x0 + 120 + i * 140; line([[x, -(x - x0) * k + 8], [x + 30, -(x - x0) * k + 30]], "#5d6b38", 6); } };
const moon = (x, y) => { ell(x, y, 70, 70, "#fff6d8", 4); ell(x + 26, y - 18, 58, 58, "#20264a", 0); };
const sun = (x, y, s = 1) => group({ x, y, s }, () => { for (let i = 0; i < 10; i++) { const a = i * 0.628; line([[Math.cos(a) * 80, Math.sin(a) * 80], [Math.cos(a) * 110, Math.sin(a) * 110]], "#ffc93a", 10); } ell(0, 0, 64, 64, "#ffe27a", 4); });
const heart = (x, y, s = 1) => group({ x, y, s }, () => { line([[-18, -74], [0, -26]], "#7a3aa8", 12); line([[18, -74], [0, -26]], "#fff", 12); curve([[0, -8], [-34, -36], [-30, -64], [-10, -62], [0, -44], [10, -62], [30, -64], [34, -36]], INK, 4, "#8a3ab8"); ell(0, -40, 10, 10, "#f2c53d", 2); });
const mug = (x, y, s = 1) => group({ x, y, s }, () => { rect(-30, -70, 60, 70, "#b8bcc4", 8); arc(34, -36, 18, -1.4, 1.4, INK, 9); arc(34, -36, 18, -1.4, 1.4, "#b8bcc4", 5); for (const k of [-18, 0, 18]) ell(k, -72, 16, 13, "#fffaf0", 3); rect(-22, -58, 44, 50, "#e8b040", 6, 0); });
const bottle = (x, y, s = 1) => group({ x, y, s }, () => { poly([[-24, 0], [24, 0], [24, -80], [10, -100], [10, -130], [-10, -130], [-10, -100], [-24, -80]], "#5a3a2a"); rect(-12, -142, 24, 14, "#c8302c", 3); rect(-8, -78, 6, 60, "rgba(255,255,255,.35)", 3, 0); });
const eggs = (x, y, s = 1) => group({ x, y, s }, () => { ell(0, 0, 90, 22, "#fffaf0", 4); for (const [a, b] of [[-36, -12], [0, -18], [34, -10], [-10, -4]]) ell(a, b, 26, 14, "#ffd84a", 3); });

/** Reckless. o: x, y, s, flip, face, walk, jump, r, blanket (sergeant blanket), load (shells on her back), chomp (draws at her mouth), bandage, number */
const reckless = (o = {}) => {
  const { x = 0, y = 0, s = 1.5, flip, face = "smile", walk, jump = 0, r = 0, blanket, load = 0, chomp, bandage, number } = o;
  group({ x, y, s, flip }, () => {
    animal({ kind: "horse", color: MARE, face, walk, jump, r, seed: 4 });
    group({ y: -jump, r }, () => {
      line([[36, -136], [82, -206]], "#4a2a18", 15); line([[-90, -140], [-118, -160]], "#4a2a18", 10);
      if (number) { rect(-46, -168, 92, 62, "#fdf6e6", 8); text(number, 0, -136, 44, "#c8302c"); }
      if (blanket) { rect(-62, -178, 118, 82, "#b8323f", 10); rect(-62, -110, 118, 12, "#f2c53d", 4, 0); chevrons(-4, -164, 1); }
      if (load) { rect(-74, -190, 136, 22, "#7a4f30", 5); for (let i = 0; i < load; i++) shell(-62 + (i % 2) * 8, -204 - i * 22); }
      if (bandage) group({ x: 116, y: -236, r: -20 }, () => { rect(-28, -9, 56, 18, "#fff", 5, 3); line([[-6, -9], [-6, 9]], "#d84a40", 3); line([[6, -9], [6, 9]], "#d84a40", 3); });
      if (chomp) group({ x: 158, y: -206 }, chomp);
    });
  });
};

export default {
  hook: "ÉGUA SARGENTO",
  music: { bpm: 116, key: 48 },
  scenes: [
    // 1 hook: the mare in a sergeant's blanket, a Marine saluting her, from frame 0
    { theme: "day", cam: [[0, 1.4], [0, 1.5]], shake: ["sargento"], sfx: [["ting", "sargento"], ["whoosh", "americanos"]], draw(s) {
      const fl = s.pop("americanos");
      if (fl > 0) group({ x: -360, s: fl }, () => usflag(0, 0, 500));
      reckless({ x: -90, s: 1.7, face: "smug", blanket: true, jump: s.hop("virou", 20) });
      burst(-96, -250, s.once("sargento", 0.5), 0.8);
      marine({ x: 250, flip: true, face: s.after("fuzileiros") ? "shock" : "neutral", arms: ["down", 150 + 6 * Math.sin(s.t * 4)], jump: s.hop("fuzileiros", 30) });
    } },
    // 2 teaser: her résumé — the mare chews the corner while the officer reads it
    { theme: "golden", place: "room", cam: [[0, 1.35], [20, 1.42]], shake: ["estranho"], sfx: [["ting", "currículo"], ["thunk", "dela"], ["thunk", "era"], ["thunk", "bem"], ["crash", "estranho"]], draw(s) {
      const p = s.pop("currículo");
      group({ x: -10, y: -120, s: 0.85 * (0.6 + 0.4 * p), r: -3 }, () => {
        rect(-180, -480, 360, 480, "#fdf6e6", 8); text("CURRÍCULO", 0, -430, 50, INK, 320);
        if (s.after("estranho")) poly([[180, -480], [180, -380], [120, -440], [100, -480]], "#e9b36a", 0);
        group({ x: -90, y: -330, s: s.pop("dela") }, () => chip(0, 0, 1.4));
        group({ x: 10, y: -280, s: s.pop("era") }, () => mug(0, 30, 0.9));
        group({ x: 100, y: -330, s: s.pop("bem") }, () => { rect(-44, -36, 88, 72, "#7a6a9a", 6); for (const k of [-14, 14]) line([[-44, k], [44, k]], "#5a4a7a", 6); });
        for (let i = 0; i < 3; i++) line([[-130, -170 + i * 50], [130, -170 + i * 50]], "#c9b88a", 8);
      });
      lieut({ x: -290, face: s.after("estranho") ? "shock" : "talk", arms: ["down", "point"], jump: s.hop("estranho", 30) });
      const lean = s.ramp("estranho", 0.3);
      reckless({ x: 390 - 40 * lean, s: 1.35, flip: true, face: "smug", r: 10 * lean, chomp: s.after("estranho") ? () => poly([[0, 0], [30, -20], [44, 18]], "#fdf6e6", 3) : null });
    } },
    // 3 Korea, the Seoul racetrack: a stable boy, a racing filly, a lieutenant walking in
    { theme: "teal", cam: [[-110, 1.2], [-20, 1.25]], sfx: [["whoosh", "coreia"], ["ting", "comprou"], ["dust", "corrida"]], draw(s) {
      for (const yy of [-150, -100]) line([[-700, yy], [700, yy]], "#fff", 10);
      for (let i = -6; i <= 6; i++) rect(i * 110 - 6, -160, 12, 160, "#fff", 2, 3);
      group({ x: 0, y: -600, s: s.pop("coreia") }, () => { rect(-200, -55, 400, 110, "#fdf6e6", 14); text("COREIA 1952", 0, 3, 58, INK, 370); });
      reckless({ x: -290, s: 1.3, number: "7", face: s.after("comprou") ? "shock" : "smile", jump: s.hop("corrida", 40) });
      line([[-30, -170], [-290 + 158 * 1.3, -206 * 1.3]], "#6a4020", 5);
      stableboy({ x: 10, face: s.after("comprou") ? "sad" : "smile", arms: ["down", 30], flip: true });
      const w = s.ramp("tenente", 0.9);
      lieut({ x: lerp(520, 270, w), flip: true, walk: w < 1 ? true : false, face: s.after("comprou") ? "smile" : "neutral", arms: ["down", s.after("comprou") ? "point" : "down"] });
      smoke(-290, -40, s.once("corrida", 1), 0.5);
    } },
    // 4 close on the lieutenant paying 250 dollars from his own pocket
    { theme: "olive", cam: [[-40, 1.55], [0, 1.6]], shake: ["bolso"], sfx: [["ting", "duzentos"], ["ting", "dólares"], ["scrape", "bolso"]], draw(s) {
      const pk = s.after("bolso");
      lieut({ x: -160, face: pk ? "sad" : "smile", arms: [pk ? 40 : "down", "hold"], hold: () => group({ s: s.pop("duzentos") }, () => { for (let i = 0; i < 3; i++) rect(-6 + i * 6, -40 - i * 6, 90, 46, "#9cc48a", 5); text("$", 40, -48, 30, "#2f5a2a"); }) });
      if (pk) for (const k of [-1, 1]) group({ x: -160 + k * 34, y: -96, s: s.pop("bolso") }, () => rect(-14, 0, 28, 26, "#fff", 6, 3));
      stableboy({ x: 220, flip: true, face: s.after("dólares") ? "laugh" : "smile", arms: ["down", s.after("próprio") ? "hold" : "down"] });
      group({ x: 20, y: -560, s: s.pop("dólares") }, () => { rect(-150, -60, 300, 120, "#2f5a2a", 16); text("$250", 0, 3, 76, "#ffd84a", 270); });
      if (pk) for (let i = 0; i < 3; i++) { const u = clamp(s.since("bolso") * 1.4 - i * 0.2); if (u > 0) ell(-160 + (i - 1) * 40, -60 + u * 60, 10, 10, "#c9a03a", 3); }
    } },
    // 5 alone up the hill with shells on her back, the Marines left at the bottom
    { theme: "day", cam: [[0, 1.2], [60, 1.25]], sfx: [["thunk", "munição"], ["whoosh", "acima"], ["sting", "sozinha"]], draw(s) {
      slope(-300, 900, 0.56);
      const n = Math.min(3, Math.floor(s.since("munição") * 8 + 1) * (s.after("munição") ? 1 : 0));
      const p = s.ramp("acima", 1.6), hx = lerp(-110, 230, p);
      reckless({ x: hx, y: -(hx + 300) * 0.56 + 12, s: 1.15, r: -22, load: n, walk: p > 0 && p < 1 });
      marine({ x: -350, face: s.after("sozinha") ? "shock" : "smile", arms: ["down", s.after("sozinha") ? "wave" : "down"], jump: s.hop("sozinha", 30) });
      if (s.after("sozinha")) group({ x: -350, y: -520, s: s.pop("sozinha") }, () => text("!", 0, 0, 120, "#d8392f"));
    } },
    // 6 the mess table: eggs, a soda bottle, a mug of beer, gone one after another
    { theme: "wood", place: "room", cam: [[0, 1.35], [30, 1.4]], sfx: [["thunk", "ovos"], ["ting", "refrigerante"], ["splash", "cerveja"]], draw(s) {
      table({ x: 40, w: 440, h: 140 });
      if (s.after("ovos") && !s.after("refrigerante")) eggs(-50, -160, s.pop("ovos"));
      if (s.after("refrigerante") && !s.after("cerveja")) bottle(60, -152, s.pop("refrigerante"));
      if (s.after("cerveja")) mug(170, -152, s.pop("cerveja"));
      const dip = s.after("ovos") ? Math.abs(Math.sin(s.since("ovos") * 5)) : 0;
      reckless({ x: -250, s: 1.3, face: s.after("cerveja") ? "laugh" : "smile", r: 6 + 8 * dip, jump: s.hop("tudo", 30) });
      person({ x: 290, flip: true, h: 320, coat: "#f2efe6", trim: "#d8d0c0", pants: OD2, hat: ["chef", "#fff"], face: s.after("refrigerante") ? "shock" : "neutral", arms: [s.after("cerveja") ? "up" : "down", "hip"] });
      burst(-50, -180, s.once("refrigerante", 0.4), 0.4); burst(60, -200, s.once("cerveja", 0.4), 0.4);
    } },
    // 7 night: she eats her own blanket, a Marine snoring in the tent
    { theme: "night", cam: [[-40, 1.4], [0, 1.48]], shake: ["cobertor"], sfx: [["snore", "noite"], ["snap", "comeu"], ["brush", "cobertor"]], draw(s) {
      group({ x: -300, y: -560, s: s.pop("noite") }, () => { for (let i = 0; i < 5; i++) ell(rnd(i) * 300 - 100, rnd(i + 3) * 200 - 100, 6, 6, "#fff6d8", 0); });
      tent({ x: 250, s: 1.2, color: "#8a8a5a" }); zzz(230, -220, 1);
      const k = s.ramp("cobertor", 1.2);
      reckless({ x: -150, s: 1.6, face: s.after("cobertor") ? "laugh" : "smile", jump: s.hop("comeu", 20), chomp: () => group({ r: 8 }, () => { const w = 110 * (1 - 0.75 * k), h = 140 * (1 - 0.7 * k); rect(-20, -6, w, h, "#7a6a9a", 8); for (let i = 1; i < 4; i++) line([[-20, -6 + h * i / 4], [-20 + w, -6 + h * i / 4]], "#5a4a7a", 6); line([[-20 + w * 0.5, -6], [-20 + w * 0.5, -6 + h]], "#9a8aba", 5); }) });
      if (s.after("cobertor")) for (let i = 0; i < 5; i++) { const u = (s.since("cobertor") * 0.8 + i * 0.2) % 1; rect(40 + i * 30 + Math.sin(u * 8 + i) * 20, -300 + u * 280, 20, 14, "#7a6a9a", 3, 2); }
    } },
    // 8 the poker table: the sergeant's winnings disappear into her mouth
    { theme: "golden", place: "room", cam: [[0, 1.2], [0, 1.25]], shake: ["sargento"], sfx: [["ting", "fichas"], ["snap", "comeu"], ["sting", "sargento"]], draw(s) {
      table({ x: 0, w: 560, h: 140, color: "#2f6a3f" });
      for (const [cx, rr] of [[-160, -12], [-110, 8]]) group({ x: cx, y: -160, r: rr }, () => { rect(-24, -34, 48, 68, "#fff", 6); text("A", 0, 2, 30, "#c8302c"); });
      const left = s.after("comeu") ? Math.max(0, 7 - Math.floor(s.since("comeu") * 5)) : 7;
      group({ s: 1 + 0.2 * s.pop("fichas") }, () => stack(80, -160, left, 1.1));
      const lean = s.ramp("comeu", 0.3);
      reckless({ x: 390 - 50 * lean, s: 1.35, flip: true, r: 12 * lean, face: "smug", chomp: left < 7 ? () => chip(6, 8, 0.7) : null });
      gunny({ x: -330, face: s.after("sargento") ? "angry" : s.after("comeu") ? "shock" : "smile", arms: ["down", s.after("sargento") ? "point" : "hold"], hold: s.after("sargento") ? null : () => rect(-10, -40, 34, 48, "#fff", 4) });
      if (s.after("sargento")) bubble("MINHAS FICHAS!", { x: -130, y: -540, w: 420, size: 44, s: s.pop("sargento") });
    } },
    // 9 the battle: shells bursting at dusk, Marines ducking, the mare scared
    { theme: "dusk", cam: [[0, 1.2], [0, 1.3]], shake: ["batalha", "pesada"], flash: "pesada", sfx: [["rumble", "veio"], ["crash", "batalha"], ["crash", "pesada"]], draw(s) {
      for (const [w, bx, by] of [["veio", -320, -520], ["batalha", 260, -560], ["pesada", -40, -640]]) { burst(bx, by, s.once(w, 0.6), 0.9, "#ffb13a"); smoke(bx, by + 40, s.once(w, 1.6), 0.7, "120,110,110"); }
      for (let i = 0; i < 3; i++) marine({ x: -330 + i * 110, h: 280, r: 18, face: "scared", arms: ["up", "up"], seed: 20 + i });
      reckless({ x: 120, s: 1.35, face: s.after("batalha") ? "shock" : "neutral", load: 2, jump: s.hop("pesada", 40) });
    } },
    // 10 fifty-one trips in one day: a wide shot, the counter racing, the sun crossing
    { theme: "golden", cam: [[60, 1.12], [80, 1.15]], shake: ["cinquenta"], sfx: [["ting", "dia"], ["whoosh", "subiu"], ["sting", "cinquenta"]], draw(s) {
      const k = clamp(s.t / Math.max(0.1, s.at("vezes"))), a = lerp(-2.8, -0.4, k);
      slope(-320, 900, 0.5, "#8a9a52");
      const ph = (s.t * 0.9) % 1, up = ph < 0.5, q = up ? ph * 2 : 2 - ph * 2, hx = lerp(-200, 360, q);
      reckless({ x: hx, y: -(hx + 320) * 0.5 + 8, s: 0.95, r: up ? -26 : 26, flip: !up, load: up ? 3 : 0, walk: true });
      const n = s.after("cinquenta") ? 51 : Math.floor(k * 46) + 1;
      group({ x: -170, y: -600, s: 1 + 0.25 * s.pop("cinquenta") }, () => { rect(-150, -70, 300, 140, "#fdf6e6", 16); text(`${n}x`, 0, 4, 90, n === 51 ? "#c8302c" : INK, 270); });
      if (s.after("cinquenta")) burst(-170, -600, s.once("cinquenta", 0.5), 0.9);
      marine({ x: -360, h: 260, face: s.after("cinquenta") ? "shock" : "smile", arms: ["down", s.after("vezes") ? "cheer" : "down"] });
    } },
    // 11 the pile of four tons of shells, and the wounded mare with her medal
    { theme: "teal", cam: [[0, 1.3], [20, 1.36]], shake: ["ferida"], sfx: [["thunk", "quatro"], ["ting", "toneladas"], ["sting", "ferida"]], draw(s) {
      const rows = s.after("quatro") ? Math.min(6, 2 + Math.floor(s.since("quatro") * 6)) : 2;
      for (let r = 0; r < rows; r++) for (let c = 0; c < 6 - Math.floor(r / 2); c++) shell(-390 + c * 56 + (r % 2) * 24, -12 - r * 24, 0.8);
      group({ x: -170, y: -470, s: s.pop("toneladas") }, () => { rect(-170, -60, 340, 120, "#fdf6e6", 16); text("4 TONELADAS", 0, 4, 52, INK, 310); });
      marine({ x: -110, h: 300, face: "laugh", arms: ["cheer", s.after("toneladas") ? "cheer" : "down"], jump: s.hop("toneladas", 30) });
      reckless({ x: 260, s: 1.3, flip: true, face: s.after("ferida") ? "sad" : "smile", bandage: s.after("ferida") });
      if (s.after("mesmo")) heart(140, -190, s.pop("mesmo") * 1.1);
    } },
    // 12 punchline: sergeant, smug, a chip in her mouth; the gunny holds the IOU
    { theme: "purple", place: "room", cam: [[0, 1.2], [0, 1.28]], shake: ["fichas"], sfx: [["ting", "sargento"], ["thunk", "nunca"], ["laugh_hits", "fichas"]], draw(s) {
      reckless({ x: 110, s: 1.5, face: "smug", blanket: true, jump: s.hop("sargento", 24), chomp: s.after("fichas") ? () => chip(4, 4, 0.8 * s.pop("fichas")) : null });
      burst(104, -240, s.once("sargento", 0.5), 0.7);
      gunny({ x: -300, face: s.after("nunca") ? "angry" : "neutral", arms: ["down", "up"], jump: s.hop("nunca", 34), hold: () => group({ r: 6 + (s.after("fichas") ? Math.sin(s.t * 30) * 4 : 0) }, () => paper({ x: 110, y: 10, w: 170, h: 130, lines: ["DEVE", "$30"] })) });
      if (s.after("fichas")) confetti(s.since("fichas"), 30);
    } },
  ],
};
