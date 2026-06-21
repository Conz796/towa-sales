# Towa Sales — Go Live Guide

## Your Files
```
towa-sales/
├── index.html              ← Your store
├── dashboard.html          ← Owner dashboard
├── success.html            ← Post-payment confirmation page
├── netlify.toml            ← Netlify config
├── package.json            ← Backend dependencies
├── .env.example            ← Environment variables template
└── netlify/
    └── functions/
        ├── create-checkout.js   ← Stripe payment handler
        └── stripe-webhook.js    ← Auto order processing
```

---

## Step 1 — Upload to GitHub (free)
1. Go to github.com → sign up (free)
2. Click "New repository" → name it `towa-sales` → Create
3. Upload ALL files in this folder (drag & drop in GitHub)

---

## Step 2 — Deploy to Netlify (free)
1. Go to netlify.com → sign up with your GitHub account
2. Click "Add new site" → "Import from Git" → pick your `towa-sales` repo
3. Click "Deploy site"
4. Netlify gives you a free URL like: `https://towa-sales.netlify.app`

---

## Step 3 — Add your secret keys to Netlify
In Netlify Dashboard → your site → **Site configuration → Environment variables → Add variable**

Add these one by one:

| Key | Value |
|-----|-------|
| `STRIPE_SECRET_KEY` | `sk_live_…` (from stripe.com → Developers → API Keys) |
| `STRIPE_WEBHOOK_SECRET` | `whsec_…` (see Step 4) |
| `STORE_URL` | `https://towa-sales.netlify.app` (your Netlify URL) |

Then click **Deploy** again so Netlify picks up the new variables.

---

## Step 4 — Set up Stripe Webhook
1. Go to stripe.com → Developers → Webhooks → Add endpoint
2. Endpoint URL: `https://towa-sales.netlify.app/api/stripe-webhook`
3. Select events: `checkout.session.completed`, `payment_intent.payment_failed`, `charge.refunded`
4. Copy the **Signing secret** (starts with `whsec_`) → paste into Netlify as `STRIPE_WEBHOOK_SECRET`

---

## Step 5 — Connect your BSP bank account in Stripe
1. stripe.com → Settings → Payouts → Add bank account
2. Enter BSP account details
3. Stripe deposits a small test amount to verify (1-2 business days)
4. Once verified, all sales automatically pay out to your BSP account

---

## Step 6 — Replace Amazon Affiliate Tag
Open `index.html`, find all instances of `YOUR_AFFILIATE_TAG` and replace with your real Amazon Associates tag (e.g. `towasales-20`).

---

## You're live! 🎉
Customers can now:
- Browse and search your store
- Add to cart and checkout with real card payments
- Get order confirmations automatically
- Chat with the AI assistant

You can:
- Manage orders from dashboard.html
- Use AI to draft emails, product copy, social posts
- Approve or reject everything before it goes live
