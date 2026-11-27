# Sprechen Practice (prototype)

Single-file web app for practicing spoken German (A1–A2).

## Run locally
    cd german-speaking-prototype
    python3 -m http.server 8000
Open http://localhost:8000 in **Chrome or Edge** (they have built-in German speech recognition). Allow the microphone.

## How it works
- Three exercise types: *Repeat after me*, *Say it in German* (from English), *Answer the question*.
- Prompts are spoken with a German voice (browser speechSynthesis, or Claude's voice when opened as a claude.ai Artifact).
- Your answer is transcribed (Web Speech API `de-DE`, or Claude dictation in the Artifact) and aligned word by word with the accepted answers.
- Feedback: green = correct, yellow = heard as something similar (likely pronunciation slip, with a sound tip), red = missing, grey = extra. Recognizer confidence is shown when the browser provides it.
- Content lives in the `ITEMS` array at the top of the script; add phrases there.

## Limits
Pronunciation feedback is inferred from what the recognizer heard, not from audio analysis (no phoneme scoring yet).
