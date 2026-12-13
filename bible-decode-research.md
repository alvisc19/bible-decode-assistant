# Bible Decode research workflow

Turns a Bible topic into a clear, well-sourced report for The Bible Decode
website (Logos Community Church).

Start it with: `decode <topic>` (for example `decode the parable of the sower`).

## Fixed settings

- **Translation:** ESV. Quote Scripture from the ESV only.
- **Reader:** anyone, from someone opening a Bible for the first time to a
  long-time church member. Explain every term the first time it appears.
- **Format:** Markdown, using `projects/bible-decode-assistant/bible-decode-report.md`.
- **Default length:** about 1,000 words (standard depth) unless the user picks
  another depth.
- **Views:** present the main Christian readings fairly. Where Christians
  disagree, say so plainly and suggest checking with church leaders. Never
  claim what Logos Community Church teaches unless the user has said so.

## Steps

### 1. Clarify

Ask 3–5 short questions, always covering:

- **Scope:** one verse, a passage, a whole book, a person, or a theme?
- **Purpose:** website article, Bible study handout, youth lesson, or
  personal study?
- **Depth:** quick overview (~400 words), standard (~1,000 words), or deep
  study (~2,000 words)?

Add a topic-specific question if something is unclear. Then stop and wait.

### 2. Plan

Write a short plan and wait for approval:

- the 3–5 questions the report will answer
- the main passages to cover
- the kinds of sources to use
- the section outline and target length

### 3. Research

- Read the passage(s) in context: the chapter before and after.
- Background: who wrote it, to whom, when, and what was going on.
- Key words: the Hebrew or Greek behind 1–3 important words.
- Cross-references: related verses elsewhere in the Bible.
- Interpretation: how major Christian traditions read it.
- Keep working notes in `drafts/bible-decode-<topic>-notes.md`.
- Every factual claim needs a source. Prefer study Bibles, respected
  commentaries, Bible dictionaries, and reputable sites such as
  esv.org, biblegateway.com, blueletterbible.org, and bibleproject.com.

### 4. Organize

Fill in `projects/bible-decode-assistant/bible-decode-report.md`. Keep every section short.
Remove a section only if it truly doesn't apply, and say why in one line.

### 5. Review

Check the report against the success criteria in `CLAUDE.md`
(clear, actionable, accurate, concise, easy to understand, immediately useful),
plus:

- [ ] Every Scripture quote is ESV and the reference is correct.
- [ ] No unexplained church words (e.g. "atonement", "covenant").
- [ ] Different views are described fairly.
- [ ] Every source in the list is real and was actually used.
- [ ] Length matches the chosen depth.
- [ ] The ESV copyright notice is at the bottom.

Fix anything that fails, then check again.

### 6. Save

- Save to `outputs/bible-decode-<topic>.md`, using lowercase and hyphens
  (e.g. `outputs/bible-decode-parable-of-the-sower.md`).
- Delete the draft notes file only after asking.
- Reply with the file link and a 2–3 sentence summary.

## ESV quoting limits

The ESV allows quoting up to 500 verses without written permission, as long
as the quotes are not a complete book of the Bible and are under 25% of the
article. Keep long passages as references, not full quotes.
