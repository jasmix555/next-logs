# Next Logs

A blog built to learn Next.js (App Router) with microCMS.

## Run it

1. `npm install`
2. Create `.env.local`:

   | Name                      | What it is                                            |
   | ------------------------- | ----------------------------------------------------- |
   | `MICROCMS_SERVICE_DOMAIN` | your microCMS service name                            |
   | `MICROCMS_API_KEY`        | read-only key, used by the site                       |
   | `MICROCMS_SEED_API_KEY`   | separate key that can write, only for the seed script |
   | `PREVIEW_SECRET`          | random text that protects draft preview               |
   | `MICROCMS_WEBHOOK_SECRET` | random text shared with the microCMS webhook          |

   `SITE_URL` is optional. Set it to the public address when the site is online.

3. `npm run dev`, then open <http://localhost:3000>

## Commands

| Command             | Does                                                   |
| ------------------- | ------------------------------------------------------ |
| `npm run build`     | build for production                                   |
| `npm run lint`      | code rules                                             |
| `npm run typecheck` | type errors                                            |
| `npm test`          | tests for cleaning up rich text                        |
| `npm run seed`      | fill microCMS with example content (safe to run again) |

## How it is organised

`src/app` (pages) uses `src/features` (blog, author, category), which uses `src/components`, `src/lib` and `src/config`. The arrows only go that way. Pages never call microCMS directly.

## Draft preview and refresh

- **Preview:** set the screen preview URL in microCMS to
  `<site>/api/draft?secret=<PREVIEW_SECRET>&slug={CONTENT_ID}&draftKey={DRAFT_KEY}`
- **Refresh:** add a custom webhook in microCMS pointing to `<site>/api/revalidate`, with the same secret as `MICROCMS_WEBHOOK_SECRET`. This needs a public address, so it cannot reach `localhost`.
