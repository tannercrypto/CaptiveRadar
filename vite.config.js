# CaptiveRadar

Morning intelligence portal for PCS Alliance Development — Tanner Tousignant.

## Deploy to Vercel (one time setup)

1. Push this repo to GitHub
2. Go to vercel.com → New Project → Import from GitHub
3. Select this repo → Framework: Vite → Deploy
4. Done. Live at `your-project.vercel.app`

## Add custom domain later

1. Go to Vercel → Project → Settings → Domains
2. Add `captiveradar.com` or any domain you own
3. Follow DNS instructions (5 min)

## Local development

```bash
npm install
npm run dev
```

## Tech stack

- React 18
- Vite
- No backend required — all searches open Google/LinkedIn directly
- AI features use Anthropic API (built into Claude.ai artifacts)
