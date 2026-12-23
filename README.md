# CreditCoach

A client-side React + Vite app for estimating a credit score, setting personal credit guardrails, tracking monthly spending, setting a score goal, and practicing improvement scenarios. Data is stored only in the browser's localStorage.

## Setup

```bash
npm install
npm run dev
```

Build for production with `npm run build`.

## Scoring logic

Each factor is rated from 0–100: payments are on-time payment percentage; usage is 100 at 30% or less and falls linearly to 0 at 100% or more; age is years / 7, capped at 100; mix is 40 for one type, 70 for two, 100 for three or more, and 0 for none; applications are 100 minus 20 per application, with a minimum of 0. The weights are 35%, 30%, 15%, 10%, and 10%. Estimated score = 300 + 6 × weighted total, rounded.

## Limitations

This is an educational estimate, not an official bureau score or financial advice. It does not connect to credit bureaus, accounts, calendars, or paid APIs. Spending limits, score goals, monthly spending, and payment reminders are localStorage-based. Browser notifications require the user to grant permission and may be limited by browser/device settings.
