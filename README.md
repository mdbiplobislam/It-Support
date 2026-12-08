# ITSS L3 RPL Prep

Preparation app for the NSDA **IT Support Service Level 3** RPL assessment (CS-ICT-ITSS-L3), built from the official suggestion and job sheets in this repo.

| Part | What's inside |
|---|---|
| 1 · MCQ | 285 questions (all unique NSDA suggestion MCQs with answers and explanations, plus 72 extra). Timed exam, practice with instant feedback, topic practice, wrong-answer review |
| 2 · Short questions | 110 questions with model answers, search/filter, "I know it" tracking, written test with self-grading |
| 3 · Practical | Jobs 1.1, 1.2, 1.3, 2, 3, 4 as step-by-step checklists with timers, ready Excel formulas, commands, assessor criteria, common mistakes |
| 4 · Viva | 70 likely questions with spoken-style answers, flashcards, mock viva where the browser reads each question aloud |
| Mock | Full 4-part rehearsal with a score card |

Progress is saved in the browser (localStorage). Some answers include short Bengali hints.

## Run
It's a static site with no build step. Open `index.html`, or deploy the repo root to Vercel, Netlify or GitHub Pages.

Data lives in `js/data/` (`mcq.js`, `short.js`, `demo.js`, `viva.js`).
