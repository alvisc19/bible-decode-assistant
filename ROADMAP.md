# Roadmap

Goal: a full Bible study site with a reader, topics, search, translations, and later AI answers.
Pace: about 4 hours a week, flexible around school.

| Phase | What we build | Target | Needs |
|---|---|---|---|
| 0. Finish up | Upload the worry topic, cancel unused Wix plans | This week | Nothing |
| 1. Bible reader | Browse any book and chapter, Previous / Next buttons | Weeks 1–3 | Nothing (WEB) |
| 2. Topic library | 20 researched topics, clickable list | Weeks 3–8, ongoing | `decode` research |
| 3. ESV + search | Vercel backend for the secret key, ESV text, keyword search, "Related verses" (cross-references) | After ESV approval (~mid-Dec 2026) | ESV key, bible_databases files |
| 4. Translations | Translation dropdown: BSB as main free English, Chinese Union (和合本), others | Jan–Feb 2027 | bible_databases files (check each license) |
| 5. Polish | Phone design, installable app, maybe move off Wix | Spring 2027 | Nothing |
| 6. AI answers | Question → explanation + real verses | At 18 | AI API account |

## Data sources

| Source | What we use it for | Notes |
|---|---|---|
| [bible-api.com](https://bible-api.com) | Current WEB text | Free, no key, about 15 requests per 30 seconds |
| [ESV API](https://api.esv.org) | ESV text | Waiting on approval; key stays on Vercel |
| [scrollmapper/bible_databases](https://github.com/scrollmapper/bible_databases) | BSB, Chinese Union (ChiUn), other translations; OpenBible cross-references; keyword search | 140 translations as JSON/CSV. MIT covers their code only; check each translation's own license (in the `translations` table) before using it. No ESV/NIV. Split into one file per chapter so pages load fast. Spot-check verses. |

## Rules we keep

- Scripture text always comes from a Bible API, never written by AI.
- The AI never sees ESV text (promised to Crossway).
- API keys never go in this code or on GitHub.
