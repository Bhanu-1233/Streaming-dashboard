# Streaming Dashboard — Ready-to-Deploy

Next.js 14 App Router + TypeScript + Tailwind. Works with TMDB v3 API key OR v4 access token.

## 1) Requirements
- Node.js 18.17+ (recommend LTS)
- TMDB credentials (choose one):
  - v3 API key (32 hex chars), or
  - v4 Access Token (Bearer)

## 2) Setup
```bash
npm install
cp .env.local.example .env.local
# edit .env.local and fill either TMDB_API_KEY or TMDB_ACCESS_TOKEN
```

Example `.env.local` (v3 key):
```env
TMDB_API_KEY=your_v3_key_here
NEXT_PUBLIC_TMDB_IMAGE_BASE=https://image.tmdb.org/t/p
```

Or (v4 token):
```env
TMDB_ACCESS_TOKEN=your_v4_access_token_here
NEXT_PUBLIC_TMDB_IMAGE_BASE=https://image.tmdb.org/t/p
```

## 3) Run (Dev)
```bash
npm run dev
# open http://localhost:3000
```

## 4) Build & Start (Prod)
```bash
npm run build
npm start
```

## 5) Deploy to Vercel
- Set env vars in Vercel Project Settings → Environment Variables:
  - TMDB_API_KEY (or TMDB_ACCESS_TOKEN)
  - NEXT_PUBLIC_TMDB_IMAGE_BASE=https://image.tmdb.org/t/p
- Deploy

## Notes
- No experimental flags used.
- CSS is imported from `app/globals.css`.
- TMDB helper supports both v3 and v4 auth, with clearer errors.
- Dynamic route `/movie/[id]` included.
