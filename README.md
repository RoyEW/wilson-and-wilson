# Wilson & Wilson Data Solutions

Marketing site + contact form for the data and systems consultancy.

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Inter + Space Grotesk (Google Fonts)
- Animated data-flow SVG from `mrpshifts.com/db_flow.svg`, served locally from `public/db_flow.svg`

## Run locally

```bash
cd ~/projects/wilson-and-wilson
npm install
npm run dev
```

Then open <http://localhost:5173>.

## Build

```bash
npm run build
npm run preview
```

## Contact form

The form currently logs to the console and shows a success state — there is no backend yet.
To make it live, swap the placeholder submit in `src/components/Contact.tsx` for one of:

- A Formspree / Basin / Getform endpoint
- A small `/api/contact` route (e.g. Vercel Functions, Cloudflare Workers)
- Direct SMTP via a backend you control

## Project layout

```
public/        static assets (db_flow.svg, favicon)
src/
  App.tsx     section composition
  index.css   Tailwind import + theme tokens + animations
  components/ Nav, Hero, Services, DataFlow, About, Contact, Footer, Logo
```
