# MoongGrade Landing Replica

Static replica of the MoongGrade quality grading page plus a minimal backend API with SQLite persistence.

## Files
- `index.html` – static page UI.
- `styles.css` – theme, layout, responsive rules.
- `script.js` – frontend logic (calls backend API with fallback simulation).
- `server.js` – Express API (analyze image, lot grading, report lookup) + static hosting.
- `package.json` – backend dependencies and start script.
- `figma.js`, `figma.css`, `figma.json` – reference assets from the source site.

## Run locally (with backend)
```bash
cd /c/Users/kchar/OneDrive/Desktop/moongGrade
npm install
npm start
```
Then open http://localhost:3000/ in your browser.

## API
- `POST /api/analyze` (multipart `image`): returns grade, metrics, confidence, key indicators; stores record.
- `POST /api/lot-grade` (JSON): `{ topGrade, midGrade, botGrade, weights }` → weighted, worst-case, final lot grade.
- `GET /api/report/:id`: fetch saved analysis by id.

## Notes
- Frontend calls the backend; if backend is unreachable it falls back to deterministic simulation.
- Fonts served via Google Fonts (Space Grotesk). Adjust in `index.html` if offline use is required.
