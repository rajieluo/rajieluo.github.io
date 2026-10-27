# Roger Luo, portfolio

A one-page portfolio built with Next.js 16 (App Router) as a static site. The career is drawn as a transit line: each job is a station, and CardCata is a branch off the JPMorgan Chase stop.

## Edit the content

Every word on the page lives in [`app/content.ts`](app/content.ts): your name and lead line, each station (role, dates, summary, results, stack), skills, and contact links. Bold runs inside a result are written as `{ b: "..." }`.

The symbols follow Tokyo's JR East signage. Each station has a line (`work`, `edu` or `prod`), a two-digit stop `number` on that line, and, for employers, a three-letter `code`. The page draws them as JR station numbers (a square framed in the line colour, line code over stop number: RW 03) and hub signs (the code on a black plate above the number). The line codes are set in `lineCode` at the top of the file.

Files you may want to swap:

- `public/Roger_Luo_Resume.pdf`: the résumé the download buttons serve.
- `public/cardcata-shows.jpg`: the CardCata screenshot.
- `app/icon.svg`: the browser-tab icon.

The career map on the first screen is drawn in [`components/CareerMap.tsx`](components/CareerMap.tsx). Station positions are in SVG coordinates (the map is 1200 wide); at 900px wide and below the same route shows as a vertical list. The station signs themselves are in [`components/Signs.tsx`](components/Signs.tsx).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the static site to out/
npm run lint
```

## Deploy

The site is published to GitHub Pages at <https://rajieluo.github.io> by [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml): every push to `main` lints, builds the static export and deploys `out/`. One-time setup in the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

`npm run build` produces plain HTML, CSS and JS in `out/`, so any static host also works (Vercel or Netlify: build command `npm run build`, output folder `out`). If the site moves to a project path such as `<user>.github.io/portfolio`, the workflow passes that path to the build as `PAGES_BASE_PATH`; to build for one by hand, run `PAGES_BASE_PATH=/portfolio npm run build`.

## How it is built

- `app/page.tsx` composes the page from `app/content.ts`.
- `components/NextStopBar.tsx` is the bar that appears after the first screen and names the current and next station.
- `components/Reveal.tsx` brings each section in once as it enters the screen. Content is visible by default, so nothing stays hidden without JavaScript, and everything is still for visitors who turn on reduced motion.
- Styles are in `app/globals.css`; the design decisions are recorded in `DESIGN.md`.
- The font is Overpass, self-hosted from `app/fonts/` (SIL Open Font License).
