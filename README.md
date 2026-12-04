# ODANS Studio website

The plan, sitemap and open questions are in [PLAN.md](PLAN.md).

## Where things live

- `public/`: the website: HTML pages, `css/`, `js/main.js` (header, footer, EN / 中, page sections).
- `public/data/*.json`: content the owner edits: prices, peak hours and packages; teachers; monthly perks and plans.
- `lib/odans.js`: server logic: Stripe Checkout, Stripe webhook, contact form.
- `api/`: Vercel functions (each file is a thin wrapper around `lib/odans.js`).
- `server.js`: local development server only (not used on Vercel).

## Deploying (Vercel)

The site is deployed by Vercel from GitHub. Every push to `main` redeploys it automatically.

Environment variables (Vercel: Project → Settings → Environment Variables):

| Name | What |
|---|---|
| `STRIPE_SECRET_KEY` | `sk_test_…` while testing; `sk_live_…` at launch |
| `STRIPE_WEBHOOK_SECRET` | `whsec_…` from the Stripe webhook pointing to `https://<your-domain>/api/stripe/webhook` |
| `STRIPE_PRICE_BASIC`, `STRIPE_PRICE_REGULAR`, `STRIPE_PRICE_PRO` | Monthly membership Price IDs (`price_…`) |
| `SITE_URL` | Optional. Your domain, e.g. `https://www.odans.hk`. If not set, it is worked out from each request. |

Until `STRIPE_SECRET_KEY` is set, the booking and membership buttons show a friendly "not set up yet" message.

## Run locally (Node 18+, no npm install needed)

```bash
cp .env.example .env   # add your Stripe TEST secret key
node server.js         # http://localhost:3000
```

Test card: `4242 4242 4242 4242`, any future date, any CVC.
