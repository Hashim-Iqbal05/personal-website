# N Hashim Iqbal: personal website

A modern, dark-first portfolio built with Next.js 16, TypeScript, Tailwind CSS 4, Motion and Lucide.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
```

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Production build (every page is prerendered) |
| `npm start` | Serve the production build |
| `npm run lint` / `npm run typecheck` | Code checks |
| `npm run resume:pdf` | Regenerate the downloadable resume PDF (run while `npm start` is serving) |

## Edit your content

All content lives in **`src/content/`** — you never need to touch components to update the site.

| File | Holds |
| --- | --- |
| `site.ts` | Name, tagline, intro, email, social links, portrait, navigation |
| `about.ts` | About copy, *Currently exploring* and the *Outside work* intro and photos |
| `experience.ts` | Tascbar (role, venture story, milestones, team photos) and the Tefora internship |
| `projects.ts` | Every project and case study, plus personal engineering projects |
| `impact.ts` | IEEE (roles, initiatives, galleries), IEDC, and talks |
| `profile.ts` | Skills, education, milestones, certifications, and the journey timeline |

### Empty fields

There are no placeholders. Anything left empty in the content files is simply not shown, and a section with nothing in it disappears (for example the certificates list, the Tascbar venture story, or a project chapter). Fill the field in and it appears.

See **`CONTENT-TODO.md`** for what is still open.

### Images

Put photos in `public/images/…` and reference them from the content files, e.g.

```ts
portrait: { src: "/images/portrait.jpg", alt: "Portrait of N Hashim Iqbal" },
```

Images are optimised automatically (AVIF/WebP, responsive sizes, lazy loading).

The homepage opens on a full-screen photo: it lives at `public/images/cover.png` (landscape; 1920×1080 or larger looks sharpest). To change it, replace that file with a new one of the same name. It is imported in `site.ts`, so the new photo always shows. The hero keeps room above the head for the navbar automatically; `position` (e.g. `"50%"`) sets the horizontal focus on phones.

Every photo is shown at its own shape, never cropped: rows of photos share a height and fill the width (on phones they become a sideways strip), project screenshots sit whole inside their frame, and phone screenshots appear side by side.

### Projects

Each project in `projects.ts` gets its own case-study page at `/projects/<slug>`. Rules the site follows:

- `status` is shown only when set: `"live"`, `"pre-launch"` (shown as "Not launched yet"), `"completed"`, `"ongoing"`, `"planned"` or `"proposed"`.
- `contribution: "team"` = delivered by a team you managed; `"personal"` = built by you.
- `draft: true` keeps a project visible locally but off the live site.

## Contact

There is no message form: the Contact page and the homepage point straight to the email address and LinkedIn set in `src/content/site.ts`, with a one-click "Copy address" button.

## Deploy (GitHub + Vercel)

1. Push this folder to a GitHub repository.
2. Import it at [vercel.com/new](https://vercel.com/new). No build settings needed.
3. Add the environment variable from `.env.example` (`NEXT_PUBLIC_SITE_URL`) once you have a domain.
4. Analytics and Speed Insights start working automatically on Vercel (enable them in the project dashboard).

## Design notes

- **Type:** Instrument Sans throughout.
- **Palette:** near-black (#09090b) with a soft gradient and white text by default; the light theme is off-white (#f6f6f3) with near-black text. Electric lime (#d4f75c; a deeper green #4b7a0e for numbers in light mode) appears in only two places: the topics ticker under the hero and the key numbers. All colours are tokens at the top of `src/app/globals.css`.
- **Layout:** plain sections separated by hairlines, lists instead of cards, a simple top bar.
- **Motion:** the homepage cover is pinned while the photo settles into a frame and the name rises into place; a tilted yellow band of key topics slides under it (edit them in `site.topics`); numbers count up from zero when they scroll into view; cards, photos, list rows, stats and buttons react on hover. Everything respects *reduce motion*.
