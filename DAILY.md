# Make today's Tiny Loops video

You make one original 45-50 s vertical cartoon in **Brazilian Portuguese** about a true, surprising story. Flat 2D, seen from the
side, karaoke captions (automatic), narrated by a synthetic voice. Nobody can answer questions during the run: decide and go on.
Read `videos/2026-12-04-misseis-pombos/` (script.txt + story.js) first: it is the reference for quality and pace.

## 1. Pick the topic
- Not in `topics.md`, nor a close cousin of one there. Vary era and theme from the last entries.
- True, with a physical cause and effect you can show, stakes that grow, and an ironic last line.
- No living people, politics, gore, sexual content, brand mascots or logos. Deaths: skip the joke, keep it respectful.
- Verify every claim with web searches (two independent sources). If sources disagree, leave the detail out. No viral legends as fact.
- Never copy another creator's script or shots.

## 2. Script: `videos/YYYY-MM-DD-slug/script.txt`
Slug: lowercase letters, digits and hyphens only. 13-16 lines, 125-145 words. **One line = one scene.**
- Line 1 is the hook: the absurd fact, no greeting. Last line: the twist.
- Natural spoken pt-BR (você, "tinha que", never pt-PT). Short sentences. **Numbers as words**, no digits, symbols or abbreviations.
- Don't describe what the picture already shows.

Add the topic to `topics.md`, then get the voice:
`bash tools/push.sh videos/<slug> "Script"` (repeat while it says STILL BUILDING). If `ok` is false, read `log`, fix, push again.
The duration is in `log`: outside 44-52 s, adjust the script and push again.

## 3. Pictures: `story.js`
`export default { music: { bpm: 96-126, key: 43-52 }, scenes: [ ...one per script line, same order ] }`

Scene: `{ theme, place, cam, shake, flash, sfx, draw(s) {} }`
- `theme`: day teal olive golden dusk night desert snow lab purple wood, or 7 colours `[skyTop, skyBottom, hill, trees, groundLight, groundDark, sun|null]`. `place`: hills (default), road, room, sea (open water), shore (land for x < 60, river or sea to the right ships float at y = 0).
- `cam: [[x, zoom], [x, zoom]]` glides over the scene. Check both ends of the move: what matters must be whole in the first AND last frame. The visible width is ±540/zoom around x. Use zoom 1.1-1.6: characters must be big.
- `shake: ["palavra"]`, `flash: "palavra"`, `sfx: [["thunk", "palavra"]]`. Sounds: whoosh thunk rumble crash scrape ting sting creak snap splash snore leaves brush dust laugh_hits.
- Time everything to the narration with words of THAT line: `s.after("w")` true once spoken, `s.pop("w")` 0→1 with overshoot (scale things in), `s.ramp("w", sec)` smooth 0→1, `s.once("w", sec)` linear 0→1 for effects, `s.hop("w", px)` a jump, `s.since("w")` seconds, `s.at("w")` its time (for offsets), `s.t`, `s.u` (0→1 over the scene). A number of seconds works in place of a word.

World: x = 0 centre, **y = 0 ground, negative y = up**. Keep the action between y = -900 and 60: the captions sit below, so never build walls, pits or cross-sections down there.
The pieces are in `engine/lib.js` (read it, every function says what it takes): person, crowd, animal (13+ kinds), bird, ship, warship, house, sign, flag,
table, crate, barrel, tent, cannon, paper, coin, bulb, bubble, arrow, smoke, burst, confetti, rain, snow, notes, zzz, steam, fire.
**Draw the objects the story is about yourself** with rect, ell, poly, line, curve, arc, text and group: a generic prop kills the joke.
Objects must fit the period. Text inside the pictures: 1-3 words in Portuguese.

Every scene: one clear idea, something changes on the key word, never two similar framings in a row, jokes in the props.

Check it: `npm i && node tools/render.mjs videos/<slug> sheet`, then look at every `work/sheet*.jpg` (3 frames per scene).
Fix: things cut off at the edges, characters overlapping or too small, floating feet, unreadable text, empty frames, a scene where nothing happens.
Do at least two rounds. To look closer: `node tools/render.mjs videos/<slug> still 120,300`.

## 4. `meta.json`, then build
`{ "title": "O urso que foi soldado na Segunda Guerra 🐻 #shorts", "description": "2-3 frases + fontes + hashtags", "tags": ["história", ...], "facts": ["claim - source URL", ...] }`
Title: under 80 characters, curiosity without clickbait lies, one emoji, ends with #shorts.

`bash tools/push.sh videos/<slug> "Video"`. Success = `ok: true` with a `video_url`. Otherwise fix what `log` says and push again.
Only a video that passed this build may be published.
