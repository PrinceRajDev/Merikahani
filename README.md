# Meri Kitab Meri Kahani — The Magic of Writing

React and Vite frontend for the Adhyyan Books literary event. The page opens with the published author's problem, then introduces the event, seven participation benefits, host feature, application instructions, six previous-season trailers, benefits summary, pricing, and the registration preview.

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

## Countdown configuration

The page shows the enrollment countdown only when an approved deadline is configured; no visitor-based or estimated timer is shown. To display it, put an ISO 8601 timestamp with `Z` or an explicit UTC offset in a local `.env.local` file and rebuild. Values prefixed with `VITE_` are public in the built frontend.

| Variable | Purpose |
| --- | --- |
| `VITE_ENROLLMENT_DEADLINE` | Countdown in the price panel, e.g. `2026-12-20T23:59:00+05:30` |

The timer stays at zero after the deadline.

## Page story and theme

Following management feedback (8 December 2026), the page opens with the published author's problem — no visibility, no interview, no promotion — and a previous MKMK interview as proof. The next section introduces MKMK with its original identity and promo video and maps each problem to a verified benefit. The rest of the page keeps the original sequence: host, seven benefits, previous seasons, how to apply, summary and price, registration.

The theme is "paper, ink and crimson": a warm light page set in Newsreader and Inter (Noto Serif Devanagari for Hindi), with ink bands for the header, trailer gallery, price panel and footer so the original white logo stays legible. Tokens live at the top of `src/index.css`.

## Management preview

The registration form validates in the browser. Submission and payment require an approved backend integration. The site has no frontend API keys and the preview never sends form data. See [the original registration contract](WEBSITE_REFERENCE.md#314-registration-form) and the [final QA report](FINAL_QA_REPORT.md) for the verified behavior and company confirmations.
