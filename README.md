# Samitha Fernando: portfolio

One-page site for mathematics teacher Samitha Fernando. Next.js 16, React 19, Tailwind CSS 4 Motion and Lenis. No backend: it builds to plain files.

## Run it

Needs Node 20.9 or newer (`nvm use 22.23.3`).

```
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in /out, upload to any host
```

Before the live build, set `NEXT_PUBLIC_SITE_URL` to the real address (e.g. `https://example.lk`) so link previews work.

## Change things

| What | Where |
| --- | --- |
| Class times, phone numbers, qualifications, seminars, recommendations | `src/data/content.ts` |
| Section text | `src/app/page.tsx` |
| Colours and type | `src/app/globals.css` |
| Photos | Add the original to `imgs/`, list it in `scripts/optimize-images.mjs`, run `npm run images` |

Recommendations appear on the page as soon as one is added to the `recommendations` list. Publish only real words from past students who agreed.

`imgs/(1) Facebook_files/` is ignored by git on purpose. It was saved from a logged-in Facebook session and should not be shared.

## Animation

Everything that moves is under `html:not([data-still])` in `src/app/globals.css`, or in `src/components`. Animation is always on, including on devices set to reduced motion. For a still site, add `data-still=""` to `<html>` in `src/app/layout.tsx`.
