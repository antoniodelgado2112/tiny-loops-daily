import { person, crowd, sign, house, table, paper, bubble, burst, smoke, confetti, arrow, steam, text, rect, ell, line, poly, arc, curve, group, lerp, rnd, shade, clamp, INK } from "../../engine/lib.js";

const COAT = "#f4f1ea";
const bow = (x, y, k, c = "#b8323a") => group({ x, y, s: k }, () => { poly([[0, 0], [-16, -9], [-16, 9]], c, 2.5); poly([[0, 0], [16, -9], [16, 9]], c, 2.5); ell(0, 0, 4, 4, c, 2); });
/** Fleming: white lab coat, grey hair, red bow tie */
const fleming = (o) => { const h = o.h ?? 320, k = h / 200, x = o.x ?? 0, y = o.y ?? 0;
  person({ h, coat: COAT, trim: COAT, pants: "#4a4658", hair: "#9a948e", seed: 3, ...o });
  if (!o.walk) bow(x + (o.flip ? -1 : 1) * 0, y - 100 * k - (o.jump ?? 0) * k, k); };
const scientist = (o) => person({ coat: COAT, trim: COAT, pants: "#3a3546", ...o });
/** British police helmet (dome with a badge) drawn over a head at (x, top of head y) */
const bobby = (x, y, k = 1) => group({ x, y, s: k }, () => { curve([[-40, 0], [-36, -46], [0, -74], [36, -46], [40, 0]], INK, 4, "#1f2a4a"); ell(0, -78, 8, 6, "#1f2a4a", 3); ell(0, -30, 10, 12, "#d8d3cc", 2.5); rect(-46, -4, 92, 9, "#1f2a4a", 4, 3); });
/** glass petri dish seen slightly from above. colonies 0..1, mold 0..1, dead 0..1 */
const dish = ({ x = 0, y = 0, s = 1, mold = 0, colonies = 1, dead = 0, faces = false } = {}) => group({ x, y, s }, () => {
  ell(0, 10, 160, 50, "#c9dde6", 4); ell(0, 0, 160, 50, "#e6f2f7", 4); ell(0, 2, 140, 40, "#f1dc8c", 3);
  for (let i = 0; i < 14; i++) { const a = i * 2.4, r = 40 + 80 * rnd(i + 2), cx = Math.cos(a) * r, cy = Math.sin(a) * r * 0.27 + 2;
    const near = Math.hypot(cx, cy * 3.6) < 120, gone = near ? dead : 0, sz = (8 + 6 * rnd(i)) * colonies * (1 - gone);
    if (sz > 1) { ell(cx, cy, sz, sz * 0.7, "#e8a92b", 2); if (faces && sz > 7) { line([[cx - 3, cy - 2], [cx - 1, cy]], INK, 1.5); line([[cx + 3, cy - 2], [cx + 1, cy]], INK, 1.5); } }
    else if (gone > 0.5 && colonies > 0) { line([[cx - 5, cy - 4], [cx + 5, cy + 4]], "#8a6236", 2); line([[cx + 5, cy - 4], [cx - 5, cy + 4]], "#8a6236", 2); } }
  if (mold > 0) { const m = mold; for (let i = 0; i < 9; i++) { const a = i * 0.7; ell(Math.cos(a) * 44 * m, Math.sin(a) * 12 * m - 4, 38 * m, 22 * m, i % 2 ? "#6f9e5a" : "#5d8a7a", 2.5); } for (let i = 0; i < 7; i++) ell(Math.cos(i) * 36 * m, Math.sin(i * 1.3) * 10 * m - 8, 5 * m, 5 * m, "#e9f2dd", 0); }
  arc(-80, -18, 50, 3.5, 4.3, "rgba(255,255,255,.9)", 5);
});
const fuzz = (x, y, r, s = 1) => group({ x, y, s }, () => { for (let i = 0; i < 7; i++) { const a = i * 0.9; ell(Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.25 - r * 0.1, r * 0.45, r * 0.32, i % 2 ? "#6f9e5a" : "#5d8a7a", 2.5); } for (let i = 0; i < 5; i++) ell(Math.cos(i * 1.7) * r * 0.4, -r * 0.2 + Math.sin(i) * r * 0.12, 4, 4, "#e9f2dd", 0); });
const bench = (x = 0, w = 760) => { rect(x - w / 2, -230, w, 30, "#8a5a34", 6); for (const k of [-1, 1]) rect(x + k * (w / 2 - 40) - 12, -200, 24, 200, "#6b4528", 3); rect(x - w / 2 + 40, -120, w - 80, 16, "#6b4528", 3, 3); };
/** glass bottle with liquid level 0..1 */
const bottle = ({ x = 0, y = 0, s = 1, level = 0.7, liquid = "#e8c45a", label = "", r = 0 } = {}) => group({ x, y, s, r }, () => {
  rect(-16, -200, 32, 50, "#e6f2f7", 4, 4); rect(-20, -214, 40, 18, "#7a4f30", 4, 3);
  rect(-56, -160, 112, 160, "#e6f2f7", 18, 4); if (level > 0) rect(-52, -4 - 152 * level, 104, 152 * level, liquid, 14, 0);
  rect(-56, -160, 112, 160, null, 18, 4); arc(-30, -120, 22, 3.4, 4.4, "rgba(255,255,255,.9)", 5);
  if (label) { rect(-48, -96, 96, 46, "#fdf6e6", 5, 3); text(label, 0, -73, 22, INK, 86); } });
const flask = ({ x = 0, y = 0, s = 1, liquid = "#e8c45a", label = "" } = {}) => group({ x, y, s }, () => {
  poly([[-22, -240], [22, -240], [22, -150], [90, 0], [-90, 0], [-22, -150]], "#e6f2f7"); poly([[-50, -80], [50, -80], [86, -4], [-86, -4]], liquid, 0);
  poly([[-22, -240], [22, -240], [22, -150], [90, 0], [-90, 0], [-22, -150]], null); if (label) { rect(-74, -66, 148, 44, "#fdf6e6", 5, 3); text(label, 0, -44, 26, INK, 136); } });
const melon = ({ x = 0, y = 0, s = 1, mold = 0, face = 0 } = {}) => group({ x, y, s }, () => {
  ell(0, -80, 110, 82, "#d9b66a"); for (let i = -2; i <= 2; i++) arc(i * 40, -80, 96, -2.3 + i * 0.12, -0.8 + i * 0.12, "#b8934a", 3);
  for (let i = 0; i < 18; i++) { const a = rnd(i) * 6.28, r = 70 * rnd(i + 4); line([[Math.cos(a) * r - 6, -80 + Math.sin(a) * r * 0.7], [Math.cos(a) * r + 6, -80 + Math.sin(a) * r * 0.7 + 4]], "#f2dfa8", 3); }
  if (mold > 0) { fuzz(-40, -128, 70 * mold); fuzz(50, -96, 52 * mold); }
  line([[0, -160], [10, -184]], "#5f7a3a", 7);
  if (face) { for (const k of [-1, 1]) { ell(k * 30, -70, 10, 10, "#fff", 2.4); ell(k * 30 + 2, -70, 4.5, 4.5, INK, 0); } arc(0, -50, 14, 0.3, Math.PI - 0.3, INK, 3.5); }
});
const crown = (x, y, s = 1) => group({ x, y, s }, () => { poly([[-60, 0], [-70, -70], [-34, -36], [0, -84], [34, -36], [70, -70], [60, 0]], "#f2c53d"); for (const k of [-34, 0, 34]) ell(k, -14, 9, 9, "#d8392f", 2.5); });
const bedpan = (x, y, s = 1, mold = 1) => group({ x, y, s }, () => { ell(0, -30, 120, 44, "#eef1f4"); ell(0, -40, 92, 30, "#c9d2da", 3); rect(110, -46, 110, 26, "#eef1f4", 12); if (mold) fuzz(0, -44, 70 * mold, 1); });
const tub = (x, y, s = 1, mold = 1) => group({ x, y, s }, () => { for (const k of [-1, 1]) { line([[k * 130, -30], [k * 150, 0]], INK, 12); } rect(-180, -170, 360, 150, "#eef1f4", 60); rect(-180, -170, 360, 30, "#d8dee4", 14); line([[150, -170], [150, -240], [110, -240]], "#b9b4ad", 12); if (mold) { fuzz(-70, -172, 80 * mold); fuzz(60, -170, 70 * mold); } });
const churn = (x, y, s = 1, mold = 1) => group({ x, y, s }, () => { poly([[-70, 0], [70, 0], [70, -200], [40, -250], [-40, -250], [-70, -200]], "#c4ccd4"); rect(-44, -290, 88, 44, "#c4ccd4", 8); line([[-70, -150], [70, -150]], "#8e98a3", 7); line([[-70, -40], [70, -40]], "#8e98a3", 7); text("LEITE", 0, -96, 32, INK, 120); if (mold) fuzz(0, -300, 70 * mold); });
const hospitalBed = (x, y, empty = false) => group({ x, y }, () => { rect(-230, -260, 20, 260, "#8a96a8", 4, 3); rect(210, -170, 20, 170, "#8a96a8", 4, 3); rect(-230, -150, 460, 50, "#fdfdfb", 12); if (!empty) return; rect(-200, -178, 120, 36, "#fff", 16, 3); });
const windowFrame = (x, y, night = false) => group({ x, y }, () => { rect(-110, -170, 220, 170, night ? "#2a3466" : "#9fd0ee", 6); line([[0, -170], [0, 0]], "#7a4f30", 10); line([[-110, -85], [110, -85]], "#7a4f30", 10); rect(-110, -170, 220, 170, null, 6, 10); if (night) { ell(-50, -125, 20, 20, "#f6ecc0", 0); ell(-42, -130, 18, 18, "#2a3466", 0); } });
const plane = (x, y, s = 1, t = 0) => group({ x, y, s }, () => { ell(0, 0, 150, 34, "#c9cfd8"); poly([[-40, -6], [40, -6], [10, 90], [-30, 90]], "#aab2bd"); poly([[-130, -10], [-150, -70], [-110, -70], [-90, -10]], "#aab2bd"); for (let i = -2; i <= 2; i++) ell(i * 34 + 20, -8, 9, 9, "#4a6d94", 2.5); ell(150, 0, 12, 12, "#8a96a8"); const k = Math.sin(t * 40); line([[156, -50 * k], [156, 50 * k]], INK, 6); });
const loupe = (x, y, s = 1, r = 0) => group({ x, y, s, r }, () => { line([[40, 40], [100, 100]], "#6b4528", 16); ell(0, 0, 56, 56, "rgba(220,240,255,.55)", 8); });
const fly = (x, y, t, i = 0) => { const fx = x + Math.cos(t * 5 + i * 2) * 60, fy = y + Math.sin(t * 7 + i) * 30; ell(fx, fy, 9, 7, INK, 0); const w = Math.abs(Math.sin(t * 40 + i)); ell(fx - 4, fy - 8, 7, 10 * w + 2, "rgba(255,255,255,.8)", 1.5); ell(fx + 4, fy - 8, 7, 10 * w + 2, "rgba(255,255,255,.8)", 1.5); };
const stink = (x, y, t) => { for (let i = 0; i < 3; i++) { const p = []; for (let k = 0; k < 7; k++) p.push([x + (i - 1) * 50 + Math.sin(k * 0.9 + t * 3 + i) * 14, y - k * 22 - ((t * 40) % 20)]); curve(p, "#8aa85a", 7); } };

export default {
  music: { bpm: 112, key: 47 },
  scenes: [
    // 1 hook: messy scientist leaves on holiday, comes back holding the first antibiotic
    { theme: "lab", place: "room", cam: [[-60, 1.45], [-40, 1.5]], flash: "antibiótico", sfx: [["whoosh", "férias"], ["sting", "antibiótico"]], draw(s) {
      bench(80, 440);
      for (let i = 0; i < 5; i++) dish({ x: -20 + (i % 3) * 90 + (i > 2 ? 45 : 0), y: -236 - (i > 2 ? 40 : 0), s: 0.45 });
      paper({ x: 240, y: -232, w: 110, h: 80, r: 18 }); paper({ x: 0, y: 0, w: 120, h: 30, r: -4 }); paper({ x: 200, y: 4, w: 110, h: 26, r: 7 });
      const back = s.after("voltou");
      if (!back) { const out = s.ramp("férias", 1.0); fleming({ x: lerp(-250, -620, out), walk: s.after("férias") ? 2.2 : false, flip: true, face: "smile", arms: ["hold", "down"], hold: () => rect(-40, 0, 80, 60, "#8a4a22", 8) });
        if (s.after("férias")) group({ x: -180, y: -540, s: s.pop("férias") }, () => bubble("FÉRIAS!", { y: 0, w: 280 })); }
      else { fleming({ x: lerp(-560, -250, s.ramp("voltou", 0.7)), h: 340, face: s.after("antibiótico") ? "laugh" : "smile", arms: ["down", s.after("primeiro") ? "up" : "hold"], hold: () => dish({ x: 0, y: -10, s: 0.6, mold: 1 }) });
        burst(-200, -540, s.once("antibiótico", 0.6), 0.7); }
    } },
    // 2 who and where: Fleming in London
    { theme: "dusk", place: "road", cam: [[0, 1.35], [20, 1.4]], sfx: [["ting", "fleming"], ["creak", "londres"]], draw(s) {
      group({ x: 300, s: s.after("londres") ? 1 : 0.0001 + s.pop("londres") }, () => {
        rect(-70, -720, 140, 720, "#c9a66b", 4); poly([[-86, -720], [86, -720], [0, -880]], "#5a4a6a"); ell(0, -600, 56, 56, "#fdf6e6"); line([[0, -600], [0, -640]], INK, 5); line([[0, -600], [28, -600]], INK, 5);
        for (let r = 0; r < 4; r++) rect(-40, -500 + r * 110, 80, 70, "#4a6d94", 6, 3); });
      house({ x: -300, w: 220, h: 320, wall: "#b5523a", roof: "#5a4a6a", beams: false });
      fleming({ x: -20, h: 360, face: s.after("fleming") ? "smile" : "neutral", arms: ["down", s.after("fleming") ? "wave" : "down"] });
      group({ x: 40, y: -580, s: s.pop("londres") }, () => bubble("LONDRES", { y: 0, w: 300, flip: true }));
    } },
    // 3 he left dishes of bacteria on the bench
    { theme: "lab", place: "room", cam: [[40, 1.4], [60, 1.45]], sfx: [["ting", "placas"], ["thunk", "bancada"]], draw(s) {
      bench(120, 480);
      for (let i = 0; i < 5; i++) { const p = s.pop(s.at("placas") + i * 0.12); dish({ x: -10 + i * 65, y: -238 - i * 26, s: 0.45 * p }); }
      fleming({ x: -230, h: 330, face: s.after("bancada") ? "smug" : "smile", arms: ["down", s.after("bancada") ? "hip" : "point"] });
      if (s.after("bactérias")) group({ x: 130, y: -560, s: s.pop("bactérias") }, () => { rect(-140, -40, 280, 80, "#fdf6e6", 10); text("BACTÉRIAS", 0, 2, 40, "#c8302c", 250); });
    } },
    // 4 back from holiday: one dish is covered in mould (close-up)
    { theme: "golden", place: "room", cam: [[60, 1.45], [60, 1.55]], shake: ["mofo"], sfx: [["creak", "volta"], ["sting", "mofo"]], draw(s) {
      table({ x: 150, w: 380, h: 150 });
      dish({ x: 150, y: -190, s: 1.05, mold: s.ramp(s.at("mofo") - 0.2, 0.6) });
      fleming({ x: -190, h: 330, face: s.after("mofo") ? "shock" : "neutral", look: 0.8, arms: ["down", s.after("mofo") ? "up" : "down"] });
      if (s.after("mofo")) group({ x: 150, y: -440, s: s.pop("mofo") }, () => text("MOFO!", 0, 0, 80, "#4f7a3a"));
    } },
    // 5 around the mould the bacteria died
    { theme: "teal", place: "room", cam: [[0, 1.3], [0, 1.4]], sfx: [["ting", "mofo"], ["snap", "morrido"]], draw(s) {
      const d = s.ramp("morrido", 0.8);
      group({ y: -330, s: 2.2 }, () => dish({ mold: 1, dead: d, faces: true }));
      if (s.after("morrido")) for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.3, u = clamp(s.since("morrido") / 1.2); ell(Math.cos(a) * 260 * (0.6 + u * 0.5), -340 + Math.sin(a) * 90 - u * 160, 12, 9, `rgba(232,169,43,${1 - u})`, 0); }
      loupe(250, -620, 1.2 + 0.1 * s.ramp("volta", 0.8), -20);
    } },
    // 6 named it penicillin, but could not purify it
    { theme: "lab", place: "room", cam: [[-20, 1.4], [-30, 1.45]], shake: ["purificar"], sfx: [["ting", "penicilina"], ["crash", "purificar"]], draw(s) {
      table({ x: 130, w: 340, h: 150 });
      const fail = s.after("purificar");
      group({ x: 130, y: -162, s: 1.1 }, () => flask({ liquid: fail ? "#8a8a5a" : "#e8c45a", label: s.after("penicilina") ? "PENICILINA" : "?" }));
      burst(130, -260, s.once("penicilina", 0.4), 0.45);
      if (fail) { smoke(130, -440, clamp(s.since("purificar") / 1.4), 0.6, "120,120,90"); }
      fleming({ x: -220, h: 330, face: fail ? "sad" : s.after("batizou") ? "smile" : "neutral", arms: fail ? [70, 70] : ["down", "point"] });
    } },
    // 7 years later, in Oxford, a team decides to make the medicine
    { theme: "day", place: "hills", cam: [[-50, 1.2], [-40, 1.22]], sfx: [["ting", "oxford"], ["thunk", "fabricar"]], draw(s) {
      group({ x: -310 }, () => { rect(-150, -420, 300, 420, "#d9c9a3", 4); for (const k of [-120, 0, 120]) { rect(k - 22, -520, 44, 110, "#d9c9a3", 3); poly([[k - 28, -520], [k + 28, -520], [k, -610]], "#8a7a5a"); } for (const k of [-90, 0, 90]) rect(k - 24, -330, 48, 100, "#4a6d94", 20, 3); rect(-40, -150, 80, 150, "#6b4528", 30); });
      sign(["OXFORD"], { x: -70, w: 190, post: 100 });
      const go = s.after("fabricar");
      const inn = s.ramp(0, 2.0);
      for (const [i, sx] of [[0, 60], [1, 165], [2, 270]]) scientist({ x: sx + (1 - inn) * 420, walk: inn < 1 ? 2.2 : false, flip: inn < 1, h: 300 + (i === 1 ? 20 : 0), seed: i + 4, hair: ["#5b3a26", "#2d2430", "#b9772f"][i], moustache: i === 0 ? "#5b3a26" : null, long: i === 2, face: go ? "laugh" : "smile", arms: go ? ["cheer", "cheer"] : ["down", "hip"], jump: s.hop(s.at("fabricar") + i * 0.1, 40) });
    } },
    // 8 mould grown in bedpans, bathtubs and milk churns
    { theme: "lab", place: "room", cam: [[0, 1.32], [0, 1.36]], sfx: [["thunk", "comadres"], ["thunk", "banheiras"], ["ting", "latões"]], draw(s) {
      table({ x: -250, w: 260, h: 150 });
      group({ x: -290, y: -158, s: s.pop("comadres") * 0.72 }, () => bedpan(0, 0, 1, s.ramp(s.at("comadres") + 0.2, 0.6)));
      group({ x: 45, s: s.pop("banheiras") * 0.72 }, () => tub(0, 0, 1, s.ramp(s.at("banheiras") + 0.2, 0.6)));
      group({ x: 300, s: s.pop("latões") * 0.9 }, () => churn(0, 0, 1, s.ramp(s.at("leite") + 0.1, 0.6)));
      if (!s.after("comadres")) group({ x: 0, y: -380, s: s.pop("cultivaram") }, () => fuzz(0, 0, 170));
    } },
    // 9 first patient, a policeman, gets better within days
    { theme: "teal", place: "room", cam: [[10, 1.42], [20, 1.48]], sfx: [["ting", "policial"], ["laugh_hits", "melhorou"]], draw(s) {
      windowFrame(230, -500);
      const ok = s.after("melhorou"), k = 300 / 200;
      hospitalBed(40, 0);
      person({ x: 0, y: -120, h: 300, sit: true, coat: "#e6eef5", trim: "#9fb3c8", hair: "#2d2430", moustache: "#2d2430", face: ok ? "laugh" : "sad", arms: ok ? ["cheer", "cheer"] : ["down", "down"], seed: 7 });
      group({ x: 0, y: -120, s: s.pop("policial") }, () => bobby(0, -236 * k / 1.5 * 1.0, k * 0.9));
      rect(-230, -170, 460, 60, "#cfe3f0", 12); // blanket
      scientist({ x: -270, h: 310, flip: true, face: "smile", arms: ["down", "hold"], hold: () => { rect(-6, -60, 12, 70, "#e6f2f7", 4, 3); rect(-4, -40, 8, 40, "#e8c45a", 2, 0); line([[0, 10], [0, 40]], INK, 3); }, seed: 4, hair: "#5b3a26" });
      if (ok) group({ x: 170, y: -600, s: s.pop("dias") }, () => bubble("MELHOROU!", { y: 0, w: 320 }));
    } },
    // 10 so little medicine they recovered it from his urine
    { theme: "olive", place: "room", cam: [[0, 1.35], [0, 1.4]], sfx: [["ting", "pouco"], ["sting", "urina"]], draw(s) {
      table({ x: -30, w: 520, h: 130 });
      bottle({ x: -190, y: -142, s: 1.45, level: 0.06, label: "PENICILINA" });
      if (s.after("pouco")) group({ x: -170, y: -520, s: s.pop("pouco") }, () => text("QUASE NADA", 0, 0, 46, "#c8302c", 360));
      if (s.after("urina")) { bottle({ x: 110, y: -142, s: 1.45 * s.pop("urina"), level: 0.75, liquid: "#e8d24a", label: "URINA" }); const u = s.ramp(s.at("urina") + 0.3, 0.8); arrow(60, -400, -120, -400, "#4fa3e3", u); }
      scientist({ x: 310, h: 300, flip: true, face: s.after("urina") ? "scared" : "neutral", hair: "#b9772f", seed: 6, arms: ["down", "down"] });
    } },
    // 11 it was not enough; the policeman died (quiet, respectful)
    { theme: "night", place: "room", cam: [[20, 1.4], [20, 1.5]], draw(s) {
      windowFrame(200, -500, true);
      hospitalBed(-40, 0, true);
      bobby(-170, -160, 0.85);
      table({ x: 290, w: 150, h: 130 });
      bottle({ x: 290, y: -142, s: 0.8, level: 0, label: "PENICILINA" });
    } },
    // 12 the search moves to the United States, after a stronger mould
    { theme: "day", place: "sea", cam: [[0, 1.15], [0, 1.2]], sfx: [["whoosh", "busca"], ["ting", "forte"]], draw(s) {
      const u = s.u;
      plane(lerp(-520, 520, u), -640 + Math.sin(s.t * 2) * 10, 0.9, s.t);
      group({ x: 0, y: -300, s: s.pop("estados") }, () => { rect(-220, -60, 440, 120, "#fdf6e6", 14); text("ESTADOS UNIDOS", 0, 4, 46, "#3f66ad", 400); });
      if (s.after("mofo")) group({ x: 0, y: -100, s: s.pop("mofo") }, () => { fuzz(0, 0, 110); loupe(-10, -10, 1.2); });
      if (s.after("forte")) group({ x: 230, y: -140, s: s.pop("forte") }, () => text("+ FORTE", 0, 0, 52, "#d8392f"));
    } },
    // 13 the champion turns up in Peoria: a mouldy melon
    { theme: "golden", place: "road", cam: [[0, 1.35], [20, 1.42]], shake: ["mofado"], sfx: [["ting", "peoria"], ["thunk", "melão"], ["sting", "mofado"]], draw(s) {
      group({ x: -100 }, () => { rect(-200, -460, 400, 40, "#c8302c", 6); for (let i = 0; i < 5; i++) rect(-200 + i * 80, -420, 80, 40, i % 2 ? "#fdf6e6" : "#c8302c", 4, 3); for (const k of [-1, 1]) rect(k * 190 - 8, -420, 16, 420, "#7a4f30", 2); rect(-210, -180, 420, 40, "#a8713f", 5); });
      for (let i = 0; i < 3; i++) ell(-250 + i * 70, -214, 32, 28, ["#e5483f", "#f2a63a", "#66b558"][i]);
      sign(["PEORIA"], { x: 270, w: 210, post: 150 });
      group({ x: 20, y: -196, s: s.pop("campeão") * 0.85 }, () => melon({ mold: s.ramp("mofado", 0.5), face: s.after("melão") ? 1 : 0 }));
      if (s.after("campeão")) crown(20, -360 - 50 * s.ramp("mofado", 0.4), 0.7 * s.pop("campeão"));
    } },
    // 14 six times more penicillin
    { theme: "purple", place: "room", cam: [[0, 1.3], [0, 1.35]], sfx: [["ting", "seis"], ["ting", "vezes"], ["sting", "penicilina"]], draw(s) {
      bottle({ x: -260, s: 0.9, level: 0.8 });
      text("FLEMING", -260, -260, 40, "#fff", 220);
      line([[-130, -420], [-130, 0]], "rgba(255,255,255,.5)", 6);
      melon({ x: 150, s: 0.65, mold: 1, face: 1 });
      for (let i = 0; i < 6; i++) { const p = s.pop(s.at("seis") + i * 0.1); bottle({ x: 40 + (i % 3) * 110, y: -150 - (i > 2 ? 150 : 0), s: 0.62 * p, level: 0.8 }); }
      if (s.after("penicilina")) group({ x: 150, y: -560, s: s.pop("penicilina") }, () => text("x6", 0, 0, 90, "#ffd84a"));
    } },
    // 15 punchline: millions of lives saved by a rotten melon
    { theme: "day", place: "hills", cam: [[0, 1.15], [0, 1.25]], shake: ["podre"], sfx: [["laugh_hits", "herói"], ["thunk", "podre"]], draw(s) {
      for (const cx of [-260, 260]) crowd(3, { x: cx, w: 240, h: 230, seed: cx, face: s.after("herói") ? "laugh" : "smile", arms: s.after("herói") ? ["cheer", "cheer"] : ["down", "down"] });
      rect(-90, -300, 180, 200, "#d8d3cc", 6); rect(-110, -320, 220, 30, "#b9b4ad", 6);
      melon({ x: 0, y: -320, s: 1.1, mold: 1, face: 1 });
      crown(0, -520, 0.8);
      if (s.after("herói")) confetti(s.since("herói"), 50);
      if (s.after("podre")) { stink(0, -540, s.t); fly(-60, -560, s.t); fly(60, -520, s.t, 3); }
    } },
  ],
};
