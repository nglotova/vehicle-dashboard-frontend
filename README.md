# Vehicle Dashboard — Frontend

React + TypeScript + Vite frontend for the **Epiroc EAE Full-Stack Developer Challenge**. Renders the vehicle dashboard UI (kW and RPM gauges, status tiles, indicator icons, motor-speed selector, charging toggle) and polls the backend once per second for live state.

## Submission links

- **Live app**: <https://vehicle-dashboard-frontend.vercel.app>
- **Backend repo**: <https://github.com/nglotova/vehicle-dashboard>
- **Backend API**: <https://vehicle-dashboard-x68a.onrender.com>

> The Render free tier idles after ~15 min of inactivity. The first request after idle takes ~30 s to cold-start, so the dashboard may show "Failed to load" briefly on the first load.

## Stack

- React 19 + TypeScript
- Vite 8 (dev server, build)
- `lucide-react` for icons
- Plain CSS, no UI framework

## Project layout

```
src/
  api/          fetch client and shared types
  components/   Dashboard, Gauge, IndicatorIcon, StatTile, MotorSpeedSlider, ChargingButton
  hooks/        useVehicleState — polls GET /api/state, exposes mutations
  App.tsx       loading / error / dashboard shell
```

## Run locally

Requires Node 20+ and a running backend (see backend repo).

```bash
cp .env.example .env.local        # then edit if your backend isn't on localhost:8080
npm install
npm run dev
```

Open <http://localhost:5173>.

`.env.local` is gitignored. The only var that matters:

```
VITE_API_BASE_URL=http://localhost:8080
```

## Build

```bash
npm run build      # type-checks then bundles to dist/
npm run preview    # serves the built bundle locally
```

## Deployment (Vercel)

1. Push this repo to GitHub.
2. On <https://vercel.com>, import the repo. Vercel auto-detects Vite (build: `npm run build`, output: `dist`).
3. Add an environment variable:
   - `VITE_API_BASE_URL` = `https://vehicle-dashboard-x68a.onrender.com`
4. Deploy. Copy the resulting `*.vercel.app` URL.
5. In the backend's Render service, add the Vercel URL to `APP_CORS_ALLOWED_ORIGINS` and redeploy.

## Notes

- Polls `GET /api/state` every 1 s. WebSocket push would be a natural extension but isn't required by the challenge.
- All vehicle behavior (RPM ramp-up, battery drain, occasional indicator flips) happens server-side in the backend's `@Scheduled` simulator — the frontend is a thin view layer.
