# Profi (working name was Wortschatz; all 86 original stories plus 16 own work stories, w01 to w08 at B2 and w09 to w16 at C1)
Plain HTML/CSS/JS, no framework. `site/` is the whole app and can go on any static host as it is.
- `site/stories/*.json`: one file per story, `index.json` lists them.
- `site/art/<story>.json`: the drawings of a story, scene number to SVG (one file per story, because the artifact holds at most 512 files). Groups with class `hot` are tappable, with data-de and data-en.
- `tools/stories.js <original.html> [ids]`: splits the original file. ORDER holds corrected paragraph orders (s21).
- `tools/gloss.js`: run after stories.js. Gives every word its meaning in context from `tools/gloss/*.txt`; a `*` marks words new at the story's level (underlined once). It fails if any word has no meaning. It also names every verb form, from `gloss/verbs.txt` (principal parts) and `gloss/forms.txt` (compound tenses, passives); `node tools/gloss.js 1` prints each verb's form for checking.
- `tools/extra.js`: builds `stories/new.json` (words beyond the stories, from `tools/vocab/{B1,B2,C1,verbs}.txt`) and `stories/grammar.json` (from `tools/grammar/topics.txt`: 9 sentences per topic, the first 3 used in the story, the rest for later practice). All meanings, sentences and explanations are our own. It fails on a wrong format or missing verb forms.
- Verb table: `extra.js` also builds `stories/verbs.json`: each verb in one short sentence through Infinitiv, Präsens, Präteritum and Perfekt, from `gloss/verbs.txt`, `vocab/verbs.txt` and `gloss/examples.txt`. Every new verb needs a line in examples.txt or the build fails; `node tools/extra.js 1` prints all sentences.
- `site/fx.js`: sounds (computed, no audio files), vibration, confetti and small movements. `app.js` calls `feel(ok, element)` after every answer. Everything rests when the device asks for reduced motion; sound and vibration have switches on the Üben page. `tools/fx.js` tests it.
- `tools/art.js`: draws all scenes from shared figures (`fig`). Stories after the pilot live in `tools/art/*.js`, same helpers.
- `tools/grammar/b1.txt`, `b1p.txt`: topics shared by three stories each; sentences 1-3 belong to the first story, 4-6 to the second, 7-9 to the third.
- `tools/sw.js`: run last after any change; rebuilds the offline file list.
- `tools/test.js`, `tools/sync.js`: browser tests. `tools/play.js`: plays every exercise of every story and checks the layout at 320 and 390 px.
- `tools/fit.js`: checks at eight screen sizes that drawing and text of each scene fit on one screen. `tools/speed.js`: reading aloud.
- `tools/look.js`: type scale (five sizes, `--t1` to `--t5` in app.css), one-line descriptions, shrinking bar.
- Last APK: versionCode 27, 0.27. Raise both for the next one.
New version in the repository: `tools/dev/togit.sh` (after `ship.sh`) copies and commits it without key, password or APKs.
Android: `android/build.sh <code> <name> <out.apk>` wraps `site/` in a WebView app (de.wortschatz.geschichten) with the phone's own German voice. Raise the code each time. Keep `android/wortschatz.keystore` (neither the key nor its password is in the repository; see the top of build.sh): without the same key an update can't be installed over the old app and progress is lost.
Flow: read and save words, quiz on them after the story, `session('today')` = up to 12 due words + new words + one grammar topic. Five right answers (0, 1, 3, 7, 21 days) move a word to Gelernt; a mistake anywhere puts it back to the start. Settings, today's count and grammar topics sit in `S.text` (`_set`, `_day`, `gr.<id>`).
Word-list coverage by the 86 stories (rough automatic matching): Goethe B1 list about 59 %, B2 workbook about 1,700 words missing (some are scan errors).
Progress: localStorage key `wortschatz_app_v1`; on claude.ai also the page's db at data/users/<id>/progress.
Not carried over yet: phase 00 "Wiederbegegnung" (reuses words from stories outside the pilot), import of old progress.

## Reading aloud (0.18)
Speeds 1x, 1.25x and 1.5x (`SPEED`). The voice is chosen in the profile (`voiceRow()`): German voices on the device, best quality first, at most eight, kept per device and not synced. Android: `voices()`, `voice(name)`, `moreVoices()` in `Main.java`. Without a choice, the best installed voice is used. Test: `node tools/dev/voice.js`. Recorded voices are not wanted for now.

## Android build, from 0.17
The first test phone (its own "Viruses & risks" scan) marked 0.16 as a high-risk virus; 0.15 was not marked. The 0.16 file held exactly what the source builds. 0.17 drops what scanners distrust: no INTERNET permission (the pages come from the APK through `shouldInterceptRequest`, which WebView asks before it would block the network), no start with the phone, no reflection, built against Android 14 instead of 6 with aapt2. The reminder is set again each time the app is opened, so after a restart of the phone it waits for the next visit. Don't add these back: Anurag's phone accepted 0.17 without a warning.

## The Krimi "Nebenstelle 117" (0.17)
A workplace crime series beside the stories: ten episodes, B1 to C1, six scenes each.
- Text: `tools/krimi/k01.txt` to `k10.txt` (format at the top of `tools/krimi.js`). Line `K` is the clue: scene.sentence, question, right answer first, two wrong ones, explanation. Meanings: `tools/gloss/k.txt` and `k01.txt` to `k10.txt`. Drawings: `tools/art/y-1.js` to `y-3.js`.
- App: `krimi()` is the episode list, `kCard()` the card on the home page, `clue()`/`guess()` the question before the last scene, `EACH` how many finished stories open the next episode (3). Progress is `S.done.kNN.read` and `.clue`. Episodes are in `KRIMI`, never in `INDEX`, so they don't count as stories.
- Test: `node tools/dev/krimi.js [folder for screenshots]`.

## Added in 0.15 and 0.16
- `fitW()` in app.js shrinks big words so that none is split; `tools/dev/words.js [width]` measures it. `tools/grammar/a2.txt`: A1/A2 rules without stories.
- Meine Fehler: notes `er.g:<rule>` and `er.w:<word>` in the synced progress, `{m: times wrong, r: right since, x: 1 when gone}`. `missed()`/`fixed()` are called wherever a rule or word is answered.
- Level tests: `tools/tests/tests.txt` -> `site/stories/tests.json` (extra.js), two reading and two listening texts per level that take turns; the rest is drawn from grammar and new words. Best result in `S.best['t.B1']`.
- First-time pages: `INTRO` in app.js, German and English, shown once (note `_in`). Tests switch them off with `window.NOINTRO` (`dev/quiet.js`). `GUIDE` is the page "So funktioniert Profi", language in note `_about`. New feature: add it to both.
- Reminder: `messages()` works out the texts for eight days ahead, `Reminder.java` shows today's text at the chosen time. Android only.
- The top bar is black on every page, story colours are used only below it. Buttons carry titles only.
- `tools/dev/mistakes.js` tests all of this; `tools/dev/ship.sh <code> <version>` builds, checks and copies a version.

## Learning flow (0.8)
- Each story is two units (UNITS in app.js). "Verstehen": Lesen, Hören, Fragen, new words. "Anwenden": Grammatik, Sätze bauen, Diktat, Sprechen, Schreiben. "Heute" shows the next one. A step counts once worked through (`done[id]['x.'+k]`), right or wrong.
- Profil: statistics, name (`_name`), daily goal, all settings, reset. A reset writes a newer `e` into the progress; merge() lets the newer `e` win whole, so an old copy on another device can't restore it.
- Recordings (Sprechen) stay in memory only. "Text mit Auftrag kopieren" (aiPrompt) copies the learner's text with task, story, level, words, grammar and the wanted answer. No AI in the app.
- Never change: package id de.wortschatz.geschichten, signing key, storage key wortschatz_app_v1. Otherwise progress is lost on update.
- `tools/unit.js` walks through both units, profile and reset; `tools/icon.js` draws all icons.
- Files on the shared folder get content-credential tags added to SVG and PNG. Before building, regenerate them there with `node tools/art.js` and `node tools/icon.js`.
- B2 and C1 stories use `gloss/b2.txt` first, then the B1 lists. Topics are in `grammar/b2.txt`; a third story slot can still be free. Shared drawing helpers for them: `HB` at the top of `art/b2-1.js`.
- `tools/dev/`: `dump.js <ids>` prints source stories, `found.js <ids>` every word with its chosen meaning, `six.py <out.png> <ids>` drawings as one sheet, `run.sh "<new ids>"` all tests at once (about 90 s). `vocab/todo.tsv`: frequency words not yet in any story or word list when it was made.
- Steps for a batch: ids, COLOR, COVER, FIX in stories.js; `gloss/<id>.txt` and `gloss/b2.txt`; `gloss.js verbs` until no MISSING/UNUSED/CHAIN/FORM; verbs, forms (chains and `+` plural presents), examples; three topics per story in `grammar/`; words in `vocab/`; drawings; art.js, sw.js, run.sh.
- Own work stories: `tools/own/<id>.txt`, read by `tools/own.js`. `# id | title | level | theme | blurb`; `==` new paragraph; `sentence with one {{gap}} = English`; `X` distractors; `G` glossary; `Q question | 4 answers ; | number | why`; `W` writing task with model and key words; `B p s chunk / chunk | tag | title | text`; `C` cards; `T mail|call | title | subject or spoken message`, then lines with `{{right;wrong;wrong}}`.
- Exercise "Im Beruf" (key j, `job()` in app.js) shows only for stories with a `task`.
- Chains with the same word twice in a sentence: write `habe#1` and `habe#2` in forms.txt.
- Exercise "Vortrag" (key o, `talk()` in app.js) shows only for stories with a `talk` (C1 work stories). In the own story file, after `T`: `V topic | 4 points ; | phrases ; | model`, two lines `N question | model answer`, `L situation | what the colleague says | phrases ; | model`. A `W` line can carry a fourth part with set phrases. Check with `node tools/dev/talk.js <id>`.
- `MOVE` in stories.js moves sentences between paragraphs. `tools/dev/gl.js <ids>` prints each word with the meaning shown, `tools/dev/left.py` the frequency words not covered yet.
- Since 0.14: tabs are Geschichten (home), Üben, Wortkasten, Profil. `home()` shows the story of the day, three short ways and `list()` with the level filter (`_set.fl`). Grammar has its own page `grammatik()`. "Einzeln üben" opens one exercise with `solo`.
- Listening follows reading: `order()` mixes the scenes, items h0 to h2 ask for the picture, h3 to h5 for a word by ear. `player()`/`playAll()` play sentence by sentence with an estimated progress line; render() always stops the sound. Android reports the word position with onRangeStart (wortAt).
- Daily goal: `_goal.h` holds [day, points] pairs, so earlier days keep the goal they had. Default 20.

## Added in 0.19
- Explanations in German or English: `bi(de,en)` puts both on the page, the class `xl-en` on <html> shows one, `biBtn()` is the switch, the choice is `_set.xl` (also in the profile). English texts: `tools/grammar/en.txt` (rule: id | title | what | how | why) and `tools/grammar/x/*.txt` (`@ id`, then nine short explanations in the order of the sentences). extra.js fails if one is missing.
- `tools/grammar/more.txt`: five rules without a story, level given as `+B2`.
- `tools/options/*.txt` + `tools/options.js`: rewritten answers for the story questions, of similar length. The app also shuffles the answers.
- `tools/build/*.txt` + `tools/build.js`: pieces and notes for "Sätze bauen" (the notes in the original file were often wrong); `own-en.txt` holds the English notes of w01 to w16.
- `plan()` adds no words from beyond the stories while more than 20 reviews are due.
- Tests: `dev/english.js [dir]` (the switch), `dev/weeks.js <level> <days> <share right>` (follows a learner over weeks and checks streak, reviews, Krimi, reset).

## Added in 0.27

- **Home page**: the yellow block holds both jobs of the day, the story and under it "Wortschatz für heute" as a card in the same style (`dayWords`). It shows the number of words, then a tick. Everything below the block is free practice.
- The switch to English in the note on a second meaning is a text link at the end of the note, not a button of its own.

## Added in 0.26

- **Second meanings of verbs**: `tools/gloss/senses.txt` holds every verb meaning that differs from the verb's example in `examples.txt`: what it matches, its own sentence, and one line in German and English on how the two meanings are linked. `extra.js` builds `stories/senses.json` and reports lines that no word meets. The review card, the new-word card and the sheet of a tapped word show the forms in the taught meaning (`senseOf` in app.js, the same rules in `tools/sense.js`). After adding a word with a new meaning of a known verb, add a line here.
- **Home page**: "Weiter" in the story block opens the next exercise still open in that story, never a word review. The words of the day have their own button "Wortschatz für heute" below the block and at the end of a unit. The units no longer begin with due words.

## Added in 0.25

- Optional account (`site/sync.js`, page "Konto" in the profile): the same progress on the phone and the website. E-mail and password with Firebase Authentication, one document per person in Firestore, plain REST calls, no SDK. `KEY` and `PROJECT` at the top of sync.js switch it on; while they are empty there is no account, no row in the profile, and nothing is sent.
- `tools/firestore.rules` decides who may read what: everybody only their own document. Paste it into the Firebase console after every change.
- The Android app has the INTERNET permission again, but Main.java lets only three Google addresses through.
- Test: `tools/dev/account.js` against Google's local emulator (`firebase-tools`, project demo-profi, auth 9099, firestore 8085).

## The website's own design
- `site/web.js` and `site/web.css` draw the website in windows from 760 px (and 500 px height): top menu, wide start page, story page, series, and exercises with the task on the left and the answer on the right. Smaller windows and phones get the app's layout. `android/build.sh` leaves both files and `all.txt` out, so **the app never changes through them**.
- app.js knows the website only through `WEB` (undefined in the app): `WEB.view(name)` may draw a page itself, `WEB.top()` the top bar, `WEB.list()` the stories, `WEB.max()` the largest reading size, `WEB.text()` the texts. `WEB.init({...})` hands over what web.js may use. Every other page is written by app.js as always and then arranged by `arrange()`. A new exercise needs nothing: whatever stands before its answers (`ANS`) goes on the stage. A new page with a menu goes into `FREE`.
- Drawings: walls and floors reach from -900 to 1300, so `scene()` shows them uncropped across the window and `wall()` finds the colour. A drawing whose floor line is higher than 222 is cut on the left, so the line doesn't run through the title.
- `site/all.txt` holds all texts in one file, written by `tools/sw.js`. Run sw.js after every change to `site/stories/`, or the website shows the old texts.
- Keys: 1 to 9 choose an answer, Enter goes on, Ctrl+Enter checks a text, the space bar reads a scene aloud, arrows turn the page.
- Test: `node tools/dev/web.js` (about 15 s). Phone layout and app must stay the same as before in every change here.

## Added in 0.24

- Season 4 of the Büro-Serien, "Freundliche Übernahme" (`tools/krimi/k31.txt` to `k40.txt`, B2 to C1, drawings in `tools/art/z-5.js`): a German scales factory is bought by an American corporation. Synergies, organisation chart, dismissal by e-mail, confidentiality, retention bonuses, negotiations with the works council.
- 40 episodes now; 41 are needed to unlock one after every three of the 122 countable stories.

## Added in 0.23
- **Ten B2 stories** (q01 to q10, `tools/own/`, drawings in `tools/art/z-4.js`) on themes of the Goethe and telc B2 lists that no story covered: partnership, generations, clothes and appearance, medical care and insurance, food of the future, climate, tourism, school, online fraud, cinema. They are placed between the older B2 stories in `pick` (stories.js).
- **Ten grammar topics** with 90 sentences for them, at the end of `tools/grammar/b2.txt`; English in `en.txt` and `x/5.txt`.
- The stories and episodes now contain 3,111 of the 5,000 most frequent words (`tools/dev/freq/`). B2 themes still open: town and country, animals, exhibitions and theatre, media habits, language learning.

## Added in 0.22
- **Season 3 "Nur Kollegen?"** (k21 to k30): an office romance that goes wrong; gossip, spoken German, what is and isn't appropriate at work. Meanings in `tools/gloss/`, drawings in `tools/art/z-2.js`.
- **Season choice**: any season can be started. The first episode is free, then every three finished stories open one more, counted over all seasons (`kGot`, `kWait`, `kOpen` in app.js). This replaces the single chain of 0.21.
- **Level A2+**: ten easy stories (n01 to n10, `tools/own/`, drawings in `tools/art/z-3.js`) for revision. They are optional: the path starts at B1 and never proposes them. They count as finished stories. Their grammar step repeats the first sentences of a topic (`group` in app.js).
- `tools/dev/freq/`: measures how many of the 5,000 most frequent words the stories contain.

## Added in 0.21
- **Büro-Serien**: the Krimi page is now a page of seasons (`SERIES` in app.js; `s` in `stories/krimi.json`). Season 1 is "Nebenstelle 117" (k01 to k10), season 2 "Wer wird hier Chef?" (k11 to k20, office drama, B2 to C1). One chain: three finished stories open the next episode, season 2 follows season 1.
- A further season: `tools/krimi/k21.txt` onwards, meanings in `tools/gloss/`, drawings in `tools/art/`, one more entry in `SERIES`, and the season numbers at the end of `tools/stories.js`.
- Drawings of season 2: `tools/art/z-1.js`.

## Added in 0.20
- **A word marks its object, not the person.** `ONLY` in `tools/art.js` names 58 words and the part of the figure they mean (`front` what is held, `glasses`, `cap`, `torso`, `hand`, `rest` …). A new hot that names a thing held or worn by a figure needs an entry there. `tools/dev/hots.js` lists all hots.
- **Speech as text.** The retelling and the C1 talk have "Meine Aufnahme als Text": `Hearing.java` gives the recording (16 kHz) to the phone's own speech recognition, the offline one first. If the phone can't take a recording, the learner dictates live or types. Needs Android 13 for recordings. `saidPrompt()` builds the text for an AI tool. The sound itself is never stored. Test: `tools/dev/text.js`. Not tested on a real phone.
- **Translate for selected text**: `<queries>` in the manifest names `PROCESS_TEXT`; since Android 11 an app doesn't see those actions of other apps without it.
- **Icon**: the P wears a hat in black, red and gold (`tools/icon.js`).
- **Krimi**: three stories per episode (`EACH`). What was open under the old rule stays open (`_kr`).
- `play.js` also fails when a button sits behind text on the same line.
