import { person, animal, crowd, sign, paper, bubble, burst, smoke, confetti, cannon, ship, flag, table, coin, text, rect, ell, line, poly, arc, curve, group, lerp, rnd, shade, INK } from "../../engine/lib.js";

const FR = ["#2f4fa0", "#fdf6e6", "#d8392f"], MX = ["#2f7a4a", "#fdf6e6", "#c8302c"];
const eagle = (w, h) => { ell(w / 2, h / 2, 16, 14, "#8a5a2a", 3); ell(w / 2 + 10, h / 2 - 12, 7, 7, "#8a5a2a", 2); };
const frFlag = (o) => flag({ stripes: FR, dir: "v", ...o });
const mxFlag = (o) => flag({ stripes: MX, dir: "v", emblem: eagle, ...o });

/** Remontel, the French pastry chef */
const chef = (o) => person({ coat: "#fbf6ec", trim: "#d8392f", pants: "#4a4458", hat: ["chef", "#fff"], moustache: "#3a2a26", hair: "#3a2a26", seed: 4, ...o });
/** Mexican officer, 1830s: dark blue coat, red trim, shako */
const officer = (o) => person({ coat: "#2e3f6e", trim: "#c8302c", pants: "#e8e2d2", hat: ["shako", "#2a2530"], moustache: "#2d2430", hair: "#2d2430", skin: "#d9a273", ...o });
/** General Santa Anna: gold trim, sideburns-dark hair */
const santa = (o) => person({ coat: "#2e3f6e", trim: "#e8c45a", pants: "#e8e2d2", hat: ["kepi", "#2a2f4a"], hair: "#1f1a24", skin: "#e0b088", seed: 7, ...o });
/** president Santa Anna with a tricolour sash */
const president = (o) => { santa({ hat: null, ...o }); const k = (o.h ?? 300) / 200; group({ x: o.x ?? 0, y: o.y ?? 0, s: k, flip: o.flip }, () => { poly([[-22, -100], [-12, -100], [26, -34], [16, -34]], MX[0], 2); poly([[-12, -100], [-2, -100], [32, -40], [26, -34]], MX[1], 2); poly([[-2, -100], [8, -100], [36, -46], [32, -40]], MX[2], 2); }); };
const frenchMinister = (o) => person({ coat: "#2a2a3a", trim: "#fdf6e6", pants: "#3a3546", hair: "#8f8a88", seed: 2, ...o });
const usSoldier = (o) => person({ coat: "#4a6aa8", trim: "#fdf6e6", pants: "#9bb0d0", hat: ["kepi", "#2a3a6a"], hair: "#8a5a2a", ...o });

/** layered cake on a plate */
const cake = (x, y, s = 1) => group({ x, y, s }, () => { ell(0, 0, 90, 14, "#e8eef2", 3); rect(-70, -60, 140, 60, "#f2c890", 10); rect(-70, -64, 140, 18, "#fff6f0", 9, 3); rect(-48, -112, 96, 50, "#e88aa0", 10); rect(-48, -116, 96, 16, "#fff6f0", 8, 3); ell(0, -126, 14, 14, "#d8392f", 3); for (const k of [-50, -20, 10, 40]) ell(k + 10, -60, 9, 7, "#fff6f0", 0); });
const croissant = (x, y, s = 1, r = 0) => group({ x, y, s, r }, () => { curve([[-50, 8], [-40, -20], [0, -34], [40, -20], [50, 8], [30, 0], [0, -6], [-30, 0]], INK, 4, "#e0a24a"); for (const k of [-24, 0, 24]) line([[k, -28 + Math.abs(k) * 0.3], [k * 0.9, -4]], "#a8692a", 3); });
const tart = (x, y, s = 1, r = 0) => group({ x, y, s, r }, () => { poly([[-40, -30], [40, -30], [32, 0], [-32, 0]], "#d9a35a"); ell(0, -30, 40, 10, "#c8302c", 3); });
/** pastry shop front */
const shop = (x, s = 1, broken = 0) => group({ x, s }, () => {
  rect(-200, -440, 400, 440, "#f6e3c6", 4); rect(-220, -470, 440, 50, "#d8392f", 8); for (let i = 0; i < 8; i++) rect(-220 + i * 55, -420, 55, 40, i % 2 ? "#fdf6e6" : "#d8392f", 0, 3);
  rect(-180, -540, 360, 72, "#fdf6e6", 10); text("CONFEITARIA", 0, -503, 42, "#8a3a22", 320);
  rect(-170, -320, 190, 180, "#bfe0ef", 6); line([[-75, -320], [-75, -140]], INK, 4); if (broken) { line([[-150, -300], [-90, -240], [-120, -180]], INK, 4); line([[-90, -240], [-30, -280]], INK, 4); }
  else { cake(-120, -150, 0.5); croissant(-40, -150, 0.6); }
  rect(60, -260, 110, 260, "#8a5a34", 8); ell(150, -130, 8, 8, "#e8c45a", 3);
});
/** money bag with a $ */
const bag = (x, y, s = 1) => group({ x, y, s }, () => { curve([[-40, 0], [-56, -50], [-26, -92], [26, -92], [56, -50], [40, 0]], INK, 4, "#c9a26a"); line([[-22, -92], [22, -92]], "#7a4f30", 8); text("$", 0, -42, 46, "#5a3a1a"); });
/** the cork-and-wood prosthetic leg with a black boot */
const woodLeg = (x, y, s = 1, r = 0) => group({ x, y, s, r }, () => { poly([[-34, -260], [34, -260], [22, -110], [-18, -110]], "#c8935a"); rect(-38, -276, 76, 30, "#7a4f30", 8); poly([[-18, -112], [22, -112], [18, -40], [-14, -40]], "#b8834a"); poly([[-18, -46], [20, -46], [24, -14], [70, -10], [70, 0], [-22, 0]], "#2b2230"); for (const k of [-200, -150]) line([[-28, k], [28, k]], "#8a5a34", 3); });
/** small ornate coffin; top = lid */
const coffin = (x, y, s = 1, open = 0) => group({ x, y, s }, () => { poly([[-130, -70], [130, -70], [120, 0], [-120, 0]], "#5a2d22"); rect(-140, -86, 280, 22, "#7a3a2a", 6); for (const k of [-90, 0, 90]) ell(k, -35, 10, 10, "#e8c45a", 3); group({ y: -86 - open * 40 }, () => { rect(-144, -20, 288, 22, "#6a3424", 6); }); });
const flowers = (x, y, s = 1) => group({ x, y, s }, () => { for (let i = 0; i < 5; i++) { line([[i * 14 - 28, 0], [i * 18 - 36, -50]], "#3f7a3a", 4); ell(i * 18 - 36, -56, 12, 12, ["#fdf6e6", "#d8392f", "#f2c53d"][i % 3], 3); } });
/** stone harbour fortress */
const fort = (x, hit = 0) => group({ x }, () => {
  poly([[-300, 0], [-280, -260], [260, -260], [300, 0]], "#b4ada0"); for (let i = 0; i < 9; i++) rect(-270 + i * 62, -300, 40, 44, "#b4ada0", 3);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) rect(-250 + c * 64 + (r % 2) * 22, -236 + r * 56, 48, 34, shade("#b4ada0", 0.88 + 0.12 * rnd(r * 8 + c)), 4, 2);
  if (hit) { ell(-90, -160, 46, 36, "#4a4450", 3); ell(140, -220, 34, 26, "#4a4450", 3); }
  mxFlag({ x: 0, y: -300, pole: 260, w: 150, h: 94 });
});
/** a horse with Santa Anna riding it */
const rider = (x, { walk, face = "angry", s = 1, sword = true, flip } = {}) => group({ x, flip }, () => { animal({ kind: "horse", x: 0, s: s * 1.45, walk, color: "#5a3a26", seed: 3 }); group({ s }, () => { santa({ x: 0, y: -222, h: 230, sit: true, face, arms: ["down", sword ? 130 : "out"], hold: sword ? () => line([[0, 0], [10, -110]], "#d8d3cc", 7) : null }); line([[2, -236], [14, -150]], INK, 22); line([[2, -236], [14, -152]], "#e8e2d2", 15); ell(20, -146, 14, 8, "#2b2230", 3); }); });
/** a real leg in white trousers and a boot (for the funeral portrait) */
const legPic = (x, y, s = 1) => group({ x, y, s }, () => { rect(-110, -300, 220, 300, "#e8c45a", 10, 5); rect(-92, -282, 184, 264, "#fdf6e6", 4, 3); poly([[-26, -262], [26, -262], [20, -80], [-16, -80]], "#e8e2d2", 4); poly([[-18, -86], [22, -86], [26, -50], [64, -44], [64, -34], [-22, -34]], "#2b2230", 4); });

export default {
  music: { bpm: 112, key: 48 },
  scenes: [
    // 1 hook: a warship attacks... a pastry shop
    { theme: "day", place: "shore", cam: [[0, 1.2], [20, 1.24]], shake: ["atacou"], sfx: [["rumble", "atacou"], ["ting", "confeitaria"]], draw(s) {
      shop(-240, 0.82);
      ship({ x: 270, s: 0.55, flip: true }); frFlag({ x: 250, y: -225, pole: 110, w: 100, h: 64 });
      if (s.after("atacou")) { smoke(150, -90, s.once("atacou", 1.2), 0.6); burst(-150, -330, s.once("atacou", 0.6), 0.6, "#ffb13a"); }
      group({ x: -240, y: -660, s: s.pop("confeitaria") }, () => { ell(0, 0, 120, 100, "#fff", 4); cake(0, 60, 0.8); text("?", 95, -60, 70, "#d8392f"); });
    } },
    // 2 the owner: a French pastry chef in Mexico
    { theme: "wood", place: "room", cam: [[0, 1.3], [20, 1.4]], sfx: [["ting", "francês"], ["ting", "méxico"]], draw(s) {
      table({ x: 90, w: 420 }); cake(30, -142, 0.9); croissant(190, -150, 0.9); tart(-90, -142, 0.9);
      chef({ x: -260, face: s.after("francês") ? "laugh" : "smile", arms: ["down", s.after("dono") ? "point" : "down"] });
      group({ s: s.pop("francês") }, () => frFlag({ x: -300, y: -440, pole: 0, w: 120, h: 76 }));
      group({ x: 180, y: -560, s: s.pop("méxico") }, () => mxFlag({ x: -60, y: 0, pole: 0, w: 120, h: 76 }));
    } },
    // 3 officers loot the shop
    { theme: "golden", place: "road", cam: [[0, 1.2], [30, 1.25]], shake: ["saquearam"], sfx: [["crash", "saquearam"]], draw(s) {
      const sq = s.after("saquearam");
      shop(-20, 0.95, sq);
      officer({ x: -310, face: sq ? "laugh" : "smug", arms: ["down", sq ? "hold" : "hip"], hold: sq ? () => cake(0, 40, 0.45) : null, seed: 2 });
      officer({ x: 300, flip: true, face: sq ? "laugh" : "neutral", arms: ["down", sq ? "up" : "down"], hold: sq ? () => croissant(0, -20, 0.7) : null, seed: 5 });
      if (sq) { const u = s.once("saquearam", 1.2); tart(lerp(-80, -250, u), -300 - Math.sin(u * 3.1) * 200, 0.8, u * 300); croissant(lerp(0, 200, u), -280 - Math.sin(u * 3.1) * 240, 0.8, -u * 400); }
    } },
    // 4 worth less than a thousand, asked sixty thousand
    { theme: "teal", place: "room", cam: [[0, 1.3], [0, 1.4]], sfx: [["ting", "mil"], ["sting", "sessenta"]], draw(s) {
      chef({ x: -260, face: s.after("sessenta") ? "smug" : "neutral", arms: ["down", s.after("pediu") ? "point" : "down"] });
      group({ x: -40, y: -470, s: s.pop("mil") }, () => { rect(-80, -60, 160, 120, "#fdf6e6", 10); text("$ 1.000", 0, 0, 36, INK, 140); });
      group({ x: 170, y: -120, s: s.pop("sessenta"), r: 4 }, () => paper({ w: 260, h: 360, lines: ["CONTA", "$ 60.000"] }));
      if (s.after("sessenta")) burst(170, -500, s.once("sessenta", 0.5), 0.45);
    } },
    // 5 France adds debts: 600,000
    { theme: "lab", place: "room", cam: [[0, 1.25], [0, 1.35]], sfx: [["brush", "dívidas"], ["sting", "seiscentos"]], draw(s) {
      table({ x: 60, w: 460 }); frenchMinister({ x: -260, face: s.after("seiscentos") ? "smug" : "neutral", arms: ["down", "point"] }); frFlag({ x: 330, y: 0, pole: 520, w: 130, h: 80 });
      const n = Math.floor(s.ramp("dívidas", 1.4) * 6); for (let i = 0; i < n; i++) paper({ x: 40 + (i % 2) * 14, y: -142 - i * 26, w: 220, h: 26, r: (i % 3 - 1) * 3 });
      group({ x: 60, y: -330, s: s.pop("seiscentos") * 1.05 }, () => paper({ w: 320, h: 230, lines: ["FRANÇA COBRA", "$ 600.000"], color: "#fff3d6" }));
    } },
    // 6 Mexico refuses; warships arrive
    { theme: "day", place: "shore", cam: [[60, 1.1], [100, 1.15]], sfx: [["snap", "recusou"], ["whoosh", "navios"]], draw(s) {
      const torn = s.after("recusou");
      officer({ x: -280, face: torn ? "angry" : "neutral", arms: [torn ? "out" : "hold", torn ? "out" : "hold"], seed: 9 });
      if (!torn) paper({ x: -200, y: -170, w: 120, h: 150, lines: ["600.000"], s: 0.9 });
      else for (const k of [-1, 1]) paper({ x: -280 + k * (90 + s.once("recusou", 0.5) * 70), y: -150 + s.once("recusou", 0.8) * 130, w: 60, h: 150, r: k * 20 * s.once("recusou", 0.5) });
      const u = s.ramp("vieram", 1.5);
      ship({ x: lerp(900, 250, u), s: 0.5, flip: true }); ship({ x: lerp(1150, 470, u), s: 0.45, flip: true });
      if (u > 0) frFlag({ x: lerp(880, 230, u), y: -200, pole: 110, w: 90, h: 56 });
    } },
    // 7 blockade and bombardment of the fortress
    { theme: "dusk", place: "shore", cam: [[-60, 1.08], [-20, 1.12]], shake: ["bombardeou"], flash: "bombardeou", sfx: [["thunk", "fechou"], ["crash", "bombardeou"]], draw(s) {
      const b = s.after("bombardeou");
      fort(-250, b);
      ship({ x: 320, s: 0.56, flip: true }); frFlag({ x: 300, y: -230, pole: 110, w: 90, h: 56 });
      group({ x: -30, y: -420, s: s.pop("fechou") }, () => sign(["FECHADO"], { w: 230, h: 80, post: 0, color: "#e8c45a" }));
      if (b) { const u = s.once("bombardeou", 0.5); ell(lerp(200, -260, u), -150 - Math.sin(u * 3.1) * 140, 14, 14, INK, 0); smoke(200, -90, s.once("bombardeou", 1.4), 0.5); burst(-260, -200, s.once(s.at("bombardeou") + 0.45, 0.5), 0.7, "#ffb13a"); }
    } },
    // 8 Santa Anna rides into the fight
    { theme: "golden", place: "road", cam: [[0, 1.15], [80, 1.2]], sfx: [["whoosh", "correu"]], draw(s) {
            rider(lerp(-260, 160, s.ramp("correu", 1.6)), { walk: s.after("correu") ? 3 : false, face: s.after("luta") ? "angry" : "smug" });
      if (s.after("general")) group({ x: -150, y: -620, s: s.pop("general") }, () => bubble("SANTA ANNA", { y: 0, w: 330, size: 40 }));
      if (s.after("correu")) smoke(lerp(-260, 160, s.ramp("correu", 1.6)) - 160, -40, (s.since("correu") * 0.7) % 1, 0.4, "205,170,115");
    } },
    // 9 a cannon shot kills the horse and hits his leg
    { theme: "olive", cam: [[0, 1.2], [-20, 1.25]], shake: ["tiro", "perna"], sfx: [["crash", "tiro"], ["sting", "perna"]], draw(s) {
      cannon({ x: -330, s: 0.9 });
      if (s.after("tiro")) smoke(-220, -110, s.once("tiro", 1), 0.5, "120,115,120");
      if (!s.after("cavalo")) rider(170, { face: s.after("tiro") ? "shock" : "angry" });
      else { santa({ x: 120, y: -10, h: 300, sit: true, face: s.after("perna") ? "scared" : "shock", arms: [40, "out"] }); line([[110, -24], [10, -14]], INK, 22); line([[110, -24], [10, -14]], "#e8e2d2", 15); ell(2, -16, 10, 16, "#2b2230", 3); line([[135, -24], [235, -14]], INK, 22); line([[135, -24], [235, -14]], "#e8e2d2", 15); ell(243, -16, 10, 16, "#2b2230", 3); }
      if (s.after("cavalo")) smoke(330, -150, s.once("cavalo", 1.2), 0.7, "200,190,180");
      if (s.after("perna")) burst(200, -30, s.once("perna", 0.6), 0.45, "#ff8a5a");
    } },
    // 10 the leg has to be amputated
    { theme: "wood", place: "room", cam: [[0, 1.4], [0, 1.5]], sfx: [["creak", "amputada"]], draw(s) {
      const a = s.after("amputada");
      rect(-330, -260, 30, 260, "#7a4f30", 6); rect(170, -170, 30, 170, "#7a4f30", 6); rect(-330, -130, 530, 70, "#8a5a34", 6);
      santa({ x: -200, y: -110, h: 280, sit: true, hat: null, face: a ? "sad" : "scared", arms: ["down", "down"] });
      curve([[-240, -130], [-230, -200], [-150, -196], [0, -190], [130, -186], [170, -130]], INK, 4, "#fdf6e6");
      ell(166, -196, 14, 26, "#2b2230", 3); if (!a) ell(136, -196, 14, 26, "#2b2230", 3);
      if (a) group({ x: -20, y: -330, s: s.pop("amputada") }, () => { ell(0, 0, 60, 60, "#fff", 4); line([[-24, 0], [24, 0]], "#d8392f", 14); line([[0, -24], [0, 24]], "#d8392f", 14); });
      person({ x: 290, h: 310, coat: "#2a2a3a", trim: "#fdf6e6", pants: "#3a3546", hair: "#8f8a88", beard: "#8f8a88", face: a ? "sad" : "neutral", arms: ["down", "hold"], hold: () => rect(-30, -10, 60, 40, "#3a2a22", 8, 3), flip: true, seed: 6 });
    } },
    // 11 Mexico pays the 600,000
    { theme: "teal", place: "room", cam: [[0, 1.25], [0, 1.3]], sfx: [["ting", "pagou"], ["ting", "seiscentos"]], draw(s) {
      officer({ x: -300, face: "sad", arms: ["down", "out"], seed: 9 });
      frenchMinister({ x: 300, flip: true, face: s.after("seiscentos") ? "laugh" : "smug", arms: ["down", "hold"] });
      const n = Math.floor(s.ramp("pagou", 1.2) * 5); for (let i = 0; i < n; i++) bag(lerp(-140, 160, i / 4) + 0, 0, 0.95);
      if (s.after("seiscentos")) for (let i = 0; i < 5; i++) coin({ x: -200 + i * 100, y: -420 - Math.sin(s.since("seiscentos") * 3 + i) * 30, s: 0.7 * s.pop("seiscentos"), label: "$" });
    } },
    // 12 president Santa Anna gives the leg a state funeral
    { theme: "dusk", cam: [[0, 1.25], [0, 1.35]], sfx: [["sting", "funeral"], ["thunk", "perna"]], draw(s) {
      mxFlag({ x: -360, pole: 520, w: 150, h: 94 });
      if (s.after("presidente")) president({ x: -200, face: s.after("funeral") ? "sad" : "smug", arms: ["down", s.after("funeral") ? 150 : "down"] }); else santa({ x: -200, face: "neutral" });
      if (s.after("presidente") && !s.after("fez")) group({ x: -170, y: -560, s: s.pop("presidente") }, () => bubble("PRESIDENTE", { y: 0, w: 340, size: 40 }));
      line([[-176, -100], [-176, -30]], "#c8935a", 10);
      group({ x: 160, s: s.pop("fez") }, () => { rect(-160, -90, 320, 90, "#2a2530", 6); coffin(0, -90, 1); flowers(-120, -90); flowers(130, -90, 0.9); });
      if (s.after("perna")) legPic(160, -230, 0.95 * s.pop("perna"));
    } },
    // 13 parade, poems and cannon salutes
    { theme: "day", place: "road", cam: [[0, 1.08], [20, 1.1]], shake: ["canhões"], sfx: [["ting", "poemas"], ["crash", "canhões"]], draw(s) {
      const cx = lerp(20, 70, s.u);
      animal({ kind: "horse", x: cx + 235, s: 1.1, walk: 1.2, color: "#2a2530", seed: 4 });
      group({ x: cx }, () => { rect(-150, -180, 300, 70, "#3a2a30", 8); for (const k of [-100, 100]) { ell(k, -80, 60, 60, "#2b2230", 5); ell(k, -80, 12, 12, "#e8c45a", 3); } coffin(0, -180, 0.8); flowers(0, -260, 0.7); line([[150, -150], [220, -200]], INK, 6); });
      group({ x: -330, y: -300, s: s.pop("desfile") }, () => mxFlag({ x: 0, y: 300, pole: 560, w: 120, h: 76 }));
      if (s.after("poemas")) person({ x: -205, h: 300, coat: "#3a3546", hat: ["tophat", "#2a2530"], face: "talk", arms: ["down", "hold"], hold: () => paper({ y: 40, w: 120, h: 130, lines: ["POEMA"], s: s.pop("poemas") }), seed: 8 });
      if (s.after("canhões")) { cannon({ x: -390, s: 0.7, r: -40 }); smoke(-330, -330, s.once("canhões", 1.2), 0.5); burst(-320, -200, s.once("canhões", 0.4), 0.4, "#ffb13a"); }
    } },
    // 14 in a war against the US he loses even his wooden leg
    { theme: "olive", cam: [[0, 1.15], [20, 1.2]], sfx: [["whoosh", "guerra"], ["snap", "pau"]], draw(s) {
      const run = s.ramp(s.at("perdeu") - 0.2, 1.4);
      rider(lerp(-200, -800, run), { walk: 3.4, face: "scared", flip: true, sword: false });
      for (const [i, x] of [[0, 120], [1, 290]]) usSoldier({ x: lerp(x + 500, x, s.ramp("guerra", 1.2)), walk: s.after("pau") ? false : 3, face: s.after("pau") ? "laugh" : "angry", arms: ["down", i === 0 && s.after("pau") ? "up" : "out"], hold: i === 0 && s.after("pau") ? () => woodLeg(0, 100, 0.55 * s.pop("pau")) : null, seed: i + 3 });
      flag({ x: 380, pole: 480, w: 150, h: 94, stripes: ["#c8302c", "#fdf6e6", "#c8302c", "#fdf6e6", "#c8302c"], emblem: () => rect(0, 0, 60, 52, "#2f4fa0", 0, 0) });
      if (s.after("perdeu") && !s.after("pau")) woodLeg(lerp(-200, 0, s.ramp("perdeu", 0.5)), 0, 0.6, -80);
    } },
    // 15 it is in an American museum to this day
    { theme: "lab", place: "room", cam: [[0, 1.3], [0, 1.4]], sfx: [["ting", "museu"]], draw(s) {
      group({ x: 0, s: s.pop("museu") }, () => { rect(-120, -160, 240, 160, "#8a5a34", 6); rect(-130, -520, 260, 360, "rgba(220,240,250,.45)", 8); woodLeg(-10, -175, 1.2); rect(-90, -150, 180, 50, "#fdf6e6", 6, 3); text("SANTA ANNA", 0, -125, 26, INK, 160); });
      rect(-180, -820, 360, 90, "#fdf6e6", 10); text("MUSEU", 0, -775, 56, "#3a3546");
      crowd(2, { x: 0, w: 640, h: 270, face: "laugh" });
    } },
    // 16 punchline: they won't give it back
    { theme: "purple", place: "room", cam: [[0, 1.4], [0, 1.5]], shake: ["devolvem"], sfx: [["thunk", "devolvem"], ["laugh_hits", "devolvem"]], draw(s) {
      officer({ x: -280, face: s.after("devolvem") ? "angry" : "sad", arms: ["down", "out"], seed: 9 });
      person({ x: 230, h: 320, coat: "#4a6aa8", trim: "#e8c45a", pants: "#2a3050", hat: ["cap", "#2a3a6a"], face: "smug", flip: true, arms: ["hold", "hold"], hold: () => woodLeg(-10, 40, 0.45), seed: 5 });
      group({ x: 10, y: -540, s: s.pop("devolvem") * 1.2, r: -8 }, () => { rect(-140, -60, 280, 120, "#fdf6e6", 12, 8); text("NÃO", 0, 4, 80, "#c8302c"); });
    } },
  ],
};
