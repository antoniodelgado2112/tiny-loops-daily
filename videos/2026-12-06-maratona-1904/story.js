import { person, animal, crowd, sign, paper, bubble, burst, smoke, steam, confetti, zzz, text, rect, ell, line, poly, arc, curve, group, lerp, wob, rnd, shade, INK } from "../../engine/lib.js";

const SHIRT = "#f4f1ea";
/** a 1904 runner: white vest, long shorts, number on the chest */
const runner = (o) => {
  const { num = "", ...p } = o, h = p.h ?? 320, k = h / 200;
  person({ h, coat: SHIRT, trim: "#c8302c", pants: "#e9e3d3", walk: 2.4, ...p });
  if (num && !p.sit) group({ x: p.x ?? 0, y: (p.y ?? 0) - 62 * k - (p.jump ?? 0) * k, s: k, a: p.alpha ?? 1 }, () => { rect(-17, -13, 34, 26, "#fff", 3, 2.5); text(num, 0, 1, 18, INK, 28); });
};
const lorz = (o) => runner({ hair: "#2d2430", trim: "#3f66ad", num: "31", seed: 3, ...o });
const hicks = (o) => runner({ hair: "#b9772f", moustache: "#9a5f2a", trim: "#c8302c", num: "20", seed: 6, ...o });
const carvajal = (o) => person({ h: 300, coat: SHIRT, trim: SHIRT, pants: "#2f2b3a", hair: "#2d2430", moustache: "#2d2430", hat: ["beret", "#2d2430"], skin: "#d9a273", seed: 9, ...o });
const official = (o) => person({ coat: "#2f2f40", trim: "#e9e4d8", pants: "#3a3546", hat: ["tophat", "#2a2530"], moustache: "#5a3b26", ...o });
const trainer = (o) => person({ coat: "#6d4a30", trim: "#e8c45a", pants: "#3a3546", hat: ["cap", "#4a3b2a"], ...o });

/** spoked wheel, centre (x, y), turned by spin radians */
const wheel = (x, y, r, spin = 0) => { ell(x, y, r, r, "#3a3040", 5); ell(x, y, r - 12, r - 12, "#e8d9b0", 3); for (let i = 0; i < 6; i++) { const a = spin + i * 1.047; line([[x, y], [x + Math.cos(a) * (r - 12), y + Math.sin(a) * (r - 12)]], "#8a6236", 4); } ell(x, y, 9, 9, "#8a6236", 3); };
/** 1904 open motor car facing right. seat() draws the passengers (their legs hide behind the body). */
const car = ({ x = 0, y = 0, s = 1, flip, spin = 0, r = 0, lostWheel = false, seat, color = "#b8323a" } = {}) => group({ x, y, s, flip, r }, () => {
  rect(-215, -235, 80, 110, "#5a2d22", 16); // tall rear seat back
  seat?.();
  line([[70, -128], [104, -210]], INK, 7); ell(104, -212, 30, 9, "#3a3040", 4); // steering column + wheel
  rect(-215, -140, 280, 82, color, 12); rect(60, -120, 130, 62, shade(color, 0.78), 10); rect(185, -128, 18, 72, "#d6b25a", 4);
  ell(214, -114, 15, 15, "#f2c53d"); line([[-230, -60], [225, -60]], INK, 6);
  wheel(-125, -56, 56, spin); if (!lostWheel) wheel(130, -56, 56, spin);
});
const finish = (x, broken = 0, h = 560) => { for (const k of [-110, 110]) rect(x + k - 8, -h, 16, h, "#7a4f30", 2); rect(x - 140, -h - 20, 280, 88, "#fdf6e6", 8); text("CHEGADA", x, -h + 24, 50, "#c8302c", 240);
  if (!broken) line([[x - 102, -170], [x + 102, -170]], "#e5483f", 7); else for (const k of [-1, 1]) line([[x + k * 102, -170], [x + k * 80, -110 + broken * 30]], "#e5483f", 7); };
const apple = (x, y, s = 1, c = "#d8392f") => group({ x, y, s }, () => { ell(0, 0, 20, 18, c, 3); line([[0, -16], [3, -28]], "#5f3d22", 4); ell(10, -24, 8, 4, "#4f9a48", 2, -0.4); });
const tree = (x, s = 1) => group({ x, s }, () => { rect(-20, -260, 40, 260, "#7a4f30", 4); for (const [a, b, r] of [[-90, -300, 90], [90, -300, 90], [0, -380, 120]]) ell(a, b, r, r * 0.9, "#4f9a48"); for (let i = 0; i < 7; i++) apple(-120 + rnd(i + 3) * 240, -420 + rnd(i + 8) * 200, 0.9); });
const bottle = (x, y, s, label, color) => group({ x, y, s }, () => { rect(-16, -170, 32, 60, color, 6); rect(-50, -120, 100, 170, color, 18); rect(-22, -190, 44, 26, "#7a4f30", 5); rect(-46, -76, 92, 80, "#fdf6e6", 6, 3); text(label, 0, -36, 30, INK, 84); });
const egg = (x, y, s) => group({ x, y, s }, () => { ell(0, 0, 70, 22, "#e8eef2", 4); ell(0, -10, 48, 18, "#f6fbff", 3); ell(6, -16, 16, 13, "#f2c53d", 3); });
const drops = (x, y, t, n = 3) => { for (let i = 0; i < n; i++) { const u = (t * 1.3 + i / n) % 1; ell(x + (i - 1) * 40, y + u * 90, 8, 12, `rgba(120,190,240,${1 - u})`, 2); } };
const dizzy = (x, y, t) => { for (let i = 0; i < 4; i++) { const a = t * 4 + i * 1.57; poly([[x + Math.cos(a) * 60, y + Math.sin(a) * 18 - 14], [x + Math.cos(a) * 60 + 10, y + Math.sin(a) * 18], [x + Math.cos(a) * 60, y + Math.sin(a) * 18 + 14], [x + Math.cos(a) * 60 - 10, y + Math.sin(a) * 18]], "#ffd84a", 3); } };
const medal = (x, y, s = 1) => group({ x, y, s }, () => { line([[-26, -70], [0, -10]], "#3f66ad", 10); line([[26, -70], [0, -10]], "#c8302c", 10); ell(0, 14, 30, 30, "#f2c53d", 4); text("1", 0, 16, 30, "#8a5a14"); });

export default {
  music: { bpm: 118, key: 45 },
  scenes: [
    // 1 hook: the "winner" arrives by car
    { theme: "day", place: "road", cam: [[60, 1.2], [130, 1.3]], sfx: [["creak", 0.3], ["snap", "carro"]], draw(s) {
      const u = s.ramp(s.at("carro") - 1.4, 1.5), cx = lerp(-800, 260, u);
      crowd(4, { x: -230, w: 380, h: 200, face: s.after("carro") ? "shock" : "smile", arms: s.after("carro") ? ["up", "up"] : ["down", "down"] });
      finish(330, s.after("carro") ? s.once("carro", 0.4) : 0);
      car({ x: cx, s: 0.85, spin: s.t * 8 * (1 - u * 0.6), seat: () => { lorz({ x: -170, y: -90, h: 260, walk: false, arms: ["down", "wave"], face: "smug" }); person({ x: 20, y: -90, h: 250, coat: "#5a4a3a", hat: ["cap", "#3a3040"], arms: ["down", 70], face: "neutral" }); } });
      if (s.after("carro")) burst(330, -170, s.once("carro", 0.5), 0.5);
    } },
    // 2 heat
    { theme: "desert", place: "road", cam: [[0, 1.2], [20, 1.3]], sfx: [["ting", "graus"]], draw(s) {
      sign(["SAINT", "LOUIS"], { x: -310, w: 190 });
      const hot = s.ramp("calor", 0.6);
      runner({ x: lerp(-90, -30, s.u), num: "7", face: s.after("graus") ? "shock" : hot > 0.5 ? "sad" : "neutral", arms: ["down", "down"] });
      if (hot > 0) { steam(-60, -360, 1.1); drops(-50, -330, s.t); }
      group({ x: 250, y: -60 }, () => { rect(-38, -560, 76, 540, "#fff", 38, 5); const f = 90 + 220 * hot + 200 * s.ramp("graus", 0.6); rect(-18, -40 - f, 36, f + 30, "#e5483f", 18, 0); ell(0, 0, 60, 60, "#e5483f", 5); for (let i = 1; i < 9; i++) line([[22, -i * 58], [38, -i * 58]], INK, 3); });
      burst(250, -580, s.once("graus", 0.5), 0.5);
    } },
    // 3 dust from the officials' cars
    { theme: "golden", place: "road", cam: [[-40, 1.15], [0, 1.25]], shake: ["poeira"], sfx: [["creak", 0.2], ["dust", "poeira"]], draw(s) {
      const k = s.after("poeira") ? 1 + s.ramp("poeira", 0.6) : 0.5, cx = lerp(60, 210, s.u);
      runner({ x: -330, num: "12", seed: 2, face: s.after("poeira") ? "scared" : "neutral", hair: "#2d2430" });
      runner({ x: -140, num: "9", seed: 5, face: s.after("poeira") ? "scared" : "neutral" });
      car({ x: cx, s: 0.78, spin: s.t * 9, color: "#3f5a7a", seat: () => { official({ x: -170, y: -90, h: 250, face: "smug" }); official({ x: 20, y: -90, h: 240, hat: ["cap", "#3a3040"], face: "neutral", arms: ["down", 70], seed: 4 }); } });
      for (let i = 0; i < 5; i++) { const u = (s.t * 0.7 + i / 5) % 1; smoke(cx - 180 - u * 300 * k, -60, u, 0.6 * k, "205,170,115"); }
    } },
    // 4 only one well
    { theme: "desert", cam: [[-40, 1.25], [40, 1.3]], sfx: [["thunk", "poço"], ["ting", "caminho"]], draw(s) {
      runner({ x: -230, walk: false, num: "5", face: s.after("poço") ? "sad" : "shock", arms: ["down", "down"], hair: "#2d2430" });
      group({ x: -210, y: -560, s: s.pop("água") }, () => bubble("ÁGUA?", { x: 0, y: 0, w: 260 }));
      group({ x: 220, s: s.pop("poço") }, () => { for (const k of [-1, 1]) rect(k * 100 - 9, -330, 18, 330, "#7a4f30", 2); poly([[-140, -320], [140, -320], [0, -410]], "#c04a35"); line([[0, -320], [0, -210]], INK, 3); rect(-26, -210, 52, 44, "#8a6236", 6); rect(-120, -140, 240, 140, "#a8a29a", 10); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) rect(-112 + c * 58 + (r % 2) * 20, -132 + r * 44, 50, 36, shade("#a8a29a", 0.9 + 0.1 * rnd(r * 4 + c)), 4, 2); });
      if (s.after("caminho")) { const u = (s.since("caminho") * 0.9) % 1; ell(220, -160 + u * 60, 7, 10, "rgba(80,160,230,.9)", 2); }
    } },
    // 5 Carvajal, apples and a nap
    { theme: "day", cam: [[0, 1.2], [-30, 1.3]], sfx: [["leaves", "pomar"], ["snore", "cochilo"]], draw(s) {
      tree(300, 1.05);
      if (!s.after("cochilo")) carvajal({ x: 60, face: s.after("mal") ? "sad" : s.after("maçãs") ? "laugh" : "smile", r: s.after("mal") ? 8 : 0, arms: ["down", s.after("maçãs") ? "hold" : "down"], hold: s.after("maçãs") ? () => apple(4, 6, 1.2, s.after("mal") ? "#7d9a3a" : "#d8392f") : null });
      else { carvajal({ x: 140, y: -46, r: -90, face: "sleep", arms: ["down", "down"] }); zzz(-140, -150, 1.2); apple(200, -16, 1.1, "#7d9a3a"); }
      if (s.after("mal") && !s.after("cochilo")) for (let i = 0; i < 3; i++) arc(60, -110, 50 + i * 16, 0.3 + s.t * 3, 1.4 + s.t * 3, "#7d9a3a", 5);
    } },
    // 6 still finished fourth
    { theme: "teal", place: "road", cam: [[30, 1.45], [60, 1.55]], sfx: [["ting", "quarto"]], draw(s) {
      carvajal({ x: lerp(-200, -20, s.ramp(0, 1.2)), walk: s.after("quarto") ? false : 2.4, face: s.after("quarto") ? "laugh" : "smile", arms: s.after("quarto") ? ["cheer", "cheer"] : ["down", "down"] });
      group({ x: 230, y: -330, s: s.pop("quarto") * 1.1, r: -6 }, () => { ell(0, 0, 105, 105, "#4fa3e3", 6); ell(0, 0, 80, 80, null, 4); text("4º", 0, 6, 88, "#fff"); line([[-40, 96], [-60, 210]], "#3f66ad", 18); line([[40, 96], [60, 210]], "#3f66ad", 18); });
    } },
    // 7 chased by dogs off the course
    { theme: "olive", cam: [[0, 1.2], [-40, 1.25]], sfx: [["whoosh", "perseguido"], ["laugh_hits", "cachorros"]], draw(s) {
      group({ x: 270 }, () => { rect(-8, -300, 16, 300, "#7a4f30", 2); poly([[-110, -400], [80, -400], [120, -350], [80, -300], [-110, -300]], "#c99a5b"); text("PERCURSO", -14, -350, 36, "#3d2618", 170); });
      const rx = lerp(120, -230, s.u);
      runner({ x: rx, flip: true, walk: 3.4, num: "3", skin: "#8a5634", hair: "#2d2430", face: s.after("cachorros") ? "scared" : "smile", seed: 8 });
      for (const [i, d] of [[0, 230], [1, 400]]) animal({ kind: "dog", flip: true, walk: 3, x: rx + lerp(800, d, s.ramp(s.at("cachorros") + i * 0.15, 0.6)), s: 1.1 - i * 0.15, face: "angry", seed: i + 2, jump: s.hop(s.at("cachorros") + i * 0.2, 40) });
    } },
    // 8 Lorz gets a cramp and a ride
    { theme: "day", place: "road", cam: [[0, 1.15], [30, 1.2]], sfx: [["snap", "cãibra"], ["creak", "carona"]], draw(s) {
      const inCar = s.t > s.at("carro") + 0.15, cx = lerp(-900, 170, s.ramp(s.at("cãibra") + 0.1, 1.1));
      car({ x: cx, s: 0.88, spin: s.t * 8, color: "#2f7a5a", seat: () => { if (inCar) lorz({ x: -170, y: -90, h: 260, walk: false, arms: ["down", "wave"], face: "smug" }); person({ x: 20, y: -90, h: 250, coat: "#5a4a3a", hat: ["cap", "#3a3040"], arms: ["down", 70], face: "neutral", seed: 5 }); } });
      if (!inCar) { const cr = s.after("cãibra"); lorz({ x: -200, walk: cr ? false : 2.4, r: cr ? 12 : 0, face: cr ? "scared" : "neutral", arms: cr ? [30, s.after("pegou") ? "up" : 30] : ["down", "down"] }); burst(-180, -60, s.once("cãibra", 0.4), 0.35, "#ff8a5a"); }
    } },
    // 9 the car breaks, Lorz runs on, fresh
    { theme: "golden", place: "road", cam: [[40, 1.3], [110, 1.35]], shake: ["quebrou"], sfx: [["crash", "quebrou"], ["whoosh", "correr"]], draw(s) {
      const br = s.after("quebrou"), out = s.after("voltou"), cx = br ? 20 : lerp(-80, 20, s.ramp(0, 1.3));
      car({ x: cx, s: 0.78, spin: br ? 0 : s.t * 8, color: "#2f7a5a", lostWheel: br, r: br ? 6 : 0, seat: () => { if (!out) lorz({ x: -170, y: -90, h: 260, walk: false, face: br ? "shock" : "smug" }); person({ x: 20, y: -90, h: 250, coat: "#5a4a3a", hat: ["cap", "#3a3040"], arms: ["down", 70], face: br ? "angry" : "neutral", seed: 5 }); } });
      if (br) { smoke(cx + 150, -160, (s.since("quebrou") * 0.6) % 1, 0.7, "90,90,100"); wheel(cx + 102 + Math.min(s.since("quebrou"), 1.6) * 160, -44, 44, s.since("quebrou") * 6); }
      if (out) lorz({ x: lerp(cx + 40, 390, s.ramp("voltou", 1.3)), face: s.after("descansado") ? "smug" : "smile" });
    } },
    // 10 Lorz wins, the crowd cheers
    { theme: "day", place: "road", cam: [[-20, 1.15], [20, 1.2]], sfx: [["snap", "primeiro"], ["laugh_hits", "vibrou"]], draw(s) {
      const v = s.after("vibrou");
      crowd(6, { x: -40, w: 700, h: 180, face: v ? "laugh" : "smile", arms: v ? ["cheer", "cheer"] : ["down", "down"] });
      finish(200, s.after("primeiro") ? s.once("primeiro", 0.4) : 0);
      lorz({ x: lerp(-330, 330, s.ramp(s.at("primeiro") - 0.7, 1.4)), face: "laugh", arms: s.after("primeiro") ? ["cheer", "cheer"] : ["down", "down"] });
      if (v) confetti(s.since("vibrou"), 60);
    } },
    // 11 disqualified
    { theme: "wood", place: "room", cam: [[0, 1.25], [0, 1.35]], shake: ["desclassificado"], sfx: [["ting", "carona"], ["thunk", "desclassificado"]], draw(s) {
      official({ x: -250, h: 330, face: "angry", arms: ["hip", "point"] });
      group({ x: -20, y: -230, s: s.pop("carona") }, () => { paper({ y: 130, w: 260, h: 220, lines: [] }); car({ x: 0, y: 30, s: 0.42, color: "#2f7a5a", seat: () => lorz({ x: -170, y: -90, h: 260, walk: false, face: "smug" }) }); });
      const d = s.after("desclassificado");
      lorz({ x: 260, walk: false, flip: true, face: d ? "sad" : "smug", arms: d ? ["down", "down"] : ["hip", "hip"] });
      if (d) group({ x: 160, y: -470, r: -10, s: lerp(2, 1, s.ramp("desclassificado", 0.15)) }, () => { rect(-230, -46, 460, 92, "rgba(255,255,255,.6)", 10, 0); rect(-230, -46, 460, 92, null, 10, 8); text("DESCLASSIFICADO", 0, 4, 46, "#c8302c", 420); });
    } },
    // 12 Hicks can barely stand
    { theme: "dusk", place: "road", cam: [[0, 1.4], [0, 1.5]], sfx: [["creak", "pé"]], draw(s) {
      const wob2 = Math.sin(s.t * 3) * 9 + (s.after("pé") ? -14 * s.ramp("pé", 0.4) : 0);
      hicks({ x: lerp(-90, 40, s.u), walk: 1.2, r: wob2, face: "sad", arms: [40, 40] });
      dizzy(lerp(-90, 40, s.u) - 10, -440, s.t); drops(lerp(-90, 40, s.u), -390, s.t);
    } },
    // 13 egg whites, brandy and strychnine
    { theme: "olive", place: "road", cam: [[0, 1.25], [0, 1.3]], sfx: [["ting", "ovo"], ["ting", "conhaque"], ["sting", "estricnina"]], draw(s) {
      trainer({ x: -270, face: "smile", arms: ["down", "out"] });
      hicks({ x: 270, walk: false, flip: true, r: Math.sin(s.t * 3) * 7, face: s.after("estricnina") ? "shock" : "sad", arms: [40, 40] });
      egg(-150, -560, s.pop("ovo") * 1.3);
      bottle(20, -470, s.pop("conhaque") * 1.25, "CONHAQUE", "#8a4a22");
      bottle(190, -470, s.pop("estricnina") * 1.25, "ESTRICNINA", "#3a5a4a");
      burst(270, -390, s.once("estricnina", 0.5), 0.6);
    } },
    // 14 carried over the line
    { theme: "golden", place: "road", cam: [[-40, 1.15], [60, 1.2]], sfx: [["snap", "linha"]], draw(s) {
      finish(280, s.after("linha") ? s.once("linha", 0.4) : 0);
      const x = lerp(-280, 200, s.ramp(0, 2.4));
      trainer({ x: x - 120, walk: 2, face: "scared", arms: ["down", 120] });
      hicks({ x, y: -50, walk: 4, face: "sleep", arms: [110, 110] });
      trainer({ x: x + 120, walk: 2, face: "scared", arms: ["down", 120], flip: true, seed: 3, hat: ["cap", "#3a5a4a"], coat: "#4b6a8a" });
    } },
    // 15 twist: rat poison
    { theme: "purple", place: "room", cam: [[0, 1.4], [0, 1.5]], shake: ["rato"], sfx: [["sting", "veneno"], ["thunk", "rato"]], draw(s) {
      hicks({ x: -220, walk: false, face: s.after("rato") ? "shock" : "smile", r: Math.sin(s.t * 2) * 4, arms: ["down", "down"] }); medal(-220, -95, 0.75);
      bottle(40, -20, 1.3, s.after("veneno") ? "VENENO" : "ESTRICNINA", "#3a5a4a");
      animal({ kind: "rat", x: 230, flip: true, s: s.pop("rato") * 1.4, face: "shock" });
      if (s.after("rato")) group({ x: 250, y: -230, s: s.pop("rato") }, () => text("!", 0, 0, 90, "#ffd84a"));
    } },
  ],
};
