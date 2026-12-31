# Make today's Tiny Loops video

You make one original **30-35 s** vertical cartoon in **Brazilian Portuguese** about a true, surprising story. Flat 2D, seen from the
side, karaoke captions (automatic), narrated by a synthetic voice. Nobody can answer questions during the run: decide and go on.
**Language of today's video:** if its publishing date (Europe/Lisbon) is from **2027-01-01 to 2027-01-07**, it is in **English**: section 6 replaces the language rules below. On any other date it is in Brazilian Portuguese and you skip section 6.
Read `videos/2026-12-06-maratona-1904/` (script.txt + story.js) first: it is the reference for the hook and the ending (it is longer than today's target).

**Why the rules below (channel numbers, Dec 2026):** only ~50% of viewers keep watching past the first seconds, the average view is
~26 s, and almost nobody comes back. So: win the first 3 seconds, tell the story in 30-35 s with something new every 2-3 s,
and make every video an episode of a series people want to follow.

## 1. Pick the topic
- Not in `topics.md`, nor a close cousin of one there. Vary era and theme from the last entries.
- **Every video belongs to one series** (name it in `topics.md` and `meta.json`). Rotate so no series runs two days in a row.
  Its episode number = the lines of that series in `topics.md` before yours, plus one:
  - **Animais na guerra**: animals in real wars or military projects (the pigeons, Wojtek, the emus).
  - **Olimpíadas absurdas**: real absurd moments of the Olympics and big sports events.
  - **Guerras ridículas**: wars, standoffs and battles with a ridiculous cause or outcome.
  - **Erros que deram certo**: mistakes and accidents that ended up working (the Great Stink sewers, the microwave).
  - **Leis e ideias absurdas**: real laws, trials, plans and inventions that sound made up.
- True, with a physical cause and effect you can show, stakes that grow, and an ironic last line.
- Pick stories whose absurd outcome is **one picture** (a car winning a marathon, pigeons steering a missile): that picture is your first frame.
- Short enough to tell in 30-35 s: one twist and two or three escalations. A story that needs a long explanation is the wrong story.
- No living people, politics, gore, sexual content, brand mascots or logos. Deaths: skip the joke, keep it respectful.
- Verify every claim with web searches (two independent sources). If sources disagree, leave the detail out. No viral legends as fact.
- Never copy another creator's script or shots.

## 2. Script: `videos/YYYY-MM-DD-slug/script.txt`
Slug: lowercase letters, digits and hyphens only. **10-12 lines, 85-100 words. One line = one scene**, at most 11 words per line (about 3 s each).
- **Line 1 is the hook, at most 12 words, and states the absurd outcome itself**, the thing a viewer would repeat to a friend ("o primeiro a chegar veio de carro"). It must be finished within 3 seconds. Never open on a date, a place, a name, "você sabia" or the setup: they come in line 2 or later.
- **Line 2 opens a question the viewer needs answered** ("Mas o pior ainda estava por vir", "E ele não estava trapaceando sozinho"): give the reason to stay, not the background.
- **Stack the absurd beats**: every 2 lines something new and stranger happens ("e piora"). No line is pure background: context rides inside a beat. Cut every detail the twist does not need.
- **No outro**: no "inscreva-se", no "e você?", no moral. The video ends on the punchline, so it loops straight back to the hook.
- **The last line is a punchline of 8 words or fewer**, funny or shocking, never wistful or explanatory ("É veneno de rato.").
- Assume the viewer knows nothing: name who people are in a few words and give the one piece of context the twist needs.
- **Brazilian Portuguese only**: você, "tinha que", "a gente", gerund ("estava correndo"). Never pt-PT forms ("estava a correr", "carrega-as", "partilhar", "retira-se", "Irão"), and avoid words with a sexual meaning in Brazil ("gozar", "rapariga").
- **Numbers as words** (no digits, symbols or abbreviations): the voice reads them, and the captions turn them into digits by themselves ("mil novecentos e quatro" shows as "1904").
- Don't describe what the picture already shows.

Add the topic to `topics.md`, then get the voice:
`bash tools/push.sh videos/<slug> "Script"` (repeat while it says STILL BUILDING). If `ok` is false, read `log`, fix, push again.
The duration is in `log`: outside 29-36 s, adjust the script and push again (cut beats, never speed up the voice).

## 3. Pictures: `story.js`
`export default { hook: "VEIO DE CARRO", music: { bpm: 108-126, key: 43-52 }, scenes: [ ...one per script line, same order ] }`
- `hook`: 1-4 words in Portuguese, shown big at the top of the first scene from frame 0, for people scrolling with the sound off. The twist itself, not a teaser ("VEIO DE CARRO", "MÍSSIL DE POMBOS"). Digits are fine here.
- **Scene 1 must show the absurd outcome in its very first frame**: the subject is already big and on screen at frame 0, no establishing shot, no empty landscape, nothing that only fades or pops in later. Keep the top of scene 1 free for the hook: nothing above y = -650.
- **Something changes every 1.5-2 s** in every scene (a pop, a hop, a shake, a new prop, a camera push), on the key words of the line. A scene where the picture holds still for its whole line is a bug.
- The episode badge (series name and number) is drawn at the very top by the engine from scene 2 on: keep faces and text out of the top 220 px.

Scene: `{ theme, place, cam, shake, flash, sfx, draw(s) {} }`
- `theme`: day teal olive golden dusk night desert snow lab purple wood, or 7 colours `[skyTop, skyBottom, hill, trees, groundLight, groundDark, sun|null]`. `place`: hills (default), road, room, sea (open water), shore (land for x < 60, river or sea to the right ships float at y = 0).
- `cam: [[x, zoom], [x, zoom]]` glides over the scene. Check both ends of the move: what matters must be whole in the first AND last frame. The visible width is ±540/zoom around x. Use zoom 1.1-1.6: characters must be big.
- `shake: ["palavra"]`, `flash: "palavra"`, `sfx: [["thunk", "palavra"]]`. Sounds: whoosh thunk rumble crash scrape ting sting creak snap splash snore leaves brush dust laugh_hits.
- Time everything to the narration with words of THAT line: `s.after("w")` true once spoken, `s.pop("w")` 0→1 with overshoot (scale things in), `s.ramp("w", sec)` smooth 0→1, `s.once("w", sec)` linear 0→1 for effects, `s.hop("w", px)` a jump, `s.since("w")` seconds, `s.at("w")` its time (for offsets), `s.t`, `s.u` (0→1 over the scene). A number of seconds works in place of a word.

World: x = 0 centre, **y = 0 ground, negative y = up**. Keep the action between y = -900 and 60: the captions sit below, so never build walls, pits or cross-sections down there.
The pieces are in `engine/lib.js` (read it, every function says what it takes): person, crowd, animal (13+ kinds), bird, ship, warship, house, sign, flag,
table, crate, barrel, tent, cannon, paper, coin, bulb, bubble, arrow, smoke, burst, confetti, rain, snow, notes, zzz, steam, fire.
**Draw the objects the story is about yourself** with rect, ell, poly, line, curve, arc, text and group: a generic prop kills the joke.
Objects must fit the period and read as what they are at phone size: a glass needs water and a rim, not a grey rectangle that looks like a phone. Text inside the pictures: 1-3 words in Portuguese.

Every scene: one clear idea, something changes on the key word, never two similar framings in a row, jokes in the props.

Check it: `npm i && node tools/render.mjs videos/<slug> sheet`, then look at every `work/sheet*.jpg` (3 frames per scene).
Fix: things cut off at the edges, characters overlapping or too small, floating feet, unreadable text, empty frames, a scene where nothing happens.
Check the first frame of scene 1 on its own (`still 0`): it must read as the joke without sound. Do at least two rounds. To look closer: `node tools/render.mjs videos/<slug> still 120,300`.

## 4. `meta.json`, then build
`{ "series": "Animais na guerra", "episode": 4, "title": "O urso que virou soldado 🐻 #shorts", "description": "...", "comment": "...", "tags": ["história", ...], "facts": ["claim - source URL", ...] }`
- episode: the series episode number from step 1 (a whole number). The engine shows it and, on the last scene, "SIGA · EP. N+1 ... EM BREVE".
- description: first line `Série: <series> · episódio <N>`, then 2-3 sentences, the sources, and hashtags including the series as one hashtag (#AnimaisNaGuerra).
- comment: one short pt-BR question that invites a reply about the story, under 100 characters, no links ("Você teria coragem de beber essa água? 🤢").
  Every third episode or so, ask instead which story of the series they want next ("Qual guerra ridícula a gente conta no próximo episódio?").
Title: **at most 55 characters including the emoji and #shorts**, curiosity without clickbait lies, true as written, one emoji, ends with #shorts.

`bash tools/push.sh videos/<slug> "Video"`. Success = `ok: true` with a `video_url`. Otherwise fix what `log` says and push again.
Only a video that passed this build may be published.

## 5. Final review (always, after the build)
`node tools/render.mjs videos/<slug> review`, then look at every `work/review*.jpg` (the whole film, one frame every 2 s) as a viewer with the sound off.
Fix and rebuild if you see: an object that looks modern in an old story, a caption you cannot read, a frame where the subject is cut off or missing,
two neighbouring frames that look the same, a scene where the picture contradicts the narration, a first frame that does not show the twist. Then schedule.

## 6. English videos (only on the dates given at the top of this file)
Everything above still applies (topic, facts, hook, length, pictures, checks, series rotation). Only the language changes, and it changes **everywhere**: a viewer must never see or hear Portuguese.
- **Create `meta.json` first**, before the first push, with `"lang": "en"`: it picks the English voice, captions and badge. If a build says the voice was made in the wrong language, change a word in `script.txt` and push again.
- Script: natural spoken American English, short words, contractions ("didn't", "they'd"). Write it in English from the start, never translate a Portuguese draft word by word. 10-12 lines, 80-100 words, at most 12 words per line. The duration in `log` decides: 29-36 s.
- Numbers as words here too. Years as people say them ("nineteen thirty-six", "nineteen oh four"); other numbers with hyphens ("fifty-one", "two hundred and fifty"). The captions turn them into digits.
- `hook` and every text inside the pictures in English ("WON BY CAR"). In `story.js` the timing words are words of the English line.
- `meta.json`: `series` keeps its Portuguese name (the engine shows the English one) and the episode number keeps counting. `title`, `description`, `comment` and `tags` in English. The description opens with `Series: <English name> · episode <N>` and names its sources after `Sources:`.
  English names: Animals at war, Absurd Olympics, Ridiculous wars, Mistakes that worked, Absurd laws and ideas.
- `topics.md`: write the line in Portuguese as always, and end it with ` (EN)` after the series tag.
