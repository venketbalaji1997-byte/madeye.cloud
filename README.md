# Madeye.cloud

Madeye.cloud designs and builds practical websites for small businesses. Its brand position is **Your business deserves a better website.** The site shows what the studio offers and lets prospective customers try a complete appointment-booking flow.

## Run locally

Requires Node.js 22 or later and npm.

```sh
npm ci
npm run dev
```

Open [the local website](http://localhost:3000). Run `npm run build` for a production build and `npm start` to serve it. Run `npm run typecheck` after Next.js has generated route types.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Website offer, services, featured project, process, FAQs, and project enquiry links |
| `/about` | Mission and approach |
| `/services` | Six website and support services |
| `/portfolio` | Sample projects with demos |
| `/contact` | Validated enquiry draft |
| `/demos/booking` | Modern Beauty Studio with simulated appointments |
| `/demos/cafe` | Daybreak Coffee with a sample menu and visitor information |

## Architecture

Next.js App Router serves the marketing and demo pages. Shared navigation, sections, and UI live in `components/`. Client components handle menu state, contact drafts, Motion animations, and the booking interaction. Service content and simulated schedules live in `lib/`. Tailwind CSS and site styles define the design system. Next Image serves locally stored, original demo photography. Metadata, a social card, sitemap, and robots rules are generated from the App Router.

The salon and café are fictional sample projects. The booking demo simulates availability for the next three weeks in the visitor’s calendar, then clears sample customer details after confirmation. It does not send data, reserve appointments, or take payments.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `SITE_URL` | No | Sets the public canonical origin and sitemap URLs. Falls back to Vercel’s production URL, then `https://madeye.cloud`. |
| `CONTACT_EMAIL` | No | A verified, public business inbox. Enables a prefilled email draft that visitors send from their own email app. |

Copy `.env.example` to `.env.local` to configure local development. The contact form validates and prepares a draft in the browser. Direct submission requires a separate delivery integration.

## Deploy on Vercel

Import the `madeye.cloud` GitHub repository and select `main` as the production branch. Use the Next.js preset with the repository root and its default build command. Configure the optional environment variables in Vercel before building. Add the custom domain after confirming ownership and apply the records Vercel provides through the authoritative DNS provider. Check the production deployment and HTTPS before setting the custom canonical origin.

## Research

See the [competitor and booking research](docs/research.md) behind the design, content, and booking decisions.
