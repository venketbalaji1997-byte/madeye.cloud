# Madeye.cloud

Madeye.cloud designs and builds practical websites for small businesses. Its brand position is **Your business deserves a better website.** The site shows what the studio offers and lets prospective customers send an enquiry.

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
| `/` | Website offer, services, process, FAQs, and project enquiry links |
| `/about` | Mission and approach |
| `/services` | Six website and support services |
| `/contact` | Enquiry form |

## Architecture

Next.js App Router serves the marketing pages and contact endpoint. Shared navigation, sections, and UI live in `components/`. Client components handle navigation, form submission, and Motion animations. Shared service content and the private mail relay live in `lib/`. Tailwind CSS and site styles define the design system. Next Image serves locally stored photography. Metadata, a social card, sitemap, and robots rules are generated from the App Router.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `SITE_URL` | No | Sets the public canonical origin and sitemap URLs. Falls back to Vercel’s production URL, then `https://madeye.cloud`. |
| `CONTACT_EMAIL` | For contact delivery | Private inbox for contact enquiries. Set it as a server-only environment variable. |

Copy `.env.example` to `.env.local` to configure local development.

The contact form posts to `/api/contact`. The server relays enquiries to FormSubmit, which requires the inbox owner to confirm the form on first use. [FormSubmit help](https://formsubmit.co/help)

## Deploy on Vercel

Import the `madeye.cloud` GitHub repository and select `main` as the production branch. Use the Next.js preset with the repository root and its default build command. Configure the optional environment variables in Vercel before building. Add the custom domain after confirming ownership and apply the records Vercel provides through the authoritative DNS provider. Check the production deployment and HTTPS before setting the custom canonical origin.

## Research

See the [competitor and booking research](docs/research.md) behind the design, content, and booking decisions.
