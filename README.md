# Northeast Mississippi Lawn Care Services

A single-page landing site for Northeast Mississippi Lawn Care Services. The page introduces the business, lists residential maintenance, commercial maintenance, and landscape design, and collects a free-quote request.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Logo and contact details

The business logo lives at `public/logo.png`. The sticky header uses this file at about 56px tall, and the same file is the favicon.

Phone and email are set in `lib/site.ts`. `phoneDisplay` is the readable number, and `phoneTel` is the dialable value used by Call Now links.

The quote form validates in the browser only. It does not send email or store requests until a backend is added.

## Scripts

- `npm run dev` starts the development server
- `npm run build` creates a production build
- `npm run start` serves the production build
- `npm run lint` runs ESLint
