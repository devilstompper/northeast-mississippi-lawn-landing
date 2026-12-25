# Northeast Mississippi Lawn Care Services

A single-page landing site for Northeast Mississippi Lawn Care Services. The page introduces the business, lists residential maintenance, commercial maintenance, and landscape design, and collects a free-quote request.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Drop in your logo and contact details

1. Replace `public/logo.png` with the business logo. The sticky header uses this file at about 56px tall, and the same file is the favicon.
2. Open `lib/site.ts` and replace `[PHONE NUMBER]` and `[EMAIL ADDRESS]`. Use a dialable value for `phoneTel`, such as `+16625550100`, and a readable value for `phoneDisplay`.

The quote form validates in the browser only. It does not send email or store requests until a backend is added.

## Scripts

- `npm run dev` starts the development server
- `npm run build` creates a production build
- `npm run start` serves the production build
- `npm run lint` runs ESLint
