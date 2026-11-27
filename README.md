# German Conversation App (Sprechen Practice)

A single-file web app for learning **spoken German** with an AI teacher, Frau Weber.

## Features
- **Conversation** with the AI teacher, in three lesson types:
  - 📘 *Grammar class*: one grammar point at a time, with short exercises and corrections.
  - 💬 *Theme practice*: guided conversation on a topic, with new vocabulary.
  - 🎭 *Situation roleplay*: the teacher plays the other person in a real-life scene.
- Level selector (A1–B2), corrections shown as feedback, optional English translation and tips.
- **Reading text**: the teacher writes a short text on the lesson topic, with a read-along player (sentence and word highlighting, speed, voice).
- **Pronunciation drill**: repeat-after-me, say-it-in-German and answer-the-question exercises with word-by-word feedback.

## Running it
The AI teacher, Claude's voices and dictation come from the claude.ai Artifact runtime, so the full app runs when
`index.html` is published as an Artifact on claude.ai (no API keys, no paid services).

Opened locally, the pronunciation drill and read-along still work with the browser's own speech:

    python3 -m http.server 8000

Then open http://localhost:8000 in Chrome or Edge (built-in German speech recognition) and allow the microphone.

## Layout
- `index.html` — the current app (conversation + read-along + pronunciation drill).
- `prototype/` — the first speaking-practice prototype, kept for reference.
