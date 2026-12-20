# Blox Design World

An original Next.js site concept for Alex’s Roblox simulator and tycoon workbench. The project is pinned to Next.js 16.5.2 (active LTS) and React 19.2.0, and is runnable locally and contains a complete responsive front end, custom artwork, calculator logic, draft build dossiers, field notes and a webhook-ready newsletter signup.

## Run locally

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. To make a production build, run `npm run build` and then `npm start`.

## Before publishing

The world dossiers are original sample concepts. Their economy values, player counts, patch notes, launch options and Alex biography are draft copy; they are not verified live game information. Replace `src/data/worlds.ts` and `src/data/guides.ts` with Alex’s approved descriptions, current metrics, real Roblox place links and production patch history. Add links only after checking that each place is public and current. The contact address `hello@bloxdesignworld.com` is a project placeholder—change it in `src/components/ContactForm.tsx`, `SiteFooter.tsx` and `src/app/studio/page.tsx` to Alex’s real inbox.

Set `NEXT_PUBLIC_SITE_URL` to the final canonical domain at deployment. The current metadata defaults to `https://bloxdesignworld.com`.

## Newsletter endpoint

The form validates email addresses and topics, rejects a filled honeypot field, and sends a JSON request to `NEWSLETTER_WEBHOOK_URL`. The endpoint returns a clear 503 response until that integration is configured. Configure a webhook or provider adapter that accepts:

```json
{"email":"reader@example.com","topics":["Tycoon layout"],"source":"bloxdesignworld.com"}
```

Optional `NEWSLETTER_WEBHOOK_SECRET` is sent as a Bearer token in the `Authorization` header. Set the receiving endpoint to return any 2xx response after it accepts the signup. Keep the webhook URL and secret server-side; do not prefix them with `NEXT_PUBLIC_`. The handler has a ten-second timeout and returns an error without exposing provider response details. Add provider-side unsubscribe and consent handling before collecting real subscribers.

The draft campaign is in `content/newsletter/issue-001-template.md`; it includes one clearly labeled optional sponsor slot.

## Routes

- `/` — studio intro, draft highlight, route sketch, calculator sample, field notes and newsletter.
- `/worlds` and `/worlds/[slug]` — filterable catalog and individual build dossiers.
- `/tools` — rebirth payback, hatch odds and pass-value estimates; query parameters preserve and share input state.
- `/guides` and `/guides/[slug]` — systems notes, accessible FAQ accordions and structured data.
- `/studio` — background, standards, transparent inquiry scopes and a mailto contact form.
- `/api/newsletter` — POST handler for the signup form.

## Project map

- `src/lib/calculators/` — pure typed calculation modules.
- `src/lib/url-state.ts` — URL-state encoding, decoding and range validation.
- `src/lib/newsletter/` and `src/app/api/newsletter/` — signup schema and webhook handler.
- `src/data/` — concept world and guide content.
- `public/images/` — original generated art and custom Open Graph graphic.
- `public/diagrams/` — accessible custom SVG schematics.
- `public/brand/` — original brand mark. `public/favicon.svg`, PNGs, ICO and `site.webmanifest` wire the favicon suite.

## Quality checks

```bash
npm run typecheck
npm run build
```

All calculator results are estimates. The site marks concept data as draft and keeps no live Roblox telemetry.
