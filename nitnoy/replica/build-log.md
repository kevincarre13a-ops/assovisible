# Build log: Nitnoy

| screen | status | notes |
| --- | --- | --- |
| S01 path | done | stats row, 8 unit bands, 24 lesson nodes + 8 talk nodes, levels 1-3 per lesson |
| S02 lesson | done | 7 step types: new word, pick meaning, pick Thai, tap what you hear, build sentence, match pairs, say it. Mistakes requeue once. |
| S03 complete | done | XP, first-try %, streak, mistakes note |
| S04 practice | done | weakest 8, quiz only, +5 XP |
| S05 phrasebook | done | search in English, Thai, romanisation with or without tone marks |
| S06 me | done | name, speaker gender, romanisation, autoplay, voice speed, mic status, reset with inline confirm |
| S07 talk | done | 8 scripted conversations, mic or listen-and-repeat per line |

Harder than expected: making "tap what you hear" safe on devices with no Thai voice (it swaps itself for a visual step at build time); keeping Thai and romanisation token counts equal in 166 items (checked by a script).
Not built: nothing from the must list. See parity.md.

## Version 2 (2026-12-16): full rebuild on Kevin's request

Kevin asked for numbers back up front, all the basic words, many more expressions, a voice that works,
voice modes re-checked, nothing boring, everything easy. The app was rebuilt from `src/` rather than patched.

| area | v1 | v2 |
| --- | --- | --- |
| content | 8 units, 24 lessons, 166 items, English only | 18 topics, 89 lessons, 534 items, English + French gloss, 22 daily tips |
| access | lessons locked in sequence, numbers behind 6 lessons | every topic open; suggested path brings numbers on day 5 |
| home | long path of nodes | Today: one lesson card, one Start button, week strip, review card |
| memory | "weakest 8" practice | spaced review boxes (1 to 32 days), due count on Today |
| lesson | quiz after seeing all words | teach two, check, teach two, check; requeue on mistake; word-by-word breakdown |
| speaking | recognition or nothing; dead button after a failed attempt | recognition, else record-and-compare, else listen-and-repeat; always a way forward |
| voice | first Thai voice found, silent failures | ranked voices, picker, test button, slow button, install guide, banner when no Thai voice |
| games | none | quick fire, number game (hear, read, say, keypad), flashcards, hands-free listening, speaking drill, difficult words |
| extras | none | combo counter, sound effects, confetti, 12 badges, saved phrases, French search |

Harder than expected: iPhone needs the first sound to start inside the tap while Android Chrome drops a
`speak()` that follows `cancel()`; the voice code now speaks at once when idle and only waits after a cancel.
Not built: studio-quality recorded audio (a paid text-to-speech run, offered to Kevin, not run).
