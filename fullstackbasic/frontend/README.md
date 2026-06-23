
# fullstackbasic — folder notes

Minimal fullstack example: an Express backend that serves jokes and a Vite + React frontend that fetches them.

Folder layout
- backend/
  - server.js        (Express server, port 3000, endpoints: `/` and `/jokes`)
  - package.json
- frontend/
  - index.html
  - vite.config.js
  - src/
    - App.jsx        (uses axios.get('/jokes') to fetch jokes)
    - main.jsx
    - App.css
    - index.css
    - assets/        (images)
  - package.json
  - README.md

What the code does (as written)
- backend/server.js exposes:
  - GET /         -> returns "server is ready"
  - GET /jokes    -> returns an array of joke objects: { id, title, content }
- frontend/src/App.jsx:
  - Calls axios.get('/jokes') in useEffect and sets state with response.data
  - Renders jokes.length and maps over jokes to show title and content

Run locally
1. Start backend
   ```bash
   cd backend
   npm install
   node server.js
   ```
2. Start frontend (separate terminal)
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
3. Open the frontend dev URL (Vite default: http://localhost:5173)

Notes about axios, proxy and CORS
- The frontend uses axios.get('/jokes'). In development this requires the frontend dev server to reach the backend.
- Options:
  1) Use a Vite dev server proxy so relative requests forward to the backend (keeps axios calls as `/jokes`).
  2) Enable CORS on the backend and call the backend with its full URL (e.g. `http://localhost:3000/jokes`).
- If you see network errors in the browser console, ensure:
  - backend is running on port 3000
  - frontend dev server is running
  - proxy or CORS is configured appropriately for your setup

Backend details (from server.js)
- Server port: 3000
- /jokes response: JSON array of objects with keys: id, title, content

Frontend details (from src/App.jsx)
- State: const [jokes, setJokes] = useState([])
- Fetch: axios.get('/jokes').then(response => setJokes(response.data))

Troubleshooting
- If frontend shows the Vite default page after edits: save file, restart `npm run dev`, hard-refresh the browser (Ctrl+Shift+R) or unregister service worker in DevTools.
- If jokes do not load: check backend is running and reachable, or change axios URL to the backend full URL while testing.
