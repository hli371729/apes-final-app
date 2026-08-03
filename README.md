# APES Final — installable practice test

AP Environmental Science Semester 1 final practice, built as a phone app: 36 multiple-choice
questions (two per course section), 2 free-response questions, and a "teach me this" handoff
that sends the question straight to Claude.

Questions are generated from the lesson notes in the UCSCOUT Obsidian vault
(`~/Desktop/UCSCOUT/AP ENVSCI/`). The same set exists as a document at
`Semester 1 Final Practice Test.md` in that vault.

## Installing on iPhone

The app must be served over **HTTPS** — service workers (and therefore offline use) are
disabled on plain HTTP, with localhost the only exception.

1. Open the hosted URL in **Safari** (not Chrome — only Safari can install to the Home Screen).
2. Tap the **Share** button.
3. Scroll down and tap **Add to Home Screen**.
4. Tap **Add**.

It then launches full-screen with no browser chrome, and works with no signal.

## Question sets

Three independent sets, switchable from the sheet behind the question counter:

| Set | Questions | Coverage |
|---|---|---|
| **Core 36** | 36 MCQ + 2 FRQ | 2 per course section |
| **Superset A** | 72 MCQ + 2 FRQ | 4 per course section — whole semester |
| **Superset B** | 72 MCQ + 2 FRQ | 4 per course section — whole semester |
| **Course Quizzes** | 66 MCQ | Real UC Scout items — Sections 10–18 + Unit 4 Test |

The three generated sets cover Sections 1–18 and Units 1–5, and no question is repeated
between them. Each set keeps its own answers, flags, FRQ drafts, and position, so switching
never loses progress, and **Reset** only clears the set you are currently in.

### About the Course Quizzes set

These are transcribed from the student's own graded UC Scout attempts, so they are the real
exam items rather than generated ones. Two consequences:

- **Options run to five (A–E)**, and the original option order is preserved rather than
  shuffled — one item refers to its choices by table row letter.
- **The answer key is inferred.** Canvas hides it, but every quiz transcribed here was scored
  100%, so the student's selected radio is the correct answer. Only perfect-score quizzes were
  used, for exactly that reason.

The set is deliberately partial. Sections 10, 12, 13, 16, 17 and 18 are captured. Sections 11,
14, 15 and the Unit 4 / Unit 5 tests are still to come — they are pulled straight from Canvas
(including the courses own alt text for every diagram), not from screenshots.

## Getting around

Swipe left or right anywhere on the card, or use the arrows in the bottom bar. Tap the
question counter at the top left to open a grid of all 36 questions — right, wrong, flagged,
and not-yet-done are colour-coded, and tapping any cell jumps straight there. The same sheet
has direct jumps to either FRQ or the results, plus **Reset everything** (two taps, so it
can't be triggered by accident).

Answered a question by mistake? **Clear this answer** at the bottom of the explanation
unlocks it again.

## How "teach me this" works

Tapping it flags the question and **copies a prepared prompt to the clipboard** — paste it into
Claude. The prompt contains the question, all four options, the section it came from, and a
pointer to the relevant note in the vault, plus an instruction not to simply reveal the answer.
On the results screen there are bulk versions for everything flagged and everything missed. If
the browser blocks the copy, the app falls back to a panel you can copy from by hand.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app — markup, styles, logic, and the question data |
| `manifest.webmanifest` | Name, icons, standalone display mode |
| `sw.js` | Service worker; precaches the shell for offline use |
| `icons/` | 192px and 512px PWA icons, 180px Apple touch icon |

Progress, flags, and FRQ drafts are stored in `localStorage` under `apes-final-v1`, so the app
reopens on the question you left off at.

## Updating the questions

`index.html` carries the question set inline, in the `<script type="application/json" id="data">`
block. After changing it, **bump `CACHE` in `sw.js`** (e.g. `apes-final-v2`) — otherwise installed
copies keep serving the old cached version and will not see the update.

## Local preview

```bash
python3 -m http.server 4322 --directory ~/apes-final-app
```

Then open `http://localhost:4322`. Service workers are permitted on localhost, so offline
behaviour can be tested there too.
