# TOUGH

A calm, generative workout planner — pick your equipment and days, get a balanced weekly split with rest days woven in, rest timers between sets, exercise swaps, and personal record tracking.

Made by **Treasure** — final-year Software Engineering student, built as a portfolio project.

## Running locally

```bash
npm install
npm run dev
```

## Getting it onto your iPhone

This is a website, not an App Store app — but on iPhone, Safari can turn any website into something that looks and feels like an installed app, with its own icon on your home screen and no browser bar when you open it.

### Step 1 — Deploy it so it has a real link

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, and import the repo
3. Vercel auto-detects Vite — just click Deploy
4. You'll get a link like `https://tough-yourname.vercel.app`

(Netlify works the same way if you'd rather use that.)

### Step 2 — Add it to your iPhone home screen

1. Open the link in **Safari** on your iPhone (must be Safari, not Chrome — "Add to Home Screen" only works fully in Safari)
2. Tap the **Share** button (square with an arrow pointing up)
3. Scroll down and tap **Add to Home Screen**
4. Tap **Add**

You'll now have a TOUGH icon on your home screen. Tapping it opens full-screen, no address bar — it feels like a real app.

### Step 3 — Share it with friends

Just send them the link (text, WhatsApp, whatever). They open it in Safari on their own iPhone and repeat Step 2. Everyone gets their own separate data — each person's plan, history, and PRs are stored locally on their own phone, not shared with each other.

## A note on data

Your workout plan, logs, and records are saved in the browser's local storage on whichever device you're using. That means:
- Your data stays on your phone — nothing is sent to a server
- If you clear Safari's website data or switch phones, your history won't carry over
- Friends who add it to their own phones get a completely separate, empty app — there's no shared account system

If you want real accounts that sync across devices, that requires a backend (like Supabase or Firebase) — a separate build from this one.

## Tech stack

React · Vite · Tailwind CSS · lucide-react icons · browser localStorage

## License

MIT
