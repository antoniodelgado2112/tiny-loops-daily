// node tools/render.mjs videos/<slug> sheet        -> work/sheet.jpg (3 stills per scene: start, middle, end)
// node tools/render.mjs videos/<slug> still 120,300 -> work/still_0120.jpg ...
// node tools/render.mjs videos/<slug> review       -> work/review*.jpg (the whole film, one frame every 2 s, 18 per sheet)
// node tools/render.mjs videos/<slug> video        -> work/picture.mp4 (silent) + work/cues.json
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
import { spawn } from "node:child_process"; import { fileURLToPath } from "node:url"; import { chromium } from "playwright";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), [video, mode = "sheet", list = ""] = process.argv.slice(2), work = path.join(video, "work");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".woff2": "font/woff2" };
const server = http.createServer((q, r) => { if (q.url === "/favicon.ico") { r.writeHead(204); return r.end(); } const p = path.join(root, decodeURIComponent(new URL(q.url, "http://x").pathname)); if (!p.startsWith(path.resolve(root)) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": TYPES[path.extname(p)] ?? "application/octet-stream" }); fs.createReadStream(p).pipe(r); });
await new Promise((r) => server.listen(0, "127.0.0.1", r));
// a preinstalled Chromium (cloud sandboxes) is used when Playwright's own one is missing
const find = () => { if (fs.existsSync(chromium.executablePath())) return undefined; const b = process.env.PLAYWRIGHT_BROWSERS_PATH || "/opt/pw-browsers"; if (!fs.existsSync(b)) return undefined; for (const d of fs.readdirSync(b)) for (const c of ["chrome-linux/chrome", "chrome-linux64/chrome", "chrome-linux/headless_shell", "chrome-headless-shell-linux64/chrome-headless-shell"]) if (fs.existsSync(path.join(b, d, c))) return path.join(b, d, c); };
const browser = await chromium.launch({ executablePath: find() }), page = await browser.newPage(), errors = [];
const stop = async (c, m) => { if (m) console.error(m); await browser.close(); server.close(); process.exit(c); };
page.on("pageerror", (e) => errors.push(e.stack || String(e))); page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
await page.goto(`http://127.0.0.1:${server.address().port}/engine/index.html?v=${encodeURIComponent(path.relative(root, path.resolve(video)).replaceAll("\\", "/"))}`);
for (let i = 0; i < 300 && !errors.length && !(await page.evaluate(() => window.ready)); i++) await new Promise((r) => setTimeout(r, 100));
if (errors.length) await stop(1, "STORY ERROR\n" + errors.join("\n"));
const info = await page.evaluate(() => ({ total: TOTAL, starts: STARTS, cues: CUES, music: MUSIC }));
fs.writeFileSync(path.join(work, "cues.json"), JSON.stringify(info));
const shot = async (f, q = 0.93, w = 1080) => { try { return Buffer.from((await page.evaluate(([f, q, w]) => { renderFrame(f); let c = document.getElementById("c"); if (w < 1080) { const d = document.createElement("canvas"); d.width = w; d.height = w * 16 / 9; d.getContext("2d").drawImage(c, 0, 0, d.width, d.height); c = d; } return c.toDataURL("image/jpeg", q); }, [f, q, w])).split(",")[1], "base64"); } catch (e) { await stop(1, `STORY ERROR at frame ${f} (scene ${info.starts.filter((s) => s <= f).length})\n${e.message}`); } };
const ffmpeg = (args) => { const p = spawn("ffmpeg", ["-v", "error", "-y", ...args], { stdio: ["pipe", "inherit", "inherit"] }); p.done = new Promise((r) => p.on("close", r)); return p; };
const feed = async (p, b) => { if (!p.stdin.write(b)) await new Promise((r) => p.stdin.once("drain", r)); };
if (mode === "still") { for (const f of list.split(",")) fs.writeFileSync(path.join(work, `still_${f.padStart(4, "0")}.jpg`), await shot(+f)); console.log("stills written"); }
else if (mode === "sheet" || mode === "review") { // sheet: two scenes per row, 3 frames each. review: the whole film, one frame every 2 s
  const fr = mode === "review" ? Array.from({ length: Math.ceil(info.total / 60) }, (_, k) => Math.min(info.total - 1, k * 60 + 30)) : info.starts.flatMap((a, i) => { const b = info.starts[i + 1] ?? info.total; return [a + 4, (a + b) >> 1, b - 4]; });
  const per = 18; for (let k = 0; k * per < fr.length; k++) { const part = fr.slice(k * per, (k + 1) * per), out = path.join(work, `${mode}${k + 1}.jpg`), p = ffmpeg(["-f", "image2pipe", "-c:v", "mjpeg", "-i", "-", "-vf", `tile=6x${Math.ceil(part.length / 6)}:padding=6`, "-frames:v", "1", "-update", "1", "-q:v", "3", out]); for (const f of part) await feed(p, await shot(f, 0.9, 300)); p.stdin.end(); await p.done; console.log(mode === "review" ? `${out}: ${(part[0] / 30).toFixed(0)}-${(part.at(-1) / 30).toFixed(0)} s, one frame every 2 s` : `${out}: scenes ${k * 6 + 1}-${k * 6 + part.length / 3}, 3 frames each (start, middle, end), two scenes per row`); } }
else { const t0 = Date.now(), p = ffmpeg(["-f", "image2pipe", "-framerate", "30", "-c:v", "mjpeg", "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", path.join(work, "picture.mp4")]);
  for (let f = 0; f < info.total; f++) { await feed(p, await shot(f)); if (f % 300 === 299) console.log(`frame ${f + 1}/${info.total}  ${((Date.now() - t0) / (f + 1)).toFixed(0)} ms/frame`); } p.stdin.end(); const c = await p.done; if (c) await stop(1, "ffmpeg failed"); console.log(`picture done in ${((Date.now() - t0) / 1000).toFixed(0)} s`); }
if (errors.length) await stop(1, "STORY ERROR\n" + errors.join("\n"));
await stop(0);
