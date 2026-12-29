# German Conversation App (Sprechen Practice)

A single-file web app for learning **spoken German** with an AI teacher, Frau Weber.

## Features
- **Conversation** with the AI teacher, in three lesson types:
  - 📘 *Grammar class*: one grammar point at a time, with short exercises and corrections.
  - 💬 *Theme practice*: guided conversation on a topic, with new vocabulary.
  - 🎭 *Situation roleplay*: the teacher plays the other person in a real-life scene.
- Level selector (A1–B2), corrections and tips in simple German.
- **Simple German throughout**: lessons, explanations, corrections, tips and quizzes are in short, easy German sentences at every level; only a class's scene is at the level of the class. **Explain in English** (or `EN?` in the class player) gives the translation and a short explanation on request, for a reply, a line, selected words, a quiz question or a pronunciation exercise. "Always show English" in the settings is off by default.
- **Natural, slightly slower speech**: 1× is slow teacher speech (0.8 of the voice's own pace), one even pace, whole paragraphs handed to the voice together, and a clear rest after each sentence. The voice can be chosen once for the whole app. The speed can be changed in the settings. Classes can be played at 0.7×, 0.8×, 0.9×, 1×, 1.15× and 1.3×. Claude's voices go no slower than about 0.9×; below that, longer pauses between the sentences do the rest.
- **Reading text**: the teacher writes a short text on the lesson topic, with a read-along player (sentence and word highlighting, speed, voice).
- **Audio classes**: 10–20 minute listen-along lessons from A1 to C2 (12 built in, two per level), each starting with the grammar (explained in parts, with examples and everyday situations in which to use it), then a real-life scene in several voices, the scene once more, the key words and an optional quiz with one spoken answer. Plus a full grammar curriculum of 76 classes (A1 15, A2 15, B1 15, B2 13, C1 10, C2 8), covering the grammar inventory of the Goethe/telc exams (Profile deutsch) in teaching order, from the present tense and articles at A1 to Konjunktiv I phrases, participle clauses and formal prepositions at C2. The "Grammar classes" filter shows them as a numbered curriculum per level with progress. Grammar classes are fully passive (about 8–13 minutes each): the rule first, taught as a lesson in five to eight parts (what and why, how it is built, special cases, typical mistakes, with examples), then a scene that uses the form many times, "Im Gespräch" notes that explain sentences from the scene, and the key words at the end. The learner only takes part in the quiz at the end. Select any words in a class transcript and tap "Explain in English" to get a short English explanation (the class pauses). Frau Weber can also write a new topic or grammar class at any level; those are saved in the browser.
- **Pictures in every class**: where a picture makes an explanation clearer, it stands under the title of that part: sentence diagrams with the verb position, timelines, tables, word building, scales and picture cards (330 pictures in the 88 built-in classes). They are drawn in HTML from short text data, so they follow light and dark mode, can be read by a screen reader and have their own `EN?`. Classes that Frau Weber writes get them too.
- **Every class is an animated video**: Frau Weber teaches at her board while the picture for the rule builds up and lights up with her words, the people of the scene talk in their place (kitchen, café, station and 21 more), and more than 100 animated things appear when their word is spoken. Subtitles follow the voice word by word, with the forms of the class underlined. The voice gets one sentence at a time, so the subtitles are exact at the start of every sentence; the word inside it is estimated, and the estimate is corrected by what each sentence really took (kept in the browser). Full screen, pause and jumping work as in any video. "Text" shows the whole class to read instead. Classes that Frau Weber writes become videos too. The video is drawn live from the class text, so it costs nothing and needs no video files.
- **Pronunciation drill**: repeat-after-me, say-it-in-German and answer-the-question exercises with word-by-word feedback.

## Interface
Phone first, and it works the same on a computer:
- Three places in a bottom bar (Talk, Listen, Pronounce). It steps aside during a lesson or class.
- One large microphone button in thumb reach, always with a line in words: listening, thinking, speaking or your turn. Typing is always possible.
- One suggested next step at the top, and secondary choices in bottom sheets.
- Class player with a draggable position, back 10 seconds, speed and an English explanation of the current line. Keys: Space plays or pauses, left and right move 10 seconds.
- Quiz one question at a time, with a round for the ones you missed.
- Blue means an action, yellow means your turn or where you are. In class pictures, violet marks the form to look at, and der, die, das are blue, red, green, always with the word itself. Touch targets are at least 44 px, results never rely on colour alone, and light, dark and reduced motion are supported.

## Running it
The AI teacher, Claude's voices and dictation come from the claude.ai Artifact runtime, so the full app runs when
`index.html` is published as an Artifact on claude.ai (no API keys, no paid services).

Publish `index.html`, `audio-classes.js`, `visuals.js`, `scenes.js`, `video.js`, `grammar-classes.js` and `grammar-a1.js` … `grammar-c2.js` together. The artifact needs the `tts`, `dictation` and `sample` capabilities.

Opened locally, the pronunciation drill, read-along and audio classes still work with the browser's own speech:

    python3 -m http.server 8000

Then open http://localhost:8000 in Chrome or Edge (built-in German speech recognition) and allow the microphone.

## Layout
- `index.html` — the current app (conversation + read-along + audio classes + pronunciation drill).
- `grammar-classes.js` — the first 18 grammar classes and the grammar-class format (same as topic classes plus `n` for the curriculum order and `notes`; `points` hold the rule lesson).
- `grammar-a1.js` … `grammar-c2.js` — the rest of each level's grammar curriculum, one file per level.
- `audio-classes.js` — the topic class content and the function that turns a class into its spoken script. Add a class by adding one object to `AUDIO_CLASSES` (the fields are described at the top of the file).
- `visuals.js` — the pictures for the class explanations, by class and part, and the code that draws them. The six kinds and their short text format are described at the top of the file.
- `video.js` — the class video: what is seen for each line of a class, the subtitles and their timing.
- `scenes.js` — the drawings for it: people, places, things, and which words bring which thing. `VID_SETTING` names the place of a class's scene where its text alone would not find it.
- `prototype/` — the first speaking-practice prototype, kept for reference.
