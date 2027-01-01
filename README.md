# Dikhr

This repository reconstructs the working site from its Vercel production assets. The original React and TypeScript project was unavailable after a workspace reset. The original directory holds the deployed distribution, including minified JavaScript and JSON. Keep this baseline unchanged. The build applies editable changes from build.mjs, corrections.js, kannada.json and salawaat.json.

Run `npm run build` with Node 24. Publish only the generated site directory. Run `npm start` for a local preview with Python 3. For browser tests, install dependencies with `npm install` and run `npm test` while the server is running. The test uses /usr/bin/chromium.

## Sources

The MIT license covers original code only. Third-party software, fonts, texts and recordings retain their own terms. See original/report.html and the source notices embedded in the data. Kannada narrations are from HadeethEnc v1.36.0. Each key in kannada.json maps an entry ID to a source ID and the full related narration. Keep these distinct from direct translations of short excerpts. QuranEnc meanings remain unchanged. The phonetic aids are drafts for review. The build checks that 150 aligned passages use the same Arabic and Kannada as the full Quran.
