# ಸ್ಪರ್ಧಾ ಮಿತ್ರ (spardha) – project notes for Claude

Free Kannada learning site for Karnataka competitive exams, owned by a government-school teacher
(withyou00). Live at https://withyou00.github.io/spardha/ via GitHub Actions (`.github/workflows/build.yml`
runs `node build.js` → `_site/`). Talk to the owner in Kannada, simply. He is not a developer: never ask
him to upload files; commit and push yourself. Give one complete, tested change per delivery.
Usage limits are tight: keep sessions short, read only the files you need.

## Files (flat, no folders except .github)
- `exams.js` – SITE settings, SUBJECTS, EXAMS (dates, paper patterns).
- `posts.js` – `window.POSTS` articles: type `ca` (current affairs), `job`, `study` (notes). One JSON per line.
- `questions.js` – `window.QUESTIONS` MCQs (fields: id,type pyq|practice|demo,exam,year,paper,qno,subject,
  topic,q,o[4],a 1-4,status verified|draft,source,exp,ca,ref). One JSON per line.
- `notes.js` – ಟಿಪ್ಪಣಿ ರಚನೆ (ವಿಷಯ→ವಿಭಾಗ→ಅಧ್ಯಾಯ, 11/32/207, ಐಡಿ ಬದಲಿಸಬೇಡಿ); `notebodies.js` – ಅಧ್ಯಾಯದ ಟಿಪ್ಪಣಿ ವಿಷಯ
  (ಕೀ "subj/sec/ch", ಮೂಲ `src` ಕಡ್ಡಾಯ); questions ನ `chapter` ಕ್ಷೇತ್ರ ಅಧ್ಯಾಯಕ್ಕೆ ಜೋಡಿಸುತ್ತದೆ. build.js ವಿಷಯ ಇರುವ ಅಧ್ಯಾಯಕ್ಕೆ ಮಾತ್ರ ಪುಟ ಮಾಡುತ್ತದೆ.
- `index.html` – current home + test app; `admin.html` – manual review page; `build.js` – static pages,
  sitemap; `site.css`; `DAILY.md` – the daily scheduled update procedure.
- Never delete or rewrite the owner's existing posts/questions.

## Accuracy rules (the site's whole value)
- PYQ answers only from official FINAL answer keys; the owner verifies PYQs.
- Every fact/MCQ must be stated by a fetched source (PIB, govt sites, KTBS/NCERT textbooks). Second-pass
  check: answer each MCQ without the key; drop on mismatch. No guesses, no copied sentences.

## Current direction (2026-12-04, replaces the plan below where they differ)
- MCQ only, each with a short explanation. No subject notes, no daily articles; current affairs = monthly MCQ quiz.
- The daily scheduled task is turned off at the owner's request; do not re-enable it (DAILY.md is inactive).
- Design v6 (navy/cream/gold, end of site.css). Exams grouped via `group` / `GROUPS` in exams.js.
- Exams with `pattern:false` have no verified paper pattern: add one only from an official notification.
- Priority: GPSTR/HSTR (18 Jan 2027), then FDA/SDA.

## Agreed v4 plan (1 done: newspaper + v5 colour layer at end of site.css; 2 structure done, content pending)
1. Newspaper-style design (owner chose it): white, black ink, one Karnataka red; Noto Serif Kannada
   headlines; masthead + date; main column of dated news + right sidebar (today's quiz, categories,
   jobs, exam countdown). Remove the old pink "OMR" look. Keep navigation simple; exam-first:
   user picks their exam once (remembered) and sees that exam's syllabus, PYQs, mocks.
2. Notes: subject → section → chapter (~250 chapters), e.g. History: ancient / medieval / modern /
   world; Geography: physical / India / world; Science: physics / chemistry / biology / technology;
   Karnataka special: history, geography, art & culture, literature, administration & schemes;
   GK: awards, books, days, sports, art & culture, firsts; plus polity, economy, environment,
   mental ability, Kannada, English, computer, education psychology. Chapter page = notes +
   one-liners + PYQs from that chapter (questions tagged by chapter) + chapter quiz (`ref`).
   Each section gets a printable "full section notes" page (PDF via print).
3. Current affairs: area (Karnataka / national / international) × topic categories; 360° article
   template (news, background, static GK link, constitution/law angle, Karnataka link, past
   questions, exam points, MCQs, source). Category pages + daily/monthly/category quizzes.
4. Monthly e-magazine (colourful, A4 print-ready): cover with month colour, contents, Karnataka
   section, top 25–30 stories in 360°, tables (appointments, awards, indices, days, sports),
   200 one-liners, 100 MCQs + key. Auto-built on the 1st of each month for the previous month.
5. Scale: split questions into per-subject/section files and current affairs into per-month files,
   loaded on demand (one questions.js will not scale). GitHub Pages: 1 GB site, 100 GB/month soft
   bandwidth; move to Cloudflare Pages when traffic grows or before selling paid tests.
6. GPSTR/HSTR: new pattern reported as all-MCQ, general + subject papers = 200 marks; wait for the
   official notification PDF from the owner before fixing marks/negative marking in exams.js.
7. PYQ intake: owner sends official paper PDF + final key in chat → Claude types, tags
   subject/section/chapter, writes explanations → owner verifies → publish.
