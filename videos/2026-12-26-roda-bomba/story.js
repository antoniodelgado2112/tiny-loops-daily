import { person, crowd, sign, paper, bubble, burst, smoke, bulb, text, rect, ell, line, poly, arc, curve, group, lerp, clamp, rnd, wob, shade, INK } from "../../engine/lib.js";

// The Great Panjandrum (1943-1944): a British rocket-driven explosive wheel that, in its final test on the beach
// of Westward Ho!, lost its rockets, turned and sent the admirals diving for cover.

const SAND = ["#5fb0e6", "#c4e6f5", "#8fbf7a", "#4f8a5a", "#ecd49a", "#d9b877", "#fff3b0"], SANDD = ["#e98a4f", "#f6c58a", "#c9a36a", "#7d6a4a", "#e2c48a", "#c9a46a", "#ffe2a0"];
const NAVY = "#1f2a48", GOLD = "#e8c45a", STEEL = "#6d7380", WOOD = "#a8713f";

/** Royal Navy admiral: dark coat, gold trim, peaked cap, white beard */
const admiral = (o) => person({ h: 310, coat: NAVY, trim: GOLD, pants: "#1a2238", hair: "#d8d4cc", beard: o.beard ?? "#e9e6df", hat: ["cap", NAVY], ...o });
/** naval engineer in overalls */
const engineer = (o) => person({ h: 300, coat: "#5a6b52", trim: "#c9b98a", pants: "#4a4a3a", hair: "#6a4a30", hat: ["cap", "#3f4a36"], seed: 5, ...o });
/** Second World War navy photographer: duffel coat, beret */
const photog = (o) => person({ h: 300, coat: "#8a6a44", trim: "#5a4028", pants: "#3a3546", hair: "#3a2a22", moustache: "#3a2a22", hat: ["beret", "#2a2a3a"], seed: 8, ...o });

/** one cordite rocket strapped tangentially; lit = flame at the tail */
const rocket = (lit, k = 1) => group({ s: k }, () => {
  if (lit) { const f = 1 + 0.25 * Math.sin(wob(3) * 3 + Math.random() * 0); curve([[-38, -10], [-70 * f, -6], [-96 * f, 0], [-70 * f, 6], [-38, 10]], INK, 3, "#ff9a3a"); ell(-50, 0, 16 * f, 6, "#fff0a0", 0); }
  rect(-40, -12, 74, 24, "#b8323a", 6, 3.5); poly([[34, -12], [56, 0], [34, 12]], "#d9d2c0", 3.5); rect(-30, -12, 8, 24, "#e8d9b0", 1, 0);
});
/** the Panjandrum seen from the side: back wheel, explosive drum, front wheel with rockets.
 *  R = wheel radius, spin = radians, n = rockets, lit, gone = number of rockets missing */
const panj = ({ x = 0, y = 0, s = 1, R = 230, spin = 0, n = 10, lit = true, gone = 0, r = 0, label = true } = {}) => group({ x, y, s, r }, () => {
  const cy = -R;
  const wheel = (dx, dy, col) => { ell(dx, cy + dy, R, R, INK, 0); ell(dx, cy + dy, R - 4, R - 4, col, 0); ell(dx, cy + dy, R - 26, R - 26, null, 4);
    for (let i = 0; i < 16; i++) { const a = spin + i * 0.3927; line([[dx + Math.cos(a) * (R - 22), cy + dy + Math.sin(a) * (R - 22)], [dx + Math.cos(a) * (R + 2), cy + dy + Math.sin(a) * (R + 2)]], shade(col, 0.6), 6); } };
  // back wheel (darker), drum, front wheel ring with spokes only
  group({}, () => { ell(44, cy - 24, R, R, shade(STEEL, 0.75), 4); ell(44, cy - 24, R - 30, R - 30, shade(WOOD, 0.7), 4); });
  rect(-R * 0.56 + 22, cy - R * 0.56 - 12, R * 1.12, R * 1.12, "#4f5a3a", R * 0.56, 4);
  ell(0, cy, R, R, STEEL, 5); ell(0, cy, R - 28, R - 28, null, 5);
  for (let i = 0; i < 16; i++) { const a = spin + i * 0.3927; line([[Math.cos(a) * (R - 4), cy + Math.sin(a) * (R - 4)], [Math.cos(a) * (R - 24), cy + Math.sin(a) * (R - 24)]], shade(STEEL, 0.65), 5); }
  for (let i = 0; i < 6; i++) { const a = spin + i * 1.047; line([[0, cy], [Math.cos(a) * (R - 28), cy + Math.sin(a) * (R - 28)]], INK, 16); line([[0, cy], [Math.cos(a) * (R - 28), cy + Math.sin(a) * (R - 28)]], WOOD, 9); }
  ell(0, cy, 34, 34, "#5a5560", 4);
  if (label) { rect(-74, cy + 52, 148, 46, "#ffd84a", 6, 4); text("BOMBA", 0, cy + 76, 32, INK, 130); }
  for (let i = gone; i < n; i++) { const a = spin + i * (6.283 / n); group({ x: Math.cos(a) * (R + 4), y: cy + Math.sin(a) * (R + 4), r: (a + Math.PI / 2) * 57.3 + 180 }, () => rocket(lit, 0.9)); }
});
/** sooty trail behind a rolling wheel */
const trail = (x, y, t, dir = 1, k = 1) => { for (let i = 0; i < 4; i++) { const u = (t * 0.9 + i / 4) % 1; smoke(x + dir * u * 260 * k, y, u, 0.45 * k, "120,115,125"); } };
/** stray rocket flying away along an arc */
const loose = (x0, y0, u, dx, dy, k = 1) => { if (u <= 0) return; const x = x0 + dx * u, y = y0 + dy * u - 380 * Math.sin(u * Math.PI) * k; group({ x, y, r: Math.atan2(dy - 1200 * Math.cos(u * Math.PI) * k, dx) * 57.3 }, () => rocket(true, 1.1)); smoke(x - dx * 0.08, y + 20, (u * 2) % 1, 0.25, "200,195,205"); };
/** simplified Union flag on a pole */
const ukflag = (x, y, s = 1) => group({ x, y, s }, () => {
  rect(-6, -420, 12, 420, "#7a4f30", 2);
  group({ x: 0, y: -410, sy: 1 + 0.03 * wob(0.8) }, () => {
    const w = 230, h = 140; rect(0, 0, w, h, "#24418f", 2, 4);
    line([[0, 0], [w, h]], "#fff", 26); line([[w, 0], [0, h]], "#fff", 26); line([[0, 0], [w, h]], "#c8302c", 9); line([[w, 0], [0, h]], "#c8302c", 9);
    rect(w / 2 - 22, 0, 44, h, "#fff", 0, 0); rect(0, h / 2 - 22, w, 44, "#fff", 0, 0); rect(w / 2 - 13, 0, 26, h, "#c8302c", 0, 0); rect(0, h / 2 - 13, w, 26, "#c8302c", 0, 0); rect(0, 0, w, h, null, 2, 4);
  });
});
/** concrete beach wall with a gun slit */
const wall = (x, h = 420, w = 360, u = 1) => group({ x, sy: u }, () => { rect(-w / 2, -h, w, h, "#9a9aa0", 6, 5); for (let r = 0; r < 4; r++) line([[-w / 2, -h + (r + 1) * h / 5], [w / 2, -h + (r + 1) * h / 5]], "rgba(42,26,51,.25)", 3); rect(-80, -h + 60, 160, 36, "#2f2f3a", 8, 3); });
/** shingle ridge of pebbles */
const pebbles = (x, w = 700, h = 150) => { for (let i = 0; i < 26; i++) { const u = i / 25, px = x - w / 2 + u * w, py = -Math.sin(u * Math.PI) * h * (0.75 + 0.25 * rnd(i)); ell(px, py * 0.6, 46 + 20 * rnd(i + 3), 30 + 14 * rnd(i + 5), shade("#a8a29a", 0.85 + 0.25 * rnd(i + 7)), 3.5); } curve([[x - w / 2 - 20, 0], [x - w / 4, -h * 0.85], [x + w / 4, -h * 0.85], [x + w / 2 + 20, 0]], INK, 4, "#a8a29a"); for (let i = 0; i < 18; i++) { const u = (i + 0.5) / 18; ell(x - w / 2 + u * w, -h * 0.75 * Math.sin(u * Math.PI) + 10 * rnd(i), 30 + 10 * rnd(i + 2), 20, shade("#a8a29a", 0.8 + 0.3 * rnd(i + 9)), 3); } };
/** 1940s cine camera on a tripod; (x) = tripod foot centre */
const camera = (x, s = 1, r = 0) => group({ x, s, r }, () => { for (const k of [-1, 0, 1]) line([[0, -250], [k * 70, 0]], "#4a3a2a", 8); rect(-60, -340, 120, 90, "#2f2f3a", 10); for (const k of [-36, 30]) ell(k, -362, 32, 32, "#3a3a46", 4); rect(60, -318, 50, 44, "#4a4a56", 6); ell(112, -296, 14, 20, "#9fd3ff", 3); });
/** binoculars held at the eyes */
const binos = () => { for (const k of [-10, 14]) rect(k - 10, -14, 20, 30, "#2f2f3a", 6, 3); };

export default {
  hook: "RODA-BOMBA",
  music: { bpm: 122, key: 47 },
  scenes: [
    // 1 hook: the rocket wheel chasing the admirals on the beach
    { theme: SAND, cam: [[-60, 1.15], [-90, 1.18]], shake: ["perseguiu"], sfx: [["whoosh", 0], ["rumble", "perseguiu"], ["sting", "almirantes"]], draw(s) {
      const wx = lerp(170, 90, s.u), sp = -s.t * 4;
      trail(wx + 160, -120, s.t, 1, 1.1);
      for (const [i, ax] of [[0, -330], [1, -180]]) admiral({ x: ax - s.u * 60, flip: true, walk: 3.2, face: "scared", arms: ["up", "up"], seed: i + 2, jump: s.hop(s.at("almirantes") + i * 0.15, 50), hat: s.after("almirantes") && i === 1 ? null : ["cap", NAVY] });
      if (s.after("almirantes")) group({ x: -180 - s.u * 60, y: -560 - s.since("almirantes") * 160, r: s.t * 200 }, () => group({ y: 160 }, () => { poly([[-34, -170], [34, -170], [30, -195], [-30, -195]], NAVY); rect(-40, -172, 90, 10, "#111", 4, 2); }));
      panj({ x: wx, s: 1.0, R: 180, spin: sp, n: 10, r: s.after("perseguiu") ? Math.sin(s.t * 20) * 2 : 0 });
      burst(wx, -200, s.once("foguetes", 0.45), 0.6, "#ffb13a");
    } },
    // 2 the Royal Navy built it (workshop)
    { theme: "wood", place: "room", cam: [[20, 1.25], [60, 1.32]], sfx: [["thunk", "fez"], ["ting", "britânica"]], draw(s) {
      panj({ x: 170, R: 200, n: 0, spin: 0.2, label: s.after("roda") });
      engineer({ x: -170, face: s.after("Marinha") ? "smug" : "smile", arms: ["down", s.after("fez") ? 120 + 30 * Math.sin(s.t * 12) : "hold"], hold: () => { line([[0, 0], [0, -60]], "#8f8a99", 10); ell(0, -66, 16, 12, null, 6); } });
      if (s.after("fez")) burst(40, -260, s.once("fez", 0.35), 0.35, "#fff");
      group({ x: -370, s: s.pop("Marinha") }, () => ukflag(0, 0, 1));
      group({ x: 150, y: -560, s: s.pop("britânica"), r: -8 }, () => { rect(-170, -50, 340, 100, "rgba(255,255,255,.7)", 10, 0); rect(-170, -50, 340, 100, null, 10, 7); text("SECRETO", 0, 4, 60, "#c8302c", 310); });
    } },
    // 3 German concrete walls on the beaches
    { theme: SANDD, place: "shore", cam: [[-120, 1.2], [-80, 1.28]], shake: ["concreto"], sfx: [["rumble", "concreto"], ["thunk", "praias"]], draw(s) {
      const up = s.ramp(s.at("muros") - 0.1, 0.5);
      for (const [i, wx] of [[0, -320], [1, 40]]) wall(wx, 380, 300, i ? s.ramp(s.at("concreto") - 0.1, 0.4) : up);
      if (s.after("concreto")) group({ x: -320, y: -380 - 60 * s.ramp("concreto", 0.4) }, () => { ell(0, 40, 40, 44, "#f3c39a"); poly([[-52, 30], [52, 30], [40, -4], [-40, -4]], "#5d6a5a"); ell(0, 0, 44, 30, "#5d6a5a", 4); ell(-12, 44, 5, 6, INK, 0); ell(12, 44, 5, 6, INK, 0); });
      group({ x: 220, y: -40, s: s.pop("praias") }, () => { for (let i = 0; i < 3; i++) { line([[i * 70 - 70, -40], [i * 70 - 70 + 30, 60]], "#5a5560", 10); line([[i * 70 - 40, -40], [i * 70 - 70, 60]], "#5a5560", 10); } });
      sign(["MURO"], { x: -150, w: 190, post: 70 });
    } },
    // 4 the idea: two giant wheels, explosive in the middle (blueprint)
    { theme: ["#2b4f86", "#3a68a8", "#2f5a96", "#2a4f86", "#3a68a8", "#2b4f86", null], place: "room", cam: [[0, 1.2], [20, 1.28]], sfx: [["ting", "ideia"], ["brush", "rodas"], ["sting", "explosivo"]], draw(s) {
      engineer({ x: -330, face: s.after("ideia") ? "laugh" : "neutral", arms: ["down", "point"] });
      if (s.after("ideia")) bulb({ x: -330, y: -470, s: s.pop("ideia") });
      group({ x: 150, y: -60 }, () => { rect(-280, -560, 560, 520, "#e8f1ff", 8, 5);
        for (const [k, w] of [[-120, "duas"], [120, "rodas"]]) group({ x: k, y: -300, s: s.pop(w) }, () => { ell(0, 0, 105, 105, null, 6); for (let i = 0; i < 6; i++) line([[0, 0], [Math.cos(i * 1.047) * 100, Math.sin(i * 1.047) * 100]], "#2b4f86", 4); ell(0, 0, 105, 105, null, 6); });
        line([[-120, -300], [120, -300]], "#2b4f86", 6);
        group({ y: -300, s: s.pop("explosivo") }, () => { rect(-80, -60, 160, 120, "#ffd84a", 10, 5); text("BOMBA", 0, 2, 38, INK, 140); });
        text("3 METROS", 0, -110, 40, "#2b4f86", 300);
      });
    } },
    // 5 rockets on the rims would roll it to the wall
    { theme: "dusk", cam: [[-20, 1.15], [40, 1.15]], sfx: [["snap", "foguetes"], ["whoosh", "rolar"], ["thunk", "muro"]], draw(s) {
      const n = Math.min(10, Math.floor(s.ramp("foguetes", 0.8) * 10.99)), go = s.ramp("rolar", 1.4), wx = lerp(-200, 120, go);
      panj({ x: wx, R: 200, n, gone: 0, spin: -go * 6, lit: s.after("rolar"), label: true, flip: true });
      if (s.after("rolar")) trail(wx - 180, -100, s.t, -1, 0.8);
      wall(430, 380, 200, s.pop("muro"));
      if (s.after("muro")) burst(330, -200, s.once("muro", 0.45), 0.5);
    } },
    // 6 first test: the rockets came loose and flew away
    { theme: SAND, cam: [[40, 1.15], [20, 1.2]], shake: ["soltaram"], sfx: [["whoosh", "teste"], ["crash", "soltaram"], ["whoosh", "longe"]], draw(s) {
      const off = s.after("soltaram"), wx = lerp(260, 80, s.ramp(0, s.at("soltaram")));
      panj({ x: wx, R: 190, n: 10, gone: off ? 6 : 0, spin: off ? -2.2 + Math.sin(s.t * 4) * 0.2 : -s.t * 4, r: off ? -8 * s.ramp("soltaram", 0.5) : 0 });
      if (off) { const u = s.once("soltaram", 1.6); loose(wx, -380, u, -420, -260, 0.5); loose(wx + 60, -300, s.once("voaram", 1.5), 300, -420, 0.6); loose(wx - 40, -200, s.once("longe", 1.3), -250, -480, 0.5); loose(wx + 20, -250, s.once("longe", 1.2), 380, -150, 0.4); }
      group({ x: -280, s: s.pop("teste") }, () => sign(["TESTE 1"], { w: 230, post: 100 }));
    } },
    // 7 so they added more than seventy rockets
    { theme: "wood", place: "room", cam: [[30, 1.32], [20, 1.38]], sfx: [["snap", "colocaram"], ["ting", "setenta"]], draw(s) {
      const n = Math.round(lerp(6, 34, s.ramp("colocaram", 1.6)));
      panj({ x: 130, R: 195, n, spin: 0.1, lit: false });
      engineer({ x: -230, face: s.after("setenta") ? "shock" : "smile", arms: ["down", "hold"], hold: () => group({ r: -30 }, () => rocket(false, 0.8)), jump: s.hop("colocaram", 30) });
      group({ x: -120, y: -560, s: s.pop("setenta") * 1.1, r: -6 }, () => { ell(0, 0, 110, 90, "#ffd84a", 6); text("+70", 0, 6, 80, INK, 180); });
    } },
    // 8 final test: the admirals came to watch
    { theme: SAND, place: "shore", cam: [[-200, 1.25], [-160, 1.3]], sfx: [["creak", "almirantes"], ["ting", "ver"]], draw(s) {
      pebbles(-260, 640, 120);
      for (let i = 0; i < 3; i++) { const t0 = s.at("almirantes") - 0.5 + i * 0.25, x = lerp(-560 + i * 60, -420 + i * 170, s.ramp(t0, 0.9)); admiral({ x, walk: s.after(t0 + 0.9) ? false : 2.4, seed: i + 3, face: s.after("ver") ? "smile" : "neutral", arms: s.after("ver") ? ["hold", "hold"] : ["down", "down"], hold: s.after("ver") ? binos : null, beard: i === 1 ? null : "#e9e6df", moustache: i === 1 ? "#d8d4cc" : null }); }
      group({ x: 80, s: s.pop("final") }, () => sign(["TESTE", "FINAL"], { w: 230, post: 110 }));
    } },
    // 9 out of the sea, it turns toward the crowd
    { theme: SAND, place: "shore", cam: [[-40, 1.15], [-60, 1.15]], shake: ["virou"], sfx: [["splash", "mar"], ["crash", "virou"], ["sting", "plateia"]], draw(s) {
      const sea = s.ramp(0, s.at("virou")), turn = s.after("virou"), toward = s.ramp("plateia", 1.2);
      const wx = turn ? lerp(170, -40, toward) : lerp(250, 170, sea);
      crowd(3, { x: -360, w: 200, h: 290, coat: NAVY, trim: GOLD, hat: ["cap", NAVY], face: s.after("plateia") ? "scared" : "smile", arms: s.after("plateia") ? ["up", "up"] : ["down", "down"], hair: "#d8d4cc" });
      panj({ x: wx, R: 170, n: 10, gone: turn ? 3 : 0, spin: -s.t * 5, r: turn ? 12 * Math.sin(s.t * 9) : 0 });
      if (!turn) for (let i = 0; i < 3; i++) { const u = (s.t * 1.2 + i / 3) % 1; ell(wx + 60 + i * 40, -20 - u * 120, 14, 18, `rgba(200,230,255,${1 - u})`, 2); }
      if (turn) { trail(wx + 170, -100, s.t, 1, 0.8); burst(wx, -380, s.once("virou", 0.4), 0.5); }
    } },
    // 10 the photographer keeps filming until he has to run
    { theme: SANDD, cam: [[-150, 1.2], [-160, 1.22]], sfx: [["creak", "filmando"], ["whoosh", "correr"]], draw(s) {
      const run = s.after("correr"), wx = lerp(330, 80, s.ramp(0, s.at("correr") + 0.6));
      camera(-170, 1, run ? -6 * s.ramp("correr", 0.3) : 0);
      if (!run) photog({ x: -290, face: s.after("continuou") ? "smile" : "neutral", arms: ["hold", "hold"], look: 1 });
      else photog({ x: lerp(-290, -640, s.ramp("correr", 0.9)), flip: true, walk: 3.6, face: "scared", arms: ["up", "up"], hat: null });
      panj({ x: wx, R: 160, n: 10, gone: 4, spin: -s.t * 5 });
      trail(wx + 170, -100, s.t, 1, 0.8);
      if (s.after("filmando") && !run) group({ x: -60, y: -500, s: s.pop("filmando") }, () => { ell(0, 0, 30, 30, "#e5483f", 4); text("REC", 0, 60, 34, "#fff", 120); });
    } },
    // 11 punchline: admirals hiding from their own weapon
    { theme: SANDD, cam: [[-80, 1.25], [-70, 1.35]], shake: ["arma"], flash: "arma", sfx: [["thunk", "esconderam"], ["crash", "arma"]], draw(s) {
      const hid = s.ramp("esconderam", 0.35), boom = s.after("arma");
      if (!boom) panj({ x: lerp(200, 170, s.u), R: 150, n: 10, gone: 5, spin: -s.t * 5, r: -10 });
      else { smoke(200, -200, s.once("arma", 1.8), 1.4, "110,100,110"); for (let i = 0; i < 4; i++) loose(200, -200, s.once(s.at("arma") + i * 0.05, 1.3), (i - 1.5) * 260, -420, 0.5); }
      for (let i = 0; i < 3; i++) admiral({ x: -420 + i * 150, y: lerp(0, 150, hid), face: hid > 0.5 ? "scared" : "shock", arms: hid > 0.5 ? ["up", "up"] : ["out", "out"], seed: i + 3, beard: i === 1 ? null : "#e9e6df", moustache: i === 1 ? "#d8d4cc" : null });
      rect(-800, 0, 1300, 200, SANDD[4], 0, 0);
      pebbles(-270, 560, 140);
      burst(200, -250, s.once("arma", 0.5), 1.0, "#ffb13a");
    } },
  ],
};
