import { person, animal, crowd, sign, paper, bubble, burst, smoke, confetti, table, text, rect, ell, line, poly, arc, curve, group, lerp, clamp, rnd, wob, shade, INK } from "../../engine/lib.js";

// Olympic art competitions, 1912-1948: Coubertin's gold-medal poem under false names, Winans' gold in shooting and sculpture.
const GOLD = "#f2c53d", BRONZE = "#b9793a", BRONZE2 = "#8a5626";

/** Pierre de Coubertin: dark frock coat, big dark moustache */
const coub = (o) => person({ h: 340, coat: "#2f2f40", trim: "#e9e4d8", pants: "#3a3546", hair: "#3a2a22", moustache: "#3a2a22", seed: 4, ...o });
/** 1912 judge: top hat, grey beard */
const judge = (o) => person({ h: 300, coat: "#4a3b5a", trim: "#e9e4d8", pants: "#3a3546", hair: "#9a948f", beard: "#c9c4bd", hat: ["tophat", "#2a2530"], ...o });
/** Walter Winans: tweed jacket, cap, moustache */
const winans = (o) => person({ h: 330, coat: "#7a6a4a", trim: "#c8302c", pants: "#4a4036", hair: "#6a4a30", moustache: "#6a4a30", hat: ["cap", "#5a4a32"], seed: 7, ...o });
/** committee official in grey suit */
const official = (o) => person({ h: 320, coat: "#5d6472", trim: "#e9e4d8", pants: "#3a3546", hair: "#8f8a88", moustache: "#8f8a88", seed: 9, ...o });

/** gold medal on a ribbon; (x, y) = ribbon top. label on the disc */
const medal = (x, y, s = 1, label = "1", c = GOLD) => { if (s <= 0.01) return; group({ x, y, s }, () => {
  line([[-24, 0], [0, 58]], "#3f66ad", 11); line([[24, 0], [0, 58]], "#c8302c", 11);
  ell(0, 84, 32, 32, c, 4); ell(0, 84, 23, 23, null, 3); text(label, 0, 87, 30, shade(c, 0.55));
}); };
/** shine sparkles around a point */
const shine = (x, y, t, r = 70) => { for (let i = 0; i < 4; i++) { const a = i * 1.57 + t * 1.5, k = 0.6 + 0.4 * Math.sin(t * 6 + i); group({ x: x + Math.cos(a) * r, y: y + Math.sin(a) * r, s: k, r: t * 90 }, () => poly([[0, -16], [5, -5], [16, 0], [5, 5], [0, 16], [-5, 5], [-16, 0], [-5, -5]], "#fff6c0", 2)); } };
/** a scroll with handwritten lines; open 0..1, title on top */
const scroll = (x, y, s = 1, open = 1, title = "ODE") => group({ x, y, s }, () => {
  const h = 40 + 200 * open;
  rect(-90, -h / 2, 180, h, "#fbf1d8", 4);
  if (open > 0.5) { text(title, 0, -h / 2 + 34, 34, "#8a3a2a", 150); for (let i = 0; i < 4; i++) { const yy = -h / 2 + 74 + i * 34; if (yy < h / 2 - 14) curve([[-60, yy], [-30, yy - 6], [0, yy + 4], [30, yy - 4], [60, yy]], "#6a5a7a", 4); } }
  for (const k of [-1, 1]) { rect(-104, k * h / 2 - 12, 208, 24, "#d9c08a", 12); ell(-104, k * h / 2, 10, 14, "#8a6236", 3); ell(104, k * h / 2, 10, 14, "#8a6236", 3); }
});
/** envelope with a name; (x, y) centre */
const envelope = (x, y, s = 1, name = "", r = 0) => group({ x, y, s, r }, () => { rect(-110, -66, 220, 132, "#f4ead2", 6); line([[-108, -64], [0, 6], [108, -64]], "#b8a682", 4); ell(0, 6, 16, 16, "#c8302c", 3); if (name) text(name, 0, 40, 30, INK, 190); });
/** painter's easel with a little landscape painting */
const easel = (x, s = 1, pic = 1) => group({ x, s }, () => {
  line([[-70, 0], [-20, -420]], "#7a4f30", 12); line([[70, 0], [20, -420]], "#7a4f30", 12); line([[0, -10], [0, -400]], "#6a4228", 10);
  rect(-110, -230, 220, 16, "#8a6236", 4);
  group({ y: -330, s: pic }, () => { rect(-100, -100, 200, 170, "#fff", 4, 6); rect(-88, -88, 176, 70, "#8fd0e8", 2, 0); ell(50, -60, 20, 20, GOLD, 0); poly([[-88, 58], [-88, -10], [-30, -40], [30, -6], [88, -30], [88, 58]], "#66b558", 0); rect(-100, -100, 200, 170, null, 4, 6); });
});
/** artist's palette */
const palette = (x, y, s = 1) => group({ x, y, s }, () => { curve([[-60, -10], [-40, -44], [20, -50], [64, -20], [56, 28], [10, 40], [-6, 14], [-40, 34], [-64, 20]], INK, 4, "#d9a86a"); for (const [a, b, c] of [[-30, -22, "#e5483f"], [0, -32, "#4fa3e3"], [30, -24, GOLD], [42, 8, "#66b558"]]) ell(a, b, 10, 9, c, 2); });
/** wooden box marked POEMAS */
const box = (x, s = 1, label = "POEMAS") => group({ x, s }, () => { rect(-120, -150, 240, 150, "#b98a52", 6); rect(-120, -150, 240, 26, "#8a6236", 4); rect(-80, -100, 160, 46, "#f1e3c2", 4, 3); text(label, 0, -76, 32, INK, 150); });
/** 1900s rifle, pointing right; (x, y) = stock */
const rifle = (x, y, r = 0) => group({ x, y, r }, () => { poly([[-60, -10], [20, -14], [20, 10], [-60, 22]], "#7a4f30", 4); rect(16, -12, 190, 12, "#3a3a46", 3, 3); rect(30, 2, 40, 10, "#3a3a46", 2, 2); });
/** wooden running-deer target on a rail */
const deerTarget = (x, hit = 0) => group({ x }, () => {
  rect(-160, -30, 320, 14, "#6a4228", 3); for (const k of [-140, 140]) rect(k - 8, -30, 16, 30, "#6a4228", 2);
  animal({ kind: "goat", y: -22, s: 0.9, color: "#c99a5b", face: hit ? "shock" : "neutral" });
  for (const [r, c] of [[40, "#fff"], [26, "#c8302c"], [12, "#fff"]]) ell(10, -110, r, r, c, 3);
  if (hit) ell(10, -110, 7, 7, INK, 0);
});
/** sulky (two-wheeled racing cart) with a driver; c = colour */
const sulky = (x, y, s, c, c2, spin = 0) => group({ x, y, s }, () => {
  line([[-10, -70], [150, -120]], c2, 9); // shafts to the horse
  person({ x: -50, y: -70, h: 200, sit: true, coat: c, trim: c2, pants: c2, skin: shade(c, 1.1), hair: c2, hat: ["cap", c2], face: "neutral", arms: [70, 80], walk: false });
  rect(-100, -96, 90, 20, c2, 4);
  ell(-40, -64, 64, 64, null, 7); ell(-40, -64, 64, 64, c2, 0); ell(-40, -64, 52, 52, shade(c, 1.15), 0); for (let i = 0; i < 6; i++) { const a = spin + i * 1.047; line([[-40, -64], [-40 + Math.cos(a) * 52, -64 + Math.sin(a) * 52]], c2, 4); } ell(-40, -64, 64, 64, null, 6);
});
/** bronze trotting horse and sulky; bronze = true for statue colours */
const trotter = (x, y, s = 1, t = 0, bronze = true) => {
  const c = bronze ? BRONZE : "#9a6238", c2 = bronze ? BRONZE2 : "#5a3a22";
  group({ x, y, s }, () => {
    sulky(-110, 0, 1, bronze ? BRONZE : "#c8302c", c2, t);
    animal({ kind: "horse", x: 90, color: c, walk: bronze ? false : 2.4, face: bronze ? "neutral" : "smile", seed: 3 });
  });
};
/** blackboard-style medal table */
const board = (x, y, w, h, title) => group({ x, y }, () => { rect(-w / 2 - 14, -h - 14, w + 28, h + 28, "#8a6236", 8); rect(-w / 2, -h, w, h, "#2f5a48", 6, 3); text(title, 0, -h + 44, 40, "#f4f1ea", w - 40); });
/** rubber eraser */
const eraser = (x, y, s = 1, r = -12) => group({ x, y, s, r }, () => { rect(-60, -30, 120, 60, "#f2a0b3", 10); rect(-60, -30, 50, 60, "#4fa3e3", 10); });
const crumbs = (x, y, u) => { if (u <= 0 || u >= 1) return; for (let i = 0; i < 10; i++) ell(x + (rnd(i) - 0.5) * 140, y + u * (60 + 120 * rnd(i + 3)), 6, 4, `rgba(242,160,179,${1 - u})`, 0); };
/** greek column */
const column = (x, h = 520) => group({ x }, () => { rect(-60, -24, 120, 24, "#e9e3d3", 3); rect(-44, -h + 30, 88, h - 54, "#f4f1ea", 3); for (const k of [-24, 0, 24]) line([[k, -h + 40], [k, -34]], "#cfc6b4", 4); rect(-64, -h, 128, 30, "#e9e3d3", 3); });

export default {
  hook: "OURO COM POEMA",
  music: { bpm: 116, key: 48 },
  scenes: [
    // 1 hook: Coubertin on the podium, gold medal, showing his poem; the runner-up stunned
    { theme: "golden", cam: [[0, 1.42], [20, 1.5]], sfx: [["ting", "ouro"], ["sting", "poema"]], draw(s) {
      group({ x: -60 }, () => { rect(-130, -150, 260, 150, "#e9e3d3", 6); text("1", 0, -70, 80, "#c8952a"); });
      rect(-370, -90, 220, 90, "#d9d2c2", 6); text("2", -260, -40, 60, "#8f8a99");
      person({ x: -260, y: -90, h: 270, coat: "#f4f1ea", trim: "#3f66ad", pants: "#e9e3d3", hair: "#2d2430", face: s.after("poema") ? "shock" : s.after("ouro") ? "sad" : "neutral", arms: s.after("poema") ? [150, 150] : ["down", "down"], seed: 2, jump: s.hop("poema", 30) });
      coub({ x: -60, y: -150, face: "smug", arms: ["down", "out"] });
      const k = 340 / 200; medal(-60, -150 - 100 * k, 0.75 + 0.2 * s.pop("ouro"));
      if (s.after("ouro")) shine(-60, -150 - 100 * k + 66, s.since("ouro"), 55);
      group({ x: 200, y: -330, r: 4 + wob(0.8) * 3, s: 1 + 0.12 * s.pop("poema") }, () => scroll(0, 0, 0.95, 1, "POEMA"));
      burst(200, -330, s.once("poema", 0.5), 0.55);
    } },
    // 2 he did not sign with his own name
    { theme: "wood", place: "room", cam: [[0, 1.35], [0, 1.45]], shake: ["nome"], sfx: [["scrape", "usou"], ["thunk", "nome"]], draw(s) {
      coub({ x: -250, face: s.after("nome") ? "smug" : "neutral", arms: ["down", "point"], look: 0.6 });
      group({ x: 160, y: -170 }, () => {
        paper({ w: 320, h: 380, lines: ["ODE AO", "ESPORTE"], r: 2 });
        for (let i = 0; i < 3; i++) curve([[-110, -230 + i * 40], [-40, -236 + i * 40], [40, -226 + i * 40], [110, -232 + i * 40]], "#6a5a7a", 4);
        text("Coubertin", 0, -50, 46, "#2f2f60", 260);
        if (s.after("nome")) { const u = s.ramp("nome", 0.25); line([[-130, -90], [lerp(-130, 130, u), lerp(-90, -10, u)]], "#d8392f", 14); line([[-130, -10], [lerp(-130, 130, u), lerp(-10, -90, u)]], "#d8392f", 14); }
      });
      group({ x: -250, y: -480, s: s.pop("próprio") }, () => text("?", 0, 0, 110, "#ffd84a"));
    } },
    // 3 Coubertin, who revived the Games, loved art
    { theme: "day", cam: [[-40, 1.25], [40, 1.3]], sfx: [["whoosh", "recriou"], ["ting", "arte"]], draw(s) {
      column(-330, 500 * clamp(0.3 + s.ramp("recriou", 0.5)));
      group({ x: -330, y: -520, s: s.pop("jogos") }, () => { rect(-40, 0, 80, 40, "#d9c08a", 4); });
      coub({ x: -60, face: s.after("arte") ? "laugh" : "smile", arms: s.after("arte") ? ["hold", "out"] : ["down", "wave"], hold: s.after("arte") ? () => palette(0, 0, 0.9 * s.pop("arte")) : null });
      group({ x: 250 }, () => easel(0, 1, s.pop("arte")));
    } },
    // 4 1912 Stockholm: medals for art, next to running and wrestling
    { theme: "teal", place: "road", cam: [[0, 1.2], [0, 1.3]], sfx: [["ting", "arte"], ["snap", "jogos"]], draw(s) {
      sign(["ESTOCOLMO", "1912"], { x: -270, w: 250, post: 150 });
      person({ x: lerp(-120, 20, s.u), walk: 3, coat: "#f4f1ea", trim: "#3f66ad", pants: "#e9e3d3", hair: "#2d2430", face: "smile", seed: 3 });
      group({ x: 260 }, () => easel(0, 0.95, s.pop("arte")));
      person({ x: 150, h: 280, coat: "#7a53a8", trim: GOLD, hat: ["beret", "#2d2430"], face: s.after("jogos") ? "laugh" : "smile", arms: ["down", "point"], seed: 5, flip: false });
      medal(260, -560, 1.1 * s.pop("jogos"), "1");
      if (s.after("jogos")) shine(260, -476, s.since("jogos"), 60);
    } },
    // 5 almost nobody sent poems
    { theme: "wood", place: "room", cam: [[0, 1.4], [20, 1.5]], sfx: [["creak", "ninguém"], ["snore", "poemas"]], draw(s) {
      table({ x: 0, w: 520, h: 150 });
      box(20, 1);
      judge({ x: -250, face: s.after("poemas") ? "sleep" : s.after("ninguém") ? "sad" : "neutral", arms: ["down", s.after("ninguém") ? 40 : "down"], r: s.after("poemas") ? -6 : 0 });
      // a lonely envelope sliding in, then nothing
      envelope(lerp(300, 30, s.ramp(0.1, 0.7)), lerp(-420, -175, s.ramp(0.5, 0.5)), 0.5, "", lerp(20, 0, s.ramp(0.5, 0.5)));
      if (s.after("poemas")) { const z = s.since("poemas"); text("Z", -200 + z * 60, -420 - z * 90, 50 + z * 20, "#f3f3ff"); }
      group({ x: -170, y: -470, s: s.pop("ninguém") }, () => bubble("SÓ ISSO?", { y: 0, w: 300 }));
    } },
    // 6 Coubertin sends one himself, under two invented names
    { theme: "night", place: "room", cam: [[0, 1.3], [-20, 1.38]], sfx: [["brush", "mandou"], ["ting", "dois"], ["ting", "inventados"]], draw(s) {
      table({ x: -140, w: 360, h: 140 });
      group({ x: -230, y: -150 }, () => { rect(-12, -70, 24, 70, "#fff6e0", 3); ell(0, -86, 10, 16, "#ffb13a", 2); ell(0, -86, 30, 30, "rgba(255,220,120,.25)", 0); });
      coub({ x: -60, face: "smug", arms: ["down", "hold"], hold: () => envelope(30, -10, 0.55, "", -10 + wob(2) * 4) });
      group({ x: 200, y: -560, s: s.pop("dois"), r: -6 }, () => { rect(-150, -40, 300, 80, "#fff", 10); text("G. HOHROD", 0, 4, 40, "#2f2f60", 270); });
      group({ x: 200, y: -420, s: s.pop("inventados"), r: 5 }, () => { rect(-150, -40, 300, 80, "#fff", 10); text("M. ESCHBACH", 0, 4, 40, "#2f2f60", 270); });
      if (s.after("inventados")) { group({ x: -230, y: -480, s: s.pop("inventados") }, () => text("SHH!", 0, 0, 64, "#ffd84a")); }
    } },
    // 7 the judges give gold to the "Ode to Sport"
    { theme: "purple", place: "room", cam: [[0, 1.2], [0, 1.3]], flash: "ouro", sfx: [["sting", "ouro"], ["laugh_hits", "esporte"]], draw(s) {
      table({ x: -60, w: 560, h: 140 });
      judge({ x: -320, face: s.after("ouro") ? "laugh" : "neutral", arms: ["down", "out"] });
      judge({ x: -120, face: s.after("ouro") ? "laugh" : "talk", coat: "#3a5a4a", seed: 3, arms: ["down", "point"] }); line([[40, -230], [40, 0]], "#6a4228", 12); line([[0, 0], [80, 0]], "#6a4228", 12); scroll(40, -330, 0.75, 1, "ODE");
      judge({ x: 200, face: s.after("ouro") ? "smile" : "neutral", coat: "#6a3a3a", seed: 5, beard: "#e0dcd6", arms: ["out", "down"], flip: true });
      // Coubertin peeking from the side, smug
      coub({ x: 390, h: 320, face: "smug", flip: true, look: 0.6, r: -8 * s.ramp("ouro", 0.4) });
      medal(40, -700, 1.2 * s.pop("ouro"));
      if (s.after("esporte")) confetti(s.since("esporte"), 40);
    } },
    // 8 an American won gold in shooting AND sculpture
    { theme: "olive", cam: [[-60, 1.15], [60, 1.2]], flash: "tiro", sfx: [["snap", "tiro"], ["ting", "escultura"]], draw(s) {
      const k = 330 / 200, sc = s.after("escultura");
      winans({ x: -260, face: sc ? "laugh" : "smug", arms: [sc ? "cheer" : "down", sc ? "cheer" : "point"], hold: sc ? null : () => rifle(-10, 0, -2) });
      medal(-260, -100 * k, 0.6 * s.pop("ouro"));
      deerTarget(160, s.after("tiro"));
      if (s.after("tiro")) burst(-30, -168, s.once("tiro", 0.4), 0.35);
      group({ x: 150, y: -480, s: s.pop("escultura"), r: -4 }, () => { rect(-200, -60, 400, 120, "#fff", 14); text("+ ESCULTURA", 0, 6, 60, BRONZE2, 370); });
      medal(-225, -100 * k + 6, s.pop("escultura") * 0.6, "1");
    } },
    // 9 a bronze horse pulling a sulky
    { theme: "lab", place: "room", cam: [[0, 1.38], [20, 1.44]], sfx: [["thunk", "cavalo"], ["ting", "charrete"]], draw(s) {
      rect(-140, -120, 480, 120, "#e9e3d3", 6); rect(-120, -140, 440, 24, "#d9d2c2", 4);
      const p = s.pop("cavalo");
      if (p > 0) trotter(110, -140, 0.85 * p, 0, true);
      if (s.after("charrete")) shine(20, -240, s.since("charrete"), 90);
      winans({ x: -250, h: 300, face: "smile", arms: ["down", "point"], look: 0.6 });
      medal(-265, -100 * 1.5, 0.55, "1"); medal(-230, -100 * 1.5 + 6, 0.55, "1");
      group({ x: 100, y: -40, s: s.pop("bronze") }, () => { rect(-110, -24, 220, 48, "#fdf6e6", 6); text("BRONZE", 0, 3, 30, BRONZE2, 200); });
    } },
    // 10 art gave medals until 1948
    { theme: "dusk", cam: [[0, 1.25], [0, 1.3]], sfx: [["whoosh", "medalhas"], ["ting", "oito"]], draw(s) {
      const u = s.ramp("medalhas", 1.6 * 1), yr = Math.round(lerp(1912, 1948, clamp((s.t - s.at("medalhas")) / (s.at("oito") - s.at("medalhas") + 0.3))));
      group({ x: -200, y: -420 }, () => { rect(-150, -150, 300, 260, "#fdf6e6", 10); rect(-150, -150, 300, 60, "#c8302c", 10); for (const k of [-80, 80]) ell(k, -150, 12, 12, "#3a3040", 3); text(String(s.after("medalhas") ? yr : 1912), 0, 24, 96, INK, 270); });
      // pile of art medals grows
      const n = Math.floor(lerp(1, 12, s.ramp("medalhas", 2.4)));
      for (let i = 0; i < n; i++) { const c = i % 3 === 0 ? GOLD : i % 3 === 1 ? "#cfd3db" : "#c98a4a"; ell(210 + (i % 4 - 1.5) * 70, -40 - Math.floor(i / 4) * 64, 34, 30, c, 4); }
      palette(-200, -110, 1.1); easel(380, 0.6, 1);
    } },
    // 11 the committee erased all of them from the count
    { theme: "wood", place: "room", cam: [[0, 1.25], [0, 1.32]], shake: ["apagou"], sfx: [["brush", "apagou"], ["scrape", "contagem"]], draw(s) {
      board(80, -180, 560, 380, "MEDALHAS");
      const e = s.ramp("apagou", 1.2);
      for (let i = 0; i < 8; i++) { const mx = -130 + (i % 4) * 140, my = -440 + Math.floor(i / 4) * 130, gone = e > (i % 4) / 4 + 0.05; if (!gone) { medal(80 + mx, my - 60, 0.75, "1", [GOLD, "#cfd3db", "#c98a4a", GOLD][i % 4]); } }
      official({ x: -300, face: s.after("apagou") ? "smug" : "neutral", arms: ["down", s.after("apagou") ? 120 : "down"] });
      if (s.after("apagou")) { const ex = lerp(-50, 380, e), ey = -440 + Math.sin(s.t * 14) * 30 + (e > 0.5 ? 130 : 0); eraser(ex, ey, 1.1); crumbs(ex, ey + 30, (s.since("apagou") * 1.4) % 1); }
      else eraser(-220, -270, 0.9);
    } },
    // 12 punchline: even the founder's own gold
    { theme: "purple", place: "room", cam: [[0, 1.45], [0, 1.55]], shake: ["criador"], sfx: [["brush", "ouro"], ["sting", "criador"]], draw(s) {
      const k = 340 / 200, gone = s.after("criador");
      coub({ x: -120, face: gone ? "shock" : "smile", arms: gone ? [130, 130] : ["down", "down"] });
      if (!gone) medal(-120, -98 * k, 1 - 0.5 * s.ramp("ouro", 1.0));
      else crumbs(-120, -98 * k + 60, s.once("criador", 0.8));
      const ex = gone ? lerp(-80, 220, s.ramp("criador", 0.5)) : -60 + Math.sin(s.t * 14) * 30 * s.after("ouro");
      official({ x: 230, flip: true, face: "smug", arms: ["down", 110] });
      eraser(s.after("ouro") ? ex : 120, s.after("ouro") ? -98 * k + 80 : -230, 1);
    } },
  ],
};
