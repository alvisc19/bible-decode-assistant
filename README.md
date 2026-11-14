# Bible Decode Assistant

An AI Bible study assistant for The Bible Decode (www.thebibledecoder.com).

## Status

- [x] Chat page that looks up Bible passages
- [ ] Switch from World English Bible (practice) to ESV (waiting on approval)
- [ ] Backend on Vercel that keeps API keys secret
- [ ] AI explanations and verse suggestions
- [ ] Embed in the Wix site

## Files

| File | What it does |
|---|---|
| `index.html` | The page: header, chat area, and text box |
| `style.css` | Colors, fonts, and layout |
| `script.js` | What happens when you click Send |

## Rules we follow

- Scripture text always comes from a Bible API, never written by the AI.
- Scripture and explanation are shown in separate, labeled boxes.
- The AI never sees ESV text. It only sees the user's question.
- API keys never go in this code or on GitHub.
