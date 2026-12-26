# The Indian Mediapost

News website built with Next.js, Tailwind CSS and shadcn/ui.

## Run on your computer

```
npm install
npm run dev
```

Open http://localhost:9002.

## Run with Docker

```
docker compose up --build -d
```

Open http://localhost:3000. To stop it, run `docker compose down`.

Optional settings go in a `.env` file next to `compose.yaml`:

| Setting | What it does |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Full address of the live site, e.g. `https://www.example.com`. Shared links need it to show photos. Rebuild after changing it. |
| `WEB_PORT` | Port to open on your machine. Default: `3000`. |

## Where to change things

| What | File |
|---|---|
| Stories | `src/lib/data.ts` (add `breaking: true` to show a story in the red bar) |
| Story photos, captions and credits | `src/lib/placeholder-images.json` |
| Social media links | `src/lib/site.ts` |
| Home page layout and videos | `src/app/page.tsx` |
