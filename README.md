# Hotel Payment Tracker — React Frontend

This is a React (Vite) rewrite of the original static HTML/CSS/JS frontend
from `Hotel-Payment-Tracker-Nodemailer`. **The Express/MongoDB/Nodemailer
backend is unchanged** — copy your existing `backend/` folder alongside
this project (or keep it where it is) and run it as before.

## What changed

- 5 separate HTML pages → a single-page app with React Router
  (`/`, `/registration`, `/payments`, `/reports`, `/analytics`, `/about`).
- Vanilla DOM manipulation (`innerHTML`, `getElementById`, global
  `window.editX` functions) → React state (`useState`/`useEffect`) and
  props. There's no more manual HTML-escaping needed for XSS safety —
  React escapes text content by default.
- `js/helper.js`'s report/analytics calculations were moved into
  `src/utils/paymentStats.js` as plain, testable functions.
- All `fetch()` calls to the API were centralized in `src/api.js`.
- Tailwind is still loaded via the CDN `<script>` tag (as in the
  original), so all the original utility classes work unchanged — no
  Tailwind build step was introduced.
- Font Awesome and the Poppins Google Font are loaded the same way as
  before.

## Project structure

```
src/
  api.js                   # fetch wrapper for /api/payments and /api/registrations
  App.jsx                  # routes
  main.jsx                 # React entry point
  styles.css               # ported from css/style.css
  components/
    Navbar.jsx
    Footer.jsx
  pages/
    Home.jsx
    Registration.jsx
    Payments.jsx
    Reports.jsx
    Analytics.jsx
    About.jsx
  utils/
    paymentStats.js         # ported from js/helper.js
public/
  image/hotel.jpg
```

## Setup

1. Install dependencies (requires internet access to the npm registry):

   ```bash
   npm install
   ```

2. Copy the env file and adjust if your backend runs somewhere other than
   `http://localhost:5000`:

   ```bash
   cp .env.example .env
   ```

3. In a separate terminal, start the existing backend (unchanged):

   ```bash
   cd backend
   npm install
   npm start   # or: node server.js
   ```

   Make sure `backend/.env` has a valid `MONGO_URI` and, if you want
   payment-receipt emails to send, the `SMTP_*` values.

4. Start the React dev server:

   ```bash
   npm run dev
   ```

   Vite will print a local URL (typically `http://localhost:5173`).

## Build for production

```bash
npm run build
```

Output goes to `dist/`. Serve it with any static file host — just make
sure `VITE_API_URL` (baked in at build time) points at your deployed
backend.

## Notes

- The registration form's file input still only sends the **filename** to
  the backend (no multer/file storage there), matching the original
  behavior.
- The "Room Occupancy" percentages on the Analytics page were static
  placeholders in the original app (no occupancy data source existed) —
  that's preserved here.

## Email

Outbound mail is off by default. Only use a test SMTP inbox and synthetic guest addresses. Set `TEST_MAIL_TO` to the only permitted test inbox and `ENABLE_EMAIL=true` explicitly to enable the SMTP integration. The server omits temporary PINs and document names.

## Local development boundary

This is a single-user demo. Use synthetic data. The API binds to 127.0.0.1, limits request sizes, rejects unrecognized origins and disables response caching. Use a local development server on port 3000, 4173, 5173, 5500, 8000 or 8080. Use the included frontend dev server.

Do not expose this API through a public tunnel. An origin check does not authenticate users. Keep credentials in an untracked environment file.

## Verify reporting

Run `node --test paymentStats.test.mjs` with Node 22.12 or newer. Revenue counts paid records only. Filter the ledger and use **Download totals** for a CSV without guest details.

## Interface notes

The ledger uses aggregate values from the displayed transactions. Pending payments are excluded from collected revenue. The interface uses original CSS and no new third-party artwork.
