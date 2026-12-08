# Meri Kitab Meri Kahani — The Magic of Writing

React and Vite frontend for the Adhyyan Books literary event. The page includes the introduction, seven participation benefits, host feature, application instructions, six previous-season trailers, benefits summary, pricing, and the registration preview.

## Run locally

Use Node.js 20 or newer and npm.

```sh
npm ci
npm run dev
```

Vite serves the project at `http://localhost:3000` by default. To check or preview the production build:

```sh
npm run lint
npm run build
npm run preview
```

Original media and the existing fonts use their public CDN sources. An internet connection is needed to see those assets and play the trailers.

## Optional countdown configuration

The frontend starts without environment variables. The summary countdown defaults to the original site's five-day delay from the first visit in the current browser. It retains the deadline across reloads when browser storage is available. To set an approved absolute deadline, put an ISO 8601 timestamp with `Z` or an explicit UTC offset in a local `.env.local` file and rebuild. Values prefixed with `VITE_` are public in the built frontend.

| Variable | Purpose |
| --- | --- |
| `VITE_ENROLLMENT_DEADLINE` | Countdown beneath the summary and price |

An invalid override shows the deadline status. The summary timer stays at zero after expiration.

## Management preview

The registration form validates in the browser. Submission and payment require an approved backend integration. The site has no frontend API keys and the preview never sends form data. See [the original registration contract](WEBSITE_REFERENCE.md#314-registration-form) and the [final QA report](FINAL_QA_REPORT.md) for the verified behavior and company confirmations.
