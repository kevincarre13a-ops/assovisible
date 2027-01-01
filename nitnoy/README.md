# Nitnoy, a little Thai every day

A Thai trainer for an English-speaking beginner, built as a clean-room
replica of Duolingo's lesson loop and Speak's speaking loop. Version 2:
18 topics, 89 lessons of 6 items, 534 words and phrases with English and
French, 18 role-play conversations, a review system and 8 practice games.

Live: https://nitnoy-thai.netlify.app

## Layout

- `index.html` is the whole app, generated. Do not edit it by hand.
- `src/content.js` is the curriculum. `src/core.js` holds state, progress, voice, microphone.
  `src/session.js` holds lessons, reviews, conversations and games. `src/views.js` holds the screens.
  `src/style.css` and `src/index.template.html` are the look and the shell.
- `python3 build.py` rebuilds `index.html` from `src/`.
- `python3 tools/check_content.py` checks the curriculum: tile alignment, unique ids,
  one romanisation per Thai word, Thai spelling and tone marks (`pip install pythainlp python-crfsuite`).
- `node e2e/nitnoy.e2e.cjs` clicks through every flow in headless Chromium with a mocked
  Thai voice, speech recogniser and microphone (needs the `playwright` package).
- `sw.js`, `manifest.webmanifest`, icons: installable and usable offline. Bump `CACHE` in `sw.js` on each release.
- `replica/` holds the planning files written with the replica-skill pack.

## How it teaches

One lesson a day: six new items, each shown with audio, meaning and a word-by-word
breakdown, then quizzed (meaning, listening, sentence building, matching, speaking).
Wrong answers come back at the end; there is no fail state. Learned items enter a
review queue with growing gaps (1, 2, 4, 8, 16, 32 days). Every topic is open from day one.

## Voice and speaking

Audio is the device's own Thai voice (Web Speech API). The app ranks the installed Thai
voices, lets the learner pick one, and explains how to install one when none is found.
Speaking has three levels, chosen automatically: speech recognition where the browser
has it, record-and-compare where it does not, listen-and-repeat as the last resort.
Every speaking step can be skipped.

## Progress

Saved in `localStorage` (`nitnoy.v2`, migrated from `nitnoy.v1`). Settings has a backup
code to copy to another phone; old `NITNOY1.` codes still import.

## Recorded voice (v2.1)

Sound no longer depends on the phone. `tools/make_audio.py` builds `audio/<topic>.mp3` (clips glued end to end) and `src/audio-index.js` (text to byte range). Run it again after changing Thai text in `src/content.js`, then `python3 build.py`. Tests: `node e2e/audio.e2e.cjs` and `node e2e/cloud.e2e.cjs`.
