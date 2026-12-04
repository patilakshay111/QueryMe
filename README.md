# QueryMe — Ask Anything About Akshay

Interactive AI portfolio for **Akshay S Patil** (`github.com/patilakshay111`), cloned from [ask-mansi](https://github.com/Mansi2221/ask-mansi) and rebranded.

Next.js 16 + React 19 + Tailwind 4 + Framer Motion + Vercel AI SDK. Chat is powered by **free-tier Gemini** (`gemini-3-flash-preview` via `@ai-sdk/google`).

## Getting Started

1. Get a free key: https://aistudio.google.com/apikey
2. Copy env and add it:

```bash
cp .env.example .env.local
# edit .env.local -> GOOGLE_GENERATIVE_AI_API_KEY=...
```

3. Run:

```bash
npm run dev
```

Open http://localhost:3000

## Deploy (free)

- Push to `github.com/patilakshay111/QueryMe`
- Import in Vercel → add `GOOGLE_GENERATIVE_AI_API_KEY` env → Deploy. No card needed for Gemini free tier or Vercel hobby.

## TODO — personalize from LinkedIn

LinkedIn blocks auto-scrape, so paste me:
1. Current title/company/dates + 2-3 past roles with metrics
2. Degree/college/dates
3. Email you want on the contact button (currently links to GitHub/LinkedIn only)

I'll replace the `EXPERIENCE` placeholder card and hero subline in `src/app/page.tsx`, and extend the `SYSTEM_PROMPT` in `src/app/api/chat/route.ts`.

## Credits

Design/flow from Mansi Patil's `ask-mansi`. Content is Akshay's own GitHub profile + repos.
