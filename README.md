# GST Calculator

A free, instant GST (Goods & Services Tax) calculator. Works both ways —
add GST on top of a base amount, or extract GST from a total that already
includes it — with the CGST/SGST split shown the way Indian intra-state
invoices break it down.

Built for a Digital Heroes trial task.

## Why I built this

As a student handling invoices and small calculations for coursework and
personal projects, I kept needing a quick way to either add GST to a price
or back-calculate the GST out of a final amount, without doing the math by
hand or hunting through ad-heavy calculator sites. This is the tool I
wanted: fast, accurate, no clutter.

## Features

- **Add GST** — enter a base amount, get the GST and total instantly.
- **Remove GST** — enter a GST-inclusive total, get the original base
  amount and the GST that was embedded in it.
- Standard Indian GST slabs (5%, 12%, 18%, 28%) plus a custom rate field.
- CGST/SGST split shown automatically (each half the total GST, as used
  for intra-state transactions).

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Deployed on Vercel's free Hobby plan

## Run locally

```bash
npm install
npm run dev
```

## Author

Kethavath Nithin Naik — Nithinkethavath0304@gmail.com
