# German Conversation App (Sprechen Practice)

A single-file web app for learning **spoken German** with an AI teacher, Frau Weber.

## Features
- **Conversation** with the AI teacher, in three lesson types:
  - 📘 *Grammar class*: one grammar point at a time, with short exercises and corrections.
  - 💬 *Theme practice*: guided conversation on a topic, with new vocabulary.
  - 🎭 *Situation roleplay*: the teacher plays the other person in a real-life scene.
- Level selector (A1–B2), corrections shown as feedback, optional English translation and tips.
- **Reading text**: the teacher writes a short text on the lesson topic, with a read-along player (sentence and word highlighting, speed, voice).
- **Audio classes**: 10–15 minute listen-along lessons from A1 to C2 (12 built in, two per level), each with key words, a real-life scene in several voices, line-by-line help up to B1, a grammar spotlight, listen-and-repeat pauses and an optional quiz with one spoken answer. Plus 18 grammar classes (three per level, from articles and the Perfekt at A1–A2 to Konjunktiv I, nominal style and Funktionsverbgefüge at C1–C2), built around input-based grammar teaching: hear the form in a scene, a short rule with contrast pairs, "listen and decide" items whose meaning depends on the form, then producing it from a cue. Frau Weber can also write a new topic or grammar class at any level; those are saved in the browser.
- **Pronunciation drill**: repeat-after-me, say-it-in-German and answer-the-question exercises with word-by-word feedback.

## Running it
The AI teacher, Claude's voices and dictation come from the claude.ai Artifact runtime, so the full app runs when
`index.html` is published as an Artifact on claude.ai (no API keys, no paid services).

Publish `index.html`, `audio-classes.js` and `grammar-classes.js` together. The artifact needs the `tts`, `dictation` and `sample` capabilities.

Opened locally, the pronunciation drill, read-along and audio classes still work with the browser's own speech:

    python3 -m http.server 8000

Then open http://localhost:8000 in Chrome or Edge (built-in German speech recognition) and allow the microphone.

## Layout
- `index.html` — the current app (conversation + read-along + audio classes + pronunciation drill).
- `grammar-classes.js` — the grammar classes (same format plus `decide` and `produce` items).
- `audio-classes.js` — the topic class content and the function that turns a class into its spoken script. Add a class by adding one object to `AUDIO_CLASSES` (the fields are described at the top of the file).
- `prototype/` — the first speaking-practice prototype, kept for reference.
