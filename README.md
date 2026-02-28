# Data Centre Game

Standalone Vue + Three.js project for the Data Centre management game, extracted from `seethbotsite`.

## Run

```bash
npm install
npm run dev
```

Dev server runs on `http://localhost:3004`.

## Build

```bash
npm run build
npm run preview
```

Build output is written to `dist/`.

## Environment

Copy `.env.example` to `.env` and adjust as needed.

- `VITE_API_PROXY_TARGET`: Dev proxy target for `/api` requests (default: `http://localhost:3010`)
- `VITE_API_BASE`: API prefix used by the app at runtime (default: `/api`)
- `VITE_AUTH_TOKEN_KEY`: Local storage key for bearer token (default: `auth_token`)
- `VITE_MAIN_SITE_URL`: URL used by the "Main Site" link in the header (default: `http://localhost:5173`)
- `VITE_APP_BASE`: Vite base path for built assets (default: `/`)

## Deploy to Vercel

This project includes `vercel.json` and is configured as a static Vite deployment.

1. Import this repository in Vercel.
2. Ensure these settings are used (auto-detected from `vercel.json`):
   - Build command: `npm run build`
   - Output directory: `dist`
3. Set production environment variables in Vercel Project Settings:
   - `VITE_API_BASE`: Your production API URL or path.
   - `VITE_MAIN_SITE_URL`: Your production main site URL.
   - `VITE_APP_BASE`: Keep as `/` unless you serve from a subpath.
