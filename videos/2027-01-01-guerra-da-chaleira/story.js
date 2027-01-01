import { person, ship, flag, table, paper, coin, bubble, burst, smoke, steam, confetti, fire, text, rect, ell, line, poly, arc, curve, group, lerp, wob, rnd, shade, INK } from "../../engine/lib.js";

const DUTCH = ["#c8302c", "#f6f1e6", "#2f5aa8"];
const EAGLE = (w, h) => { ell(w / 2, h / 2, 14, 18, INK, 0); poly([[w / 2 - 8, h / 2 - 6], [w / 2 - 44, h / 2 - 22], [w / 2 - 30, h / 2 + 10]], INK, 0); poly([[w / 2 + 8, h / 2 - 6], [w / 2 + 44, h / 2 - 22], [w / 2 + 30, h / 2 + 10]], INK, 0); };
const IMPERIAL = ["#f2c53d"];

/** 18th-century three-cornered hat, drawn over a person standing at (x, y) of height h */
const tricorn = (x, y, h, c = "#2a2530", flip) => group({ x, y, s: h / 200, flip }, () => { poly([[-54, -164], [54, -164], [40, -204], [0, -186], [-40, -204]], c); line([[-46, -168], [46, -168]], "#e8c45a", 4); });
const sailor = (o) => { const { x = 0, y = 0, h = 300, flip } = o; person({ coat: "#2f4a7a", trim: "#f6f1e6", pants: "#e9e3d3", hair: "#5b3a26", ...o }); if (!o.noHat) tricorn(x, y - (o.jump ?? 0) * h / 200, h, "#2a2530", flip); };
const joseph = (o) => person({ coat: "#eeeae0", trim: "#c8302c", pants: "#c8302c", hair: "#eeeae6", hat: ["crown", "#f2c53d"], moustache: null, ...o });
const cook = (o) => person({ coat: "#f6f1e6", trim: "#c8302c", pants: "#4a4458", hair: "#2d2430", moustache: "#2d2430", hat: ["chef", "#fff"], ...o });

/** iron soup kettle on a little fire. hole: 0..1 smashed, spill: soup thrown out */
const kettle = ({ x = 0, y = 0, s = 1, hole = 0, r = 0, soup = "#e0962f", noFire } = {}) => group({ x, y, s, r }, () => {
  for (const k of [-1, 1]) line([[k * 110, 0], [k * 30, -250]], "#4a3a2e", 10);
  if (!noFire) fire(0, -4, 0.7);
  ell(0, -130, 100, 86, "#38333f", 5); ell(-38, -150, 20, 30, "rgba(255,255,255,.16)", 0);
  rect(-106, -214, 212, 28, "#4d4756", 12, 5); ell(0, -212, 92, 13, soup, 3);
  arc(0, -214, 96, Math.PI * 1.05, Math.PI * 1.95, "#4d4756", 7);
  if (hole > 0) { ell(-20, -120, 38 * hole, 34 * hole, "#150f1a", 4); for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.3; line([[-20 + Math.cos(a) * 34 * hole, -120 + Math.sin(a) * 30 * hole], [-20 + Math.cos(a) * 70 * hole, -120 + Math.sin(a) * 62 * hole]], INK, 4); } }
});
const ball = (x, y, r = 34) => { ell(x, y, r + 8, r + 8, "#ffd84a", 0); ell(x, y, r, r, "#6f6a78", 5); ell(x - r * 0.35, y - r * 0.35, r * 0.3, r * 0.24, "#c9c4d0", 0); };
/** soup spraying out of (x, y): u = time since the hit (seconds) */
const spray = (x, y, u, s = 1, soup = "#e0962f") => { for (let i = 0; i < 16; i++) { const a = -0.3 - rnd(i) * 2.6, v = (260 + 380 * rnd(i + 5)) * s, t = Math.min(u, 0.9) + (u > 0.9 ? ((u - 0.9) % 0.9) : 0), px = x + Math.cos(a) * v * t, py = y + Math.sin(a) * v * t + 600 * t * t * s; ell(px, py, (14 + 12 * rnd(i + 2)) * s, (11 + 9 * rnd(i + 2)) * s, soup, 3); } };
/** the flat wooden deck the camera stands on (top at y = -100) */
const deck = (color = "#9a6a3c") => { rect(-1400, -100, 2800, 110, color, 0, 4); for (let i = -14; i < 15; i++) line([[i * 100, -100], [i * 100, 8]], shade(color, 0.8), 3); rect(-1400, -330, 2800, 20, shade(color, 0.85), 4, 4); for (let i = -14; i < 15; i++) rect(i * 100 - 7, -312, 14, 212, shade(color, 0.85), 3, 3); };
/** a ship with a flag on its middle mast and its name on a banner above */
const bigShip = ({ x = 0, s = 1, flip, color, stripes = IMPERIAL, emblem = EAGLE, name, white = 0 }) => {
  ship({ x, s, flip, color });
  group({ x, y: wob(0.3) * 7, s, r: wob(0.22) * 1.6 * (flip ? -1 : 1) }, () => {
    flag({ y: -370, pole: 120, w: 130, h: 82, stripes: white ? ["#ffffff"] : stripes, emblem: white ? null : emblem });
    if (name) { rect(-150, -600, 300, 86, "#fdf6e6", 14); text(name, 0, -556, 52, INK, 270); }
  });
};
const dolphin = (x, y, s = 1, r = 0) => group({ x, y, s, r }, () => { curve([[-130, 10], [-60, -40], [60, -36], [130, 0], [60, 30], [-60, 30]], INK, 4, "#8aa3b8"); poly([[-10, -34], [20, -80], [30, -34]], "#8aa3b8"); poly([[-128, 6], [-170, -26], [-160, 20], [-176, 44]], "#8aa3b8"); ell(150, 2, 26, 10, "#8aa3b8"); ell(80, -10, 7, 7, INK, 0); arc(110, 8, 14, 0.2, 1.6, INK, 3); });
const moneyBag = (x, y, s = 1) => group({ x, y, s }, () => { curve([[-30, -150], [-80, -80], [-90, -10], [0, 6], [90, -10], [80, -80], [30, -150]], INK, 4, "#c99a5b"); line([[-34, -150], [34, -150]], "#7a4f30", 10); text("GUILDERS", 0, -60, 30, "#5a3418", 150); });
const riverMap = (u, a, o = {}) => { paper({ w: 420, h: 480, lines: [], ...o }); text("THE SCHELDT", 0, -440, 36, "#2f5aa8", 300); if (u > 0) { const p = []; for (let i = 0; i <= 19 * u; i++) p.push([-40 + Math.sin(i * 0.7) * 50, -400 + i * 20]); curve(p, "#3f8fc6", 22); } if (a > 0) group({ x: 40, y: -300, s: a }, () => { ell(0, 0, 18, 18, "#c8302c", 4); text("ANTWERP", 40, -46, 36, INK, 200); }); };

export default {
  hook: "ONLY SHOT: SOUP",
  music: { bpm: 120, key: 47 },
  scenes: [
    // 1 hook: the cannonball already sits in the smashed soup kettle, soup flying
    { theme: "day", place: "sea", cam: [[20, 1.3], [40, 1.42]], shake: ["hit"], sfx: [["crash", 0.05], ["splash", "soup"]], draw(s) {
      deck();
      kettle({ x: 60, y: -100, s: 1.45, hole: 1, r: -6 });
      ball(30, -275, 40);
      spray(30, -400, s.t + 0.35, 1.1);
      if (s.after("soup")) spray(60, -420, s.since("soup"), 0.8, "#d27a22");
      cook({ x: -260, y: -100, h: 330, face: "shock", arms: ["up", s.after("war") ? "up" : "out"], jump: s.hop("hit", 40) });
      sailor({ x: 330, y: -100, h: 320, flip: true, face: s.after("war") ? "scared" : "shock", arms: s.after("fired") ? ["up", "up"] : ["down", "down"] });
      burst(30, -275, s.once("hit", 0.5), 0.6, "#ffb13a");
    } },
    // 2 that one shot won the battle
    { theme: "teal", place: "sea", cam: [[0, 1.15], [0, 1.22]], sfx: [["ting", "one"], ["laugh_hits", "won"]], draw(s) {
      bigShip({ x: -60, s: 0.9, color: "#3a4a6a", stripes: DUTCH, emblem: null });
      group({ x: 250, y: -560, s: s.pop("one"), r: 6 }, () => { rect(-130, -80, 260, 160, "#fdf6e6", 18); text("1 SHOT", 0, 4, 64, "#c8302c", 230); });
      if (s.after("won")) { group({ x: 250, y: -330, s: s.pop("won") }, () => { rect(-120, -56, 240, 112, "#f2c53d", 20); text("VICTORY", 0, 2, 52, "#5a3418", 210); }); confetti(s.since("won"), 50); }
    } },
    // 3 Joseph wants the river to Antwerp open
    { theme: "purple", place: "room", cam: [[-20, 1.3], [20, 1.38]], sfx: [["brush", "Emperor"], ["ting", "river"], ["whoosh", "reopened"]], draw(s) {
      group({ x: 150, y: -140, s: s.pop(0.2) }, () => riverMap(s.ramp("Emperor", 1.6), s.pop("river"), { w: 380 }));
      const p = s.after("reopened");
      joseph({ x: -250, h: 350, face: p ? "angry" : "smug", arms: ["hip", p ? "point" : "hip"], jump: s.hop("reopened", 30) });
      if (p) group({ x: -240, y: -620, s: s.pop("reopened") }, () => bubble("OPEN IT!", { y: 0, w: 320 }));
    } },
    // 4 the Dutch kept it closed for two hundred years
    { theme: "olive", place: "shore", cam: [[120, 1.22], [150, 1.3]], shake: ["closed"], sfx: [["thunk", "closed"], ["ting", "hundred"]], draw(s) {
      for (let i = 0; i < 6; i++) { const x = 130 + i * 80; rect(x - 36, -18, 72, 30, "#7a4f30", 12, 4); }
      line([[110, -10], [620, -10]], "#4a4452", 7);
      sailor({ x: -170, h: 330, face: "smug", arms: ["hip", "hip"] });
      group({ x: 360, y: -120, s: s.pop("closed"), r: -4 }, () => { rect(-8, -130, 16, 130, "#7a4f30", 2); rect(-150, -240, 300, 110, "#c8302c", 14); text("CLOSED", 0, -184, 64, "#fff", 270); });
      group({ x: -20, y: -600, s: s.pop("hundred"), r: -5 }, () => { rect(-140, -70, 280, 140, "#fdf6e6", 14); text("200 YEARS", 0, 4, 52, INK, 250); });
    } },
    // 5 Joseph sends three ships anyway
    { theme: "day", place: "sea", cam: [[-40, 1.12], [60, 1.18]], sfx: [["whoosh", "three"], ["creak", "anyway"]], draw(s) {
      for (let i = 0; i < 3; i++) { const p = i ? s.pop(s.at("three") + i * 0.25) : 1; if (p > 0) group({ x: lerp(-330, -240, s.u) + i * 300, s: p }, () => bigShip({ s: 0.5, color: "#7a4a2a" })); }
      if (s.after("anyway")) group({ x: 0, y: -620, s: s.pop("anyway") }, () => { rect(-170, -60, 340, 120, "#f2c53d", 18); text("ANYWAY", 0, 4, 62, INK, 300); });
    } },
    // 6 the Dutch send one warship, the Dolphin
    { theme: "teal", place: "sea", cam: [[60, 1.2], [20, 1.26]], sfx: [["whoosh", "warship"], ["splash", "Dolphin"]], draw(s) {
      bigShip({ x: lerp(420, 120, s.ramp(0, 1.2)), s: 0.78, flip: true, color: "#3a4a6a", stripes: DUTCH, emblem: null, name: "DOLPHIN" });
      if (s.after("Dolphin")) { const u = Math.min(1, s.since("Dolphin") / 0.9); dolphin(lerp(-420, -120, u), -Math.sin(u * Math.PI) * 300 + 20, 1, lerp(-35, 35, u)); if (u >= 1) burst(-120, -10, s.once(s.at("Dolphin") + 0.9, 0.4), 0.5, "#e1f3ff"); }
    } },
    // 7 a single cannonball
    { theme: "golden", place: "sea", cam: [[40, 1.35], [110, 1.4]], flash: "fired", shake: ["fired"], sfx: [["thunk", "fired"], ["whoosh", "cannonball"]], draw(s) {
      deck("#6a5a4a");
      const f = s.after("fired");
      // cannon on a wooden carriage, pointing right
      group({ x: 60, y: -100, s: 1.4 }, () => { rect(-110, -70, 190, 50, "#7a4f30", 8); ell(-70, -20, 26, 26, "#5f3d22"); ell(40, -20, 26, 26, "#5f3d22"); group({ x: -20, y: -90, r: -8 }, () => { rect(-90, -30, 260, 60, "#454350", 26); rect(150, -36, 30, 72, "#3a3844", 10); }); });
      sailor({ x: -180, y: -100, h: 320, face: f ? "laugh" : "smug", arms: ["down", "point"], hold: () => { line([[0, 0], [40, -30]], "#7a4f30", 8); if (!f) fire(44, -30, 0.25); } });
      if (f) { smoke(320, -260, s.once("fired", 1.6), 0.8); const u = s.ramp(s.at("fired") + 0.05, 1.3); ball(lerp(330, 470, u), -250 - u * 260, 30); burst(310, -250, s.once("fired", 0.4), 0.6, "#ffb13a"); }
      if (s.after("single")) group({ x: 100, y: -600, s: s.pop("single") }, () => { rect(-100, -70, 200, 140, "#fdf6e6", 18); text("x1", 0, 4, 80, "#c8302c", 180); });
    } },
    // 8 the ball smashes the soup kettle; nobody hurt
    { theme: "golden", place: "sea", cam: [[60, 1.45], [60, 1.55]], shake: ["smashed"], sfx: [["crash", "smashed"], ["splash", "kettle"], ["laugh_hits", "hurt"]], draw(s) {
      deck();
      const hit = s.at("smashed"), h = s.after("smashed");
      kettle({ x: 190, y: -100, s: 1.2, hole: h ? s.pop("smashed") : 0, r: h ? -14 * s.ramp("smashed", 0.3) : 0 });
      if (!h) { steam(190, -400, 1); const u = s.ramp(hit - 0.6, 0.6); if (u > 0) ball(lerp(-700, 160, u), -250, 34); }
      else { ball(160, -244, 34); spray(170, -360, s.since("smashed"), 1); }
      const ok = s.after("Nobody");
      cook({ x: -170, y: -100, h: 340, face: ok ? "laugh" : h ? "shock" : "smile", arms: ok ? ["down", "cheer"] : ["down", "hold"], hold: ok ? null : () => { line([[0, 0], [60, -40]], "#8a6236", 8); ell(66, -44, 18, 12, "#8a6236", 3); }, jump: s.hop("smashed", 50) });
      if (h) for (let i = 0; i < 5; i++) ell(-180 + (i - 2) * 24, -390 + rnd(i) * 40, 12, 9, "#e0962f", 2);
      if (s.after("hurt")) group({ x: -140, y: -650, s: s.pop("hurt") }, () => bubble("I'M OK!", { y: 0, w: 300 }));
    } },
    // 9 the emperor's ship surrenders
    { theme: "day", place: "sea", cam: [[0, 1.3], [0, 1.4]], sfx: [["creak", "surrendered"], ["sting", "spot"]], draw(s) {
      const w = s.after("surrendered");
      bigShip({ x: 0, s: 0.95, color: "#7a4a2a", name: "LOUIS", white: w });
      group({ x: 0, y: wob(0.3) * 7, s: 0.95 }, () => { for (const k of [-170, 160]) sailor({ x: k, y: -84, h: 150, face: w ? "scared" : "smile", arms: s.after("spot") ? ["up", "up"] : ["down", "down"], seed: k, flip: k > 0 }); });
      if (w) burst(5, -400, s.once("surrendered", 0.5), 0.5, "#fff");
    } },
    // 10 Joseph, furious, declares war
    { theme: "wood", place: "room", cam: [[-20, 1.3], [0, 1.4]], shake: ["declared"], sfx: [["thunk", "Furious"], ["crash", "declared"]], draw(s) {
      const d = s.after("declared");
      joseph({ x: -200, h: 350, face: "angry", arms: d ? ["up", "point"] : ["hip", "hip"], jump: s.hop("Furious", 50) + s.hop("Dutch", 30) });
      steam(-190, -460, 1.2, "#ffffff");
      if (d) group({ x: 160, y: -150, s: s.pop("declared"), r: 4 }, () => { paper({ w: 360, h: 380, lines: [] }); text("WAR!", 0, -250, 110, "#c8302c", 320); if (s.after("Dutch")) group({ x: -60, y: -110, s: s.pop("Dutch") * 0.6 }, () => flag({ pole: 0, w: 200, h: 120, stripes: DUTCH })); });
    } },
    // 11 the peace deal keeps the river closed
    { theme: "golden", cam: [[0, 1.2], [20, 1.28]], sfx: [["brush", "deal"], ["thunk", "closed"]], draw(s) {
      sailor({ x: -320, h: 320, face: "smug", arms: ["down", "hold"], noHat: false, coat: "#2a2a3a" });
      joseph({ x: 320, h: 330, flip: true, face: s.after("closed") ? "sad" : "neutral", arms: ["down", "hold"] });
      table({ w: 420, h: 150 });
      group({ y: -160, s: s.pop("peace") }, () => { paper({ w: 300, h: 200, lines: ["PEACE"], r: 0 }); });
      if (s.after("closed")) group({ x: 0, y: -560, s: lerp(1.8, 1, s.ramp("closed", 0.15)), r: -8 }, () => { rect(-200, -56, 400, 112, "rgba(255,255,255,.7)", 12, 0); rect(-200, -56, 400, 112, null, 12, 8); text("RIVER CLOSED", 0, 4, 52, "#c8302c", 370); });
    } },
    // 12 punchline: the winners pay the loser
    { theme: "purple", place: "room", cam: [[0, 1.3], [0, 1.4]], shake: ["millions"], sfx: [["ting", "paid"], ["laugh_hits", "millions"]], draw(s) {
      const m = s.after("millions");
      sailor({ x: -260, h: 330, coat: "#2a2a3a", face: m ? "sad" : "neutral", arms: ["down", "out"] });
      group({ x: -260, y: -85, s: 0.7 }, () => { line([[-26, -70], [0, -10]], "#2f5aa8", 10); line([[26, -70], [0, -10]], "#c8302c", 10); ell(0, 14, 30, 30, "#f2c53d", 4); });
      group({ x: -255, y: -470, r: -4 }, () => { rect(-120, -40, 240, 80, "#f2c53d", 14); text("WINNER", 0, 3, 46, "#5a3418", 220); });
      joseph({ x: 250, h: 340, flip: true, face: s.after("paid") ? "laugh" : "smug", arms: ["down", "cheer"] });
      moneyBag(lerp(-130, 90, s.ramp("paid", 0.5)), -90, 1);
      if (m) for (let i = 0; i < 18; i++) { const y = -760 + ((rnd(i) * 820 + s.since("millions") * (500 + 300 * rnd(i + 3))) % 880); coin({ x: (rnd(i + 7) - 0.5) * 760, y, s: 0.8, label: "" }); }
    } },
  ],
};
