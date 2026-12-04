# Daily current-affairs update (run by the scheduled task)

Goal: publish today's Kannada current affairs for Karnataka competitive-exam aspirants
(KAS, PSI, PC, FDA, SDA, VA, GPSTR, HSTR, RRB, SSC) directly to this repo. Keep the run small
and cheap: about 5 articles and 10 questions. Accuracy matters more than volume.

## Steps
1. `add_repo` withyou00/spardha (push), clone it (`git clone --depth 1`), work in the clone.
2. Find 5 news items from the last 24–36 hours (Asia/Kolkata) most likely to be asked in these exams.
   At least 1 Karnataka item. Prefer pib.gov.in, karnataka.gov.in, rbi.org.in, isro.gov.in, ministry
   sites; else a major reputable newspaper. WebFetch every source page and take facts ONLY from it.
   Skip any item already in posts.js (same event or same source URL).
3. Write one post per item in simple Kannada, in your own words (never copy sentences):
   - id `ca-<slug>`, type `ca`, slug `YYYY-MM-DD-3-to-6-english-words` (a–z, 0–9, -), unique
   - title (specific, < 90 chars), date = news date, summary (1–2 sentences)
   - body: short paragraph → `## ಹಿನ್ನೆಲೆ` (2–3 sentences of static GK) →
     `## ಪರೀಕ್ಷೆಗೆ ಮುಖ್ಯ ಅಂಶಗಳು` (3–6 `- ` bullets). Only `##`, `- `, `**bold**`, blank lines.
   - tags: first tag MUST be one of: ಕರ್ನಾಟಕ, ರಾಷ್ಟ್ರೀಯ, ಅಂತರರಾಷ್ಟ್ರೀಯ, ಆರ್ಥಿಕತೆ,
     ವಿಜ್ಞಾನ ಮತ್ತು ತಂತ್ರಜ್ಞಾನ, ಪರಿಸರ, ಕ್ರೀಡೆ, ಪ್ರಶಸ್ತಿ, ನೇಮಕಾತಿ, ಯೋಜನೆಗಳು,
     ವರದಿ ಮತ್ತು ಸೂಚ್ಯಂಕ, ಪ್ರಮುಖ ದಿನಗಳು, ರಕ್ಷಣೆ, ರಾಜಕೀಯ ವ್ಯವಸ್ಥೆ, ಕಲೆ ಮತ್ತು ಸಂಸ್ಕೃತಿ
   - exams: relevant codes; links: [{"label": source name, "url": exact fetched URL}]
   - subject "", lastDate "", facts [], demo false, updated = today, status "published"
4. Write 10 MCQs (2 per post) in Kannada:
   `{"id":"CA-<YYYYMMDD>-<n>","type":"practice","exam":"","year":"","paper":"","qno":"",
   "subject":"ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ","topic":<the post's first tag>,"q":…,"o":[4 distinct options],
   "a":1-4 (vary position),"status":"verified","source":<exact source URL>,"exp":<1 sentence>,
   "ca":<news date YYYY-MM-DD>,"ref":<post slug>}`
5. VERIFY before publishing (second pass): for every post fact and every MCQ, re-read the fetched
   source and confirm it states the fact / the keyed answer. Answer each MCQ yourself without
   looking at the key; if your answer ≠ key or the source is unclear, DROP that question (or fact).
   Never publish a guess.
6. Append to `posts.js` (`window.POSTS = [...]`) and `questions.js` (`window.QUESTIONS = [...]`):
   one JSON object per line, keep every existing entry unchanged. Then run `node build.js`;
   it must print ✓ with no "ಲೇಖನ ಬಿಡಲಾಗಿದೆ" warning for today's posts. Also parse both files with
   node to be sure they are valid.
7. Commit ("ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ YYYY-MM-DD") and push to main. GitHub Actions rebuilds the site.
8. SendUserMessage in Kannada, 3–5 lines: how many articles/questions were published, their
   titles, anything dropped and why. If push failed, say so plainly.

Never delete or rewrite existing posts/questions. If anything goes wrong, publish nothing and report.
