---
name: Roger Luo portfolio
description: A career drawn as a JR-style rail line, set in station-signage navy and white.
colors:
  signage-navy: "#14212e"
  signage-mist: "#c3ccd6"
  sign-text: "#e8edf2"
  map-white: "#ffffff"
  platform-tint: "#f1f4f6"
  button-hover: "#dfe6ec"
  ink: "#121619"
  ink-secondary: "#4a525c"
  work-line: "#80c241"
  education-line: "#00b2e5"
  product-line: "#f15a22"
  orange-tint: "#ffbfa6"
typography:
  display:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "clamp(56px, 8.4vw, 116px)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "clamp(36px, 4vw, 56px)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "clamp(24px, 2.2vw, 28px)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "clamp(20px, 1.6vw, 22px)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.55
rounded:
  terminus: "3px"
  chip: "4px"
  code-plate: "6px"
  station-number: "9px"
  image: "14px"
  pill: "999px"
spacing:
  page-gutter: "clamp(20px, 4vw, 56px)"
  container: "1240px"
  station-gap: "clamp(96px, 10vw, 140px)"
  rail-column: "72px"
components:
  button-light:
    backgroundColor: "{colors.map-white}"
    textColor: "{colors.signage-navy}"
    rounded: "{rounded.pill}"
    height: "52px"
    padding: "4px 24px 0"
  button-light-hover:
    backgroundColor: "{colors.button-hover}"
  button-outline:
    textColor: "{colors.map-white}"
    rounded: "{rounded.pill}"
    height: "52px"
    padding: "4px 24px 0"
  station-number-work:
    backgroundColor: "{colors.map-white}"
    borderColor: "{colors.work-line}"
    textColor: "{colors.ink}"
    rounded: "{rounded.station-number}"
    size: "44px"
  hub-sign:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.map-white}"
    width: "64px"
  code-plate:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.map-white}"
    typography: "{typography.label}"
    rounded: "{rounded.code-plate}"
    height: "30px"
  transfer-chip:
    backgroundColor: "{colors.signage-navy}"
    textColor: "{colors.map-white}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "7px 12px 4px"
---

# Design System: Roger Luo portfolio

## Overview

**Creative North Star: "The Career Line"**

The page reads like Tokyo rail wayfinding, in the JR East manner. A navy station sign opens it, the career is drawn as a line map with a numbered station at each stop, and every section below is a stop on a rail that runs down the left edge. The metaphor carries structure, not decoration: stations are real employers and schools, the line colours mean work, education and product, and the navigation is a set of JR-style station numbers.

Density is calm and confident. Type does most of the work in one face, Overpass, heavy and compact for names, open for reading. Colour arrives as whole fields (the navy sign, the tinted skills key, the navy close) and as three JR line colours; everything else is white ground and near-black ink.

**Key Characteristics:**
- Navy signage bands open and close the page; white map ground between them.
- Three JR line colours with fixed meanings: Yamanote yellow-green is work, Keihin-Tohoku sky blue is education, Chuo orange is the CardCata branch.
- JR East station numbers as the symbol system: a rounded square framed in the line colour, a two-letter line code over a two-digit stop number, black lettering on white. They mark every station on the map, the rail and the sign, and serve as navigation.
- Hub signs for the employer stations: a three-letter station code on a black plate above the station number, as at Tokyo's major stations (TYO, SJK).
- One typeface, six text sizes, heavy weights for names, regular for running text.

## Colors

A signage palette: one deep navy, white, a cool tint, and three JR line colours that each mean one thing.

### Primary
- **Signage Navy** (#14212e): the station sign, the closing contact band, the next-stop bar and the browser theme colour. White type sits on it.

### Line colours
- **Work Line Yellow-Green** (#80c241, JR Yamanote): JPMorgan Chase, SBB Research Group and Amazon rails, station frames and fact markers; also the text selection colour, with ink text.
- **Education Line Sky Blue** (#00b2e5, JR Keihin-Tohoku): the education rail and station frames.
- **Product Line Orange** (#f15a22, JR Chuo): the CardCata branch, and the one focus ring on the page (3.4:1 on white, 4.9:1 on navy), and the closing email underline.

### Neutral
- **Map White** (#ffffff): page ground and the inside of every station number.
- **Platform Tint** (#f1f4f6): the skills key band.
- **Ink** (#121619): headings, running text, station-number lettering, hub sign and code plates.
- **Ink Secondary** (#4a525c): meta lines, captions and the skills intro.
- **Signage Mist** (#c3ccd6): secondary text on navy. **Sign Text** (#e8edf2): the lead line and "Next" text on navy.
- **Button Hover** (#dfe6ec) and **Orange Tint** (#ffbfa6): hover states on navy (light buttons; map labels, route list and email).

### Named Rules
**The One Meaning Rule.** Each line colour means one thing everywhere: green is work, blue is education, orange is CardCata. Never use a line colour for decoration, emphasis or a new category; the skills key marks groups with the three-letter codes of the stations where they were used, not with colours of their own. The orange focus ring is the single exception, because it is a browser state, not a category.

**The One Value Rule.** A line has one colour on navy and on white alike. Lettering never sits on a line colour: as on JR signs, the colour is the frame and the lettering is ink on white, so the bright line colours never have to carry text contrast.

## Typography

**Display Font:** Overpass (with system-ui)
**Body Font:** Overpass (with system-ui)

**Character:** One grotesque in the signage tradition: heavy and compact for names and station headings, open and even for reading.

### Hierarchy
- **Display** (800, clamp(56px, 8.4vw, 116px), 0.92): Roger's name on the sign only.
- **Headline** (800, clamp(36px, 4vw, 56px), 1.02): station names and section headings, balanced when they wrap. The closing email address uses the headline size on desktop and shrinks with the screen on phones (clamp(24px, 6.2vw, 56px)) so it never breaks mid-address.
- **Title** (800, clamp(24px, 2.2vw, 28px), 1.15): small stops (Amazon), school names, the "Get in touch" heading.
- **Lead** (400, clamp(20px, 1.6vw, 22px), 1.45): the sign's lead line, station summaries, skills-key group names (800).
- **Body** (400, 18px, 1.55): facts, meta lines and running text; facts held to 62ch; paragraphs and list items use `text-wrap: pretty` so no word sits alone on a last line.
- **Label** (600, 15px): transfer chips, code plates (800, tracked 0.08em), captions, map details, footer.

### Named Rules
**The Six Sizes Rule.** Running text uses display, headline, title, lead, body and label and nothing between them. Emphasis inside a sentence is weight 800, never a new size or colour.

**The Drawn Sign Rule.** Lettering inside station numbers and hub signs is not running text: it is drawn in SVG units (line code 27, stop number 42, hub code 26 on a 100-unit square) and scales with the sign, like the letters on a printed station number. Those sizes stay inside `components/Signs.tsx` and the sign rules of `globals.css`.

## Layout

A single centred container (1240px max, clamp(20px, 4vw, 56px) gutters). Each station section is a two-column grid: a 72px rail column (40px on phones) and the body. Inside the body, facts and the "Built with" transfers sit in an auto-fit grid (min 360px) that stacks on narrow screens. Stations are separated by clamp(96px, 10vw, 140px); the skills key and the close are full-width bands.

The career map is drawn as an SVG on a 1200 by 270 coordinate field. Between 901 and 1080px its labels are set larger so they still read once scaled; at 900px and below it becomes a vertical route list that keeps CardCata as a branch off the green trunk. The next-stop bar hides "Next" between 901 and 1080px (while its route numbers show) and between 761 and 800px, its route numbers at 900px and below, and its wordmark, "Next" and the "Now" label at 760px and below, where its gaps tighten; at 420px and below the station name drops to label size, so it does not truncate down to 340px.

CardCata's "Built with" stack and its screenshot share the second column (`.side`), the screenshot 168px wide beside its caption. When facts and side stack into one column (a container query on `.cols`, under 792px), the stack sits beside the screenshot and the caption is dropped (the image keeps its alt text); under a 640px column the screenshot is 120px; under 500px, on phones, it is left out. Measured with the screenshot loaded, from 320 to 1440px, CardCata is no taller than JPMorgan Chase's stop except where its longer summary takes an extra line: 11px at 700, 761 and 1080px, and 43px at 340px, where its meta line also wraps. Shortening the CardCata summary would close that.

## Elevation & Depth

Flat by default. Depth comes from field changes (navy, white, tint) and from the rail running behind the station signs. The one shadow is on the next-stop bar while it is shown (`0 6px 20px rgb(20 33 46 / 0.18)`), because it truly floats over the page.

### Named Rules
**The Only Float Rule.** Only the fixed next-stop bar casts a shadow. Nothing at rest is lifted.

## Shapes

Rounded squares from JR signage: station numbers (14 of 100 units at the corner), hub signs, square fact markers (4px), code plates (6px). Transfer chips are near-square signage plates (4px), the CardCata screenshot is rounded like a phone screen (14px) and cropped to 4:3. Buttons stay full pills. Lines have round caps and joins; the rail is a flat 12px bar (8px on phones) that ends in a 40 by 12px terminus bar under the last station.

## Components

### Buttons
- **Shape:** full pill (999px), 52px tall.
- **Light:** white on navy with navy text; hover #dfe6ec; press scales to 0.97.
- **Outline:** a 2px white inset ring with white text; hover fills white with navy text.
- **Focus:** a 3px Chuo orange outline, 3px offset, following the shape.

### Station numbers (signature symbol)
- **Style:** a rounded square with an 11% frame in the line colour, white inside, the two-letter line code (WO work, ED education, PR product, as JY is JR's Yamanote line) over a two-digit stop number, both in Ink 800. A square with the line code alone is the line symbol, used for the Education section, which covers two schools.
- **Numbering:** stops are numbered along their own line in the order they happened: ED 01 Penn, ED 02 Carnegie Mellon; WO 01 SBB, WO 02 Amazon, WO 03 JPMorgan Chase; PR 01 CardCata.
- **Placement:** on the sign (44px links), on the rail at each section (56px; 44px for small stops; 38px on phones), before each school name (40px), on the map (50 units; Amazon 46), in the phone route list (36px) and in the next-stop bar (40px "now", 36px links).
- **States:** linked numbers scale to 1.08 on hover; in the next-stop bar the current stop gets a 2px white outline.

### Hub signs
- **Style:** a black plate (Ink, 16 of 112 units at the corner) carrying the white three-letter code above the station number set into it: JPM, SBB, AMZ, CCT. On the navy map the plate takes a white keyline so it does not vanish.
- **Placement:** on the rail for each employer station (64px, 52px for small stops, 44px on phones), and on the map for JPMorgan Chase only (64 units), the hub where Roger is now.
- **Alignment:** the station number inside the plate is centred on the heading's first line (`--lh`), so the sign stays level with the name when it wraps. The plate rises above the section top, so stations carry `scroll-margin-top: 32px` to keep it clear of the next-stop bar after a jump.

### Code plates
- **Style:** the three-letter code alone on an Ink plate, 30px tall, white Overpass 800 at 15px tracked 0.08em, 6px corners. Used in the skills key as links to each station; each carries the station's full name for screen readers and as a tooltip.

### Transfer chips
- **Style:** small signage plates: Signage Navy fill, white Overpass 600 at 15px, 4px corners. Listed under "Built with" at each station.

### Station rail
- **Style:** a 12px vertical bar in the line colour with the station's hub sign or station number on it at the heading; the last rail ends in a terminus bar. Facts are marked with small white squares framed 4px in the line colour.
- **Motion:** on entry the rail draws down from the top and the sign pops in, then the heading, meta, summary and facts rise 24px in order, 80ms apart.

### Career map
- **Style:** 12px lines with round caps and joins; a station number at every stop and the JPM hub sign at JPMorgan Chase; names in 18px 800 white (JPMorgan Chase at 22px); details in 15px Signage Mist. The CardCata branch leaves the work line at 2026 and drops to its own station.
- **Motion:** on load each segment draws in sequence (0.7s each, staggered), then stations arrive with a small pop; the phone route list draws the same way, rail by rail. Every station label is a link to its section, and its focus ring outlines the whole stop.
- **Phone route list:** newest first; each trunk segment takes the colour of the older station it leads down to, as on the drawn map, except that the green work line runs from WO 03 on to the CardCata junction and the trunk turns blue below it; CardCata hangs off that green stretch on an orange stub.

### Next-stop bar
- **Style:** a navy bar fixed to the top once the sign scrolls away, like a train's next-stop display: wordmark, the current station's number with "Now" and "Next", the route's station numbers, and an Email me pill.
- **Behaviour:** slides in over 0.35s; it is inert and off-screen while the sign is visible. It arrives once less than 72px of the sign remains, so a jump that leaves a sliver of sign still brings it in. Past the last station (skills key and contact) it keeps the last stop lit with "Next Get in touch".

## Do's and Don'ts

### Do:
- **Do** add a new job as a new station in `app/content.ts`, with its line by kind (work, education, product), the next stop number on that line, and a three-letter code if it is an employer.
- **Do** keep the career map honest to time: stations appear in the order they happened.
- **Do** use weight 800 for emphasis inside facts, as the existing results do.
- **Do** keep every animation behind `prefers-reduced-motion: no-preference`, with content visible at rest.

### Don't:
- **Don't** give CardCata more room than the current employer; it is one station on a branch.
- **Don't** set white text on a line colour; the colour frames, the lettering stays ink on white.
- **Don't** go back to round single-letter bullets; that is New York subway symbology, and this page speaks JR.
- **Don't** add cards, gradients, glass panels, eyebrow labels above headings, or monospace.
- **Don't** introduce a fourth line colour or reuse a line colour for decoration.
- **Don't** add a seventh text size.
