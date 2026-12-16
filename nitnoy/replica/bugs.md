# Bugs: Nitnoy

### BUG-001: Feedback sheet icon fills the screen
- Severity: S3
- Flow / case: F01-H1
- Screen: S02
- Build: first build  Browser / device: Chromium 390px
Steps: 1. answer any question wrong  2. look at the feedback sheet
Expected: a 26px tick or cross next to the title
Actual: the SVG had no size and grew to the sheet width
Evidence: replica/clone-screens/S02-wrong.png (before fix)
Status: fixed (`.sheet h3 svg` sized)

### BUG-002: Match pairs shows Thai and romanisation on one line
- Severity: S4
- Flow / case: F01-H1
- Screen: S02 (match)
Steps: 1. reach the match-pairs step
Expected: Thai on one line, romanisation under it
Actual: inline spans ran together
Status: fixed (`.opt .t > span` block)

### BUG-003: "day streak, extended" clipped on the lesson-complete tiles
- Severity: S4
- Screen: S03
Expected: label wraps
Actual: nowrap + ellipsis clipped the word
Status: fixed (labels wrap inside the done tiles)

### BUG-004: Slashed zero in Mitr reads as Ø on the stat tiles
- Severity: S4
- Screen: S01, S04
Status: fixed (numbers use Sarabun bold)

## To check (not reproduced here)
- Speech recognition scoring thresholds (0.55 pass, 0.85 "clear") were set by reasoning, not by measurement, because headless Chromium has no microphone. Kevin should try five phrases in Chrome on the phone and say whether it is too strict or too lax.
- iOS Safari: Thai voice name and quality vary by device; the Me screen shows which voice was found.

## Version 2 audit (2026-12-16)

Found by reading v1 against Kevin's report that "many things do not work". All fixed in the rebuild.

| id | severity | what was wrong in v1 | fix in v2 |
| --- | --- | --- | --- |
| BUG-005 | S1 | Speaking step: after a failed recognition the "Continue anyway" button had no handler, the learner was stuck | every speaking state has a working way forward (retry, "I said it right", skip); covered by e2e |
| BUG-006 | S2 | Listening steps were dropped when the voice list was not loaded yet at lesson start (iPhone) | the choice is made when the step is shown, voices are polled for 7 s |
| BUG-007 | S2 | `cancel()` then `speak()` in the same tick loses the audio on Chrome Android | speak at once when idle, 90 ms pause after a cancel, utterance kept referenced |
| BUG-008 | S2 | No Thai voice: silence with no explanation | banner on Today, status and per-platform install steps in Settings |
| BUG-009 | S2 | Recognition returns digits ("32") or Latin ("Kevin"), scored as wrong | digits, Thai digits, names and brand words are normalised before comparing |
| BUG-010 | S2 | Recognition is refused in an installed iPhone web app, speaking fell back to nothing useful | record-and-compare with the device microphone |
| BUG-011 | S3 | ๆ was stripped before speaking, so ช้าๆ was read as ช้า | text is sent as written |
| BUG-012 | S3 | Women's question particle was ค่ะ instead of คะ; ค่ะ was romanised khà | คะ / khá in questions, ค่ะ / khâ elsewhere |
| BUG-013 | S3 | Day counters did not reset if the app stayed open past midnight | progress is keyed by date and re-read when the app comes back to the front |
| BUG-014 | S3 | Numbers were locked behind two units | all topics open, plus a number game |

## Still to check on a real phone

Headless Chromium has no Thai voice and no speech service, so sound quality and recognition accuracy were
tested with mocks only. Kevin should try on his phone: the Test the voice button, one speaking step, the number game.
The pass mark for recognition is 60 % similarity; it can be tuned in `sayWidget` in `src/session.js`.
