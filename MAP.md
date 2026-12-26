# ScienceEXP: map

Site: https://janchiv1996.github.io/dasgal/   Code: https://github.com/Janchiv1996/dasgal (public)

Read this file first, then open only the file named below. No build step: the files are the app.

## Fixing something

1. Errors store themselves in the database: `select id, kind, times, cardinality(people) as people, versions, place, message, files, note, steps, device, last_at from private.dg_errors where state = 'new' order by last_at desc;` (project in server/README.md). `files` names what to open, `place` opens the exact same page or problem.
   After the fix is online: `update private.dg_errors set state = 'fixed', answer = '...', fixed_in = '<version>' where id = ...;`
2. Nothing there? Find the symptom here.

| What is wrong or wanted | Open |
|---|---|
| A word in a menu, button, message | content/text.js |
| A problem: numbers, answer, solution steps | content/(topic)/problems.js |
| Why an answer is wrong: text, English name, its clip | content/(topic)/mistakes.js |
| A long problem (level 4, 3 to 6 steps, with hints) | content/hard/index.js says which file: content/hard/mole.js, content/hard/mole2.js, content/hard/react.js, content/hard/energy.js, content/hard/equil.js, content/hard/phys.js, content/hard/organic.js |
| Lesson steps and texts of a topic | content/(topic)/lesson.js |
| The lecture at the start of a lesson: its words, pictures, order of pages | content/(topic)/lecture.js |
| The explanation part of a lesson: a formula, what its letters mean, why, which example | content/(topic)/learn.js |
| What a letter means in every topic (n, M, E°) | content/symbols.js |
| The order inside a lesson: which idea, which step after it, which 3D clip belongs to an idea | content/movies/index.js (ORDER, CLIP_OF) |
| One idea in a lesson: film, text, then 1 or 2 problems, how many, what a mistake does | js/steps/part.js, js/steps/solve.js, looks: css/learn.css |
| Which question of a shared bank belongs to which idea | `only` in content/(topic)/learn.js |
| The page of an idea, the "Томьёо ба тайлбар" button and its window in practice, letters under a solution | js/ui/learn.js, css/learn.css |
| The short films: their words and pictures | content/movies/mole.js, content/movies/react.js, content/movies/solution.js. A page without a script gets a film from its own text (filmOf in js/ui/movie.js) |
| Real photos in the films: list with author and license | content/photos.js, files in assets/photos/ |
| Biology: order, clips and films of its lessons | content/movies/bio.js |
| The films: subtitles, speed, bar, how the example grows | js/ui/movie.js, css/movie.css |
| The films on a phone: moving close to a part, whole screen | js/ui/camera.js |
| The long film of a unit, its page and its step in the first lesson | LONG in content/movies/index.js, js/ui/long.js, js/screens/film.js, js/steps/long.js, words: content/voice/ |
| The lecture player: speed, buttons, how long a sentence stays | js/ui/lecture.js, js/steps/lecture.js, looks: css/lecture.css |
| Roadmap: units, topic order, grade, picture, home question, "coming soon" | content/road/chem.js, content/road/bio.js (joined in content/topics.js) |
| Mistakes many topics share | content/common.js |
| Which element a finished topic lights up | content/elements.js |
| When a scientist badge is won | js/brain/badges.js |
| Molar masses, formulas used in problems | content/substances.js |
| Written questions with fixed answers (biology) | the topic's problems.js; how they become problems: content/concept.js |
| Clip list | content/clips.js, files in assets/clips/ |
| The words beside a clip | content/clips/ (nine, ten, eleven, twelve, bio) |
| The first screen while the site loads (large name, hopping drop) | index.html, css/whoosh.css, how long it stays: hello() in js/main.js |
| The logo, the browser tab picture, the phone icon, the name | tools/logo.py makes assets/logo/, the name: app in content/text.js, title in index.html |
| Which scientist, sticker fact | content/stickers.js, pictures in assets/stickers/ |
| Points, pass mark 80, review days, 3 to clear a mistake, server address | js/core/config.js |
| Score, review or mistake counted wrongly | js/brain/progress.js |
| Which problem comes next, answers mixed up | js/brain/problem.js |
| Progress differs between two devices | js/brain/merge.js |
| Content checker | js/brain/check.js |
| The drop: faces | js/ui/drop.js |
| The drop: movement | css/drop.css |
| The drop: hover, clicks, splash | js/ui/drop-play.js |
| What the drop says | content/text.js (drop) |
| Drawings: beaker, molecules, atoms, mix, sets | js/ui/scenes.js |
| Drawings: nucleus, shells, small periodic table, ions, pair, boxes, vsepr, dipole, hbond, lattice, complex, decay | js/ui/scenes-atom.js |
| Drawings: kinds (element, compound, mixture), particles, heating, sieve, balance, piston, burette, scale, tube, flame, jump, reactor, split, cellpair, electro | js/ui/scenes-lab.js |
| Drawings: plot, bars, profile, levels, chain, benzene, beadchain, cups, tower | js/ui/scenes-graph.js |
| Particles in a drawing cut into each other | js/ui/scatter.js |
| Biology drawings: enzyme, cells, kidney filter, nephron | js/ui/scenes-bio.js |
| Dates in words | js/ui/when.js |
| Answer buttons, solution list, dots, padlock | js/ui/bits.js, css/bits.css |
| 3D molecules: turning, colours, size of atoms | js/ui/molecule.js, js/steps/molecule.js, looks: css/film.css |
| 3D molecules: a new one, real shapes | tools/molecules.py makes content/molecules.js |
| Clip player on the clips page | js/ui/clip.js |
| Making a new 3D clip | tools/clips.py (how to run), one function in tools/film/ (matter, mole, react, energy, solution, organic, life, first), its parts: tools/film/stage.py |
| Two things play at once | js/ui/turn.js |
| Typing a number: the box, plus and minus, powers | js/ui/type.js, css/film.css |
| A typed answer judged wrongly, how much rounding is allowed | js/brain/judge.js |
| How many problems are typed, how many have choices | TYPED in js/core/config.js |
| The explanation film: order, speed, path with the drop | js/ui/film.js, css/film.css |
| The explanation film: its pictures | content/film.js |
| Which sound is played when, how loud, the set for everyone (BEST) | content/sounds.js, files in assets/sounds/ (tools/sounds.py). Listen and compare: `#sounds` (js/screens/sounds.js) |
| How sounds are played, vibration | js/ui/sound.js |
| The recording page for the teacher's voice (`#voice`) | js/screens/voice.js, css/voice.css. Microphone, when a line ends, playing back: js/voice/rec.js. Kept on the device, one file: js/voice/keep.js. Words that fill in: js/voice/say.js |
| The same recorder beside the chat with Claude: recordings go to Claude, cleaned sound comes back | tools/recorder/app.js, tools/recorder/keep.js, tools/recorder/index.html, made with tools/recorder/build.py |
| Work on his recordings: clean them, find the time of every word | tools/voice/clean.py (what he sent, a report on every line), tools/voice/audacity.py (noise, tone, loudness, done by Audacity), tools/voice/align.py (word times), tools/voice/asr.py (what a recognizer hears) |
| The scripts he reads, which words light which part | content/voice/ (index, warm = long video 1, short = short sentences) |
| Pictures whose parts light up | js/ui/show.js (how, atom colours), js/ui/show-warm.js and js/ui/show-warm2.js (hand warmer), js/ui/show-sum.js (calculations), js/ui/show-react.js (equations, limiting reagent), js/ui/show-lab.js (glassware), js/ui/show-mole.js (mole, formulas, gases), js/ui/show-road.js (grams to moles to grams), js/ui/show-bio.js (biology), assets/show/ (cut from tools/film/) |
| The drop that flies across between pages and problems, its tricks, speed | js/ui/whoosh.js, css/whoosh.css |
| "Why", "skip", "give up" buttons | js/ui/question.js (why), js/screens/practice.js (skip, give up), js/screens/lesson.js (in a lesson), js/screens/check.js (in a unit check). Skip is always there; "give up" after STUCK mistakes in a row, js/core/config.js |
| The "give up" window with the crying drop | js/ui/giveup.js, css/windows.css, the drop's face: cry in js/ui/drop.js |
| The lecture in a window, the lecture button | js/ui/lecture-window.js, css/windows.css, button: css/lesson.css |
| Settings window | js/ui/settings.js, saved by js/core/prefs.js |
| Celebration, confetti, what happens at 80 and at 100 points | js/ui/party.js, css/windows.css, where it leads: after() in js/brain/badges.js |
| Menu | js/ui/menu.js, css/menu.css |
| Window "Алдаа мэдээлэх", broken screen message | js/ui/report.js, css/windows.css |
| Errors that send themselves: when, how often, waiting without internet | js/data/errors.js, ERRORS in js/core/config.js, the table: server/errors.sql |
| Lesson frame, row of steps, back button, message bar | js/screens/lesson.js, css/lesson.css |
| Sliders: number line, value, plus and minus, common scale | js/ui/slider.js, css/slider.css. Words in place of numbers: `names`, other units: `show` in the topic's lesson.js |
| One kind of lesson step | js/steps/predict.js, js/steps/explore.js, js/steps/link.js, js/steps/solve.js |
| Home page: order of the sections | js/screens/home.js, looks: css/home.css (one block per section) |
| Home: first section with the big drop and water | js/home/hero.js |
| Home: class goal, week, review cards | js/home/status.js |
| Home: chemistry and biology cards | js/home/subjects.js |
| Roadmap pages | js/screens/road.js, css/road.css |
| The question, answers, solution, "why wrong" | js/ui/question.js |
| Unit check: which problems, screen, how many right | js/brain/unitcheck.js, js/screens/check.js, CHECK in js/core/config.js |
| The periodic table of the album | js/ui/table.js, css/lists.css |
| "Continue" goes to the wrong place | resume() in js/brain/progress.js |
| Home: experiment of the day | js/home/today.js |
| Home: red "why wrong" section | js/home/why.js |
| Home: stickers row, footer | js/home/album.js, js/home/footer.js |
| Practice page | js/screens/practice.js, css/practice.css |
| Review page | js/screens/review.js |
| Mistakes, clips, stickers pages | js/screens/mistakes.js, js/screens/clips.js, js/screens/stickers.js, css/lists.css |
| Sign in page | js/screens/login.js, css/lists.css |
| What is open without signing in | GUEST in js/core/config.js (pages, topics; all: true opens everything), the rule: js/brain/gate.js, the sign-in page in place of a closed page: js/main.js, padlocks: js/ui/locked.js |
| Home: the blue band that invites a visitor to sign in | js/home/join.js, css/home.css |
| Colours, letters, main button, page width | css/base.css |
| Progress not saved, not sent | js/data/store.js, then js/data/local.js |
| Teacher page: frame, class and tab buttons, the teacher code form | js/screens/teacher.js, looks: css/teacher.css, words: content/text-teacher.js |
| Teacher page: one tab | js/teacher/look.js (overview), js/teacher/kids.js, js/teacher/topics.js (score table), js/teacher/mistakes.js, js/teacher/tasks.js (assignments), js/teacher/set.js (code, goal, closed units); tiles, day chart, tables: js/teacher/parts.js |
| Teacher page: a wrong number, who needs help | js/brain/classroom.js, then server/teacher.sql (dg_teacher_data) |
| An assignment counted as done or late wrongly, what is locked | js/brain/tasks.js |
| The "locked" page, the assignment cards on the home page | js/ui/locked.js, js/home/tasks.js |
| Teacher requests to the server | js/data/teacher.js, js/data/online.js |
| Accounts, server errors | js/data/online.js, then server/account.ts |
| Database tables, who may see what, class goal count, reset codes | server/schema.sql, for teachers: server/teacher.sql, how to switch on: server/README.md |
| Fractions, bold, red and blue words in texts | js/core/rich.js |
| Random numbers, number format | js/core/num.js |
| Error log, what goes with an error | js/core/log.js |
| Element builder | js/core/h.js |
| Debug page | js/screens/debug.js |
| A page address, wrong screen opens | js/main.js |

## After a change

`node tests/run.js` prints only what is wrong and the file. `python3 tests/browser.py` opens every screen on a computer and phone size. `python3 tests/teacher.py` tries the teacher page, assignments and locks. `python3 tests/server.py` tries the database rules.
The page `#debug` runs the content check, shows progress, last events and all drop faces. Ctrl+Shift+E opens the window "Алдаа мэдээлэх" anywhere.
Raise VERSION in js/core/config.js.

## Putting it online

Any change on the main branch goes online in about a minute (.github/workflows/site.yml), but only if tests/run.js passes.
Every version gets a folder of its own, r/<commit>/, so a browser never mixes old and new files; tools/site.js makes it and keeps the last versions for pages that are still open.
Two ways: `git push`, or on github.com upload one `update.zip` with only the changed files in their folders; the workflow unpacks it. To delete files, put their paths in a file named `DELETED` inside the zip.

## Adding

- Topic: a line in content/road/chem.js (or bio.js), a folder content/(id)/ with problems.js, mistakes.js, lesson.js, lecture.js, learn.js, a clip with the topic's name. Short ways to write problems: content/concept.js.
- Unit: a block in content/road/, a scientist in content/stickers.js.
- Lesson drawing: one function in js/ui/scenes.js. Step type: one file in js/steps/, add it in js/screens/lesson.js and js/brain/check.js.
- Drop feeling: one line in js/ui/drop.js. Screen: one file in js/screens/, one line in js/main.js.

## Rules the test enforces

Content knows nothing about pages. brain/ has no page code. Only js/data/online.js talks to the server. Screens never use other screens. No file over 15 KB. Every file is in this map.
Mongolian first, English in _( )_. No polite command forms.
