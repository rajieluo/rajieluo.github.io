---
name: Roger Luo portfolio
description: A career drawn as a transit line, set in station-signage navy and white.
colors:
  signage-navy: "#14212e"
  signage-mist: "#c3ccd6"
  map-white: "#ffffff"
  platform-tint: "#f1f4f6"
  ink: "#121619"
  ink-secondary: "#4a525c"
  work-line: "#0f7b4d"
  education-line: "#1f4fbf"
  product-line: "#c2410c"
  work-line-lit: "#22b573"
  education-line-lit: "#5b8cff"
  product-line-lit: "#ff7a3d"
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
  chip: "4px"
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
    backgroundColor: "#dfe6ec"
  button-outline:
    textColor: "{colors.map-white}"
    rounded: "{rounded.pill}"
    height: "52px"
    padding: "4px 24px 0"
  route-bullet-work:
    backgroundColor: "{colors.work-line}"
    textColor: "{colors.map-white}"
    rounded: "{rounded.pill}"
    size: "44px"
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

The page reads like a transit system's wayfinding. A navy station sign opens it, the career is drawn as a line with stations, and every section below is a stop on a rail that runs down the left edge. The metaphor carries structure, not decoration: stations are real employers and schools, the line colours mean work, education and product, and the navigation is a set of route bullets.

Density is calm and confident. Type does most of the work in one face, Overpass, whose highway-sign lineage suits the wayfinding world. Colour arrives as whole fields (the navy sign, the tinted skills key, the navy close) and as the three line colours; everything else is white ground and near-black ink.

**Key Characteristics:**
- Navy signage bands open and close the page; white map ground between them.
- Three line colours with fixed meanings: green is work, blue is education, orange is the CardCata branch.
- Round single-letter route bullets as navigation: on the sign, beside every station heading, in the skills key and in the next-stop bar.
- A thick vertical rail with a white station ring at each section's heading.
- One typeface, six sizes, heavy weights for names, regular for running text.

## Colors

A signage palette: one deep navy, white, a cool tint, and three line colours that each mean one thing.

### Primary
- **Signage Navy** (#14212e): the station sign, the closing contact band, the next-stop bar and the browser theme colour. White type sits on it.

### Line colours (on white)
- **Work Line Green** (#0f7b4d): JPMorgan Chase, SBB Research Group and Amazon rails, fact rings and route bullets.
- **Education Line Blue** (#1f4fbf): the education rail and bullet.
- **Product Line Orange** (#c2410c): the CardCata branch only.

### Line colours lit (on navy)
- **Lit Green** (#22b573), **Lit Blue** (#5b8cff), **Lit Orange** (#ff7a3d): the same three lines brightened so they read on the navy sign, in the drawn map and the phone route list. Lit Orange is also the focus ring on navy and the email underline; on white the focus ring uses the base orange (#c2410c) so it passes 3:1.

### Neutral
- **Map White** (#ffffff): page ground and station-ring fill.
- **Platform Tint** (#f1f4f6): the skills key band.
- **Ink** (#121619): headings and running text.
- **Ink Secondary** (#4a525c): meta lines, captions and the skills intro.
- **Signage Mist** (#c3ccd6): secondary text on navy.

### Named Rules
**The One Meaning Rule.** Each line colour means one thing everywhere: green is work, blue is education, orange is CardCata. Never use a line colour for decoration, emphasis or a new category; the skills key marks groups with the route bullets of the stops where they were used, not with colours of their own.

**The Lit Pair Rule.** On navy, use the lit variant of a line colour; on white, the base variant. The base orange is darkened (#c2410c) so white bullet letters on it pass contrast.

## Typography

**Display Font:** Overpass (with system-ui)
**Body Font:** Overpass (with system-ui)

**Character:** One grotesque from the highway-signage tradition: heavy and compact for names and station headings, open and even for reading.

### Hierarchy
- **Display** (800, clamp(56px, 8.4vw, 116px), 0.92): Roger's name on the sign only.
- **Headline** (800, clamp(36px, 4vw, 56px), 1.02): station names and section headings. The closing email address uses the headline size on desktop and shrinks with the screen on phones (clamp(24px, 6.2vw, 56px)) so it never breaks mid-address.
- **Title** (800, clamp(24px, 2.2vw, 28px), 1.15): small stops (Amazon), school names, the "Get in touch" heading.
- **Lead** (400, clamp(20px, 1.6vw, 22px), 1.45): the sign's lead line, station summaries, skills-key group names (800).
- **Body** (400, 18px, 1.55): facts, meta lines and running text; facts held to 62ch.
- **Label** (600, 15px): transfer chips, captions, map details, footer.

### Named Rules
**The Six Sizes Rule.** The page uses display, headline, title, lead, body and label and nothing between them. Emphasis inside a sentence is weight 800, never a new size or colour.

## Layout

A single centred container (1240px max, clamp(20px, 4vw, 56px) gutters). Each station section is a two-column grid: a 72px rail column (40px on phones) and the body. Inside the body, facts and the "Built with" transfers sit in an auto-fit grid (min 360px) that stacks on narrow screens. Stations are separated by clamp(96px, 10vw, 140px); the skills key and the close are full-width bands.

The career map is drawn as an SVG on a 1200 by 270 coordinate field. Between 901 and 1080px its labels are set larger so they still read once scaled; at 900px and below it becomes a vertical route list that keeps CardCata as a branch off the green trunk. The next-stop bar hides its route bullets at 900px and below, and its wordmark and "Next" text at 760px and below. On stacked layouts the CardCata screenshot shrinks to 168px beside its caption so that stop never outweighs JPMorgan Chase's.

## Elevation & Depth

Flat by default. Depth comes from field changes (navy, white, tint) and from the rail running behind the station rings. The one shadow is on the next-stop bar while it is shown (`0 6px 20px rgb(20 33 46 / 0.18)`), because it truly floats over the page.

### Named Rules
**The Only Float Rule.** Only the fixed next-stop bar casts a shadow. Nothing at rest is lifted.

## Shapes

Circles and capsules from transit maps: round route bullets, round station rings, pill buttons, rounded line caps. Transfer chips are near-square signage plates (4px), the CardCata screenshot is rounded like a phone screen (14px) and cropped to 4:3. The rail is a flat 12px bar (8px on phones) that ends in a 40 by 12px terminus bar under the last station.

## Components

### Buttons
- **Shape:** full pill (999px), 52px tall.
- **Light:** white on navy with navy text; hover #dfe6ec; press scales to 0.97.
- **Outline:** a 2px white inset ring with white text; hover fills white with navy text.
- **Focus:** a 3px outline, 3px offset, following the shape: Lit Orange on navy, base orange on white.

### Route bullets
- **Style:** 44px circle (32px in the next-stop bar), line colour fill, white letter in 800.
- **Placement:** on the sign, before each station heading (44px, 36px on small stops and phones), linked in the skills key (32px) and in the next-stop bar (32px).
- **States:** hover scales to 1.08; in the next-stop bar the current stop gets a white ring and the others have their fill mixed 55% with navy, while the letter stays white.

### Transfer chips
- **Style:** small signage plates: Signage Navy fill, white Overpass 600 at 15px, 4px corners. Listed under "Built with" at each station.

### Station rail
- **Style:** a 12px vertical bar in the line colour with a white ring (8px border, 10px for the current employer) at the heading; the last rail ends in a terminus bar.
- **Alignment:** the ring and the heading's route bullet are both centred on the heading's first line (`--lh`, the first-line height), so they stay level when a station name wraps.
- **Motion:** on entry the rail draws down from the top and the ring pops in, then the heading, meta, summary and facts rise 24px in order, 80ms apart.

### Career map (signature)
- **Style:** 12px lines with round caps and joins; station rings filled navy; names in 18px 800 white (JPMorgan Chase at 22px); details in 15px Signage Mist.
- **Motion:** on load each segment draws in sequence (0.7s each, staggered), then stations arrive with a small pop; the phone route list draws the same way, rail by rail. Every station label is a link to its section, and its focus ring outlines the whole stop.

### Next-stop bar
- **Style:** a navy bar fixed to the top once the sign scrolls away: wordmark, the current station's bullet with "Now" and "Next", route bullets, and an Email me pill.
- **Behaviour:** slides in over 0.35s; it is inert and off-screen while the sign is visible.

## Do's and Don'ts

### Do:
- **Do** add a new job as a new station in `app/content.ts`, with its line colour by kind (work, education, product).
- **Do** keep the career map honest to time: stations appear in the order they happened.
- **Do** use weight 800 for emphasis inside facts, as the existing results do.
- **Do** keep every animation behind `prefers-reduced-motion: no-preference`, with content visible at rest.

### Don't:
- **Don't** give CardCata more room than the current employer; it is one station on a branch.
- **Don't** add cards, gradients, glass panels, eyebrow labels above headings, or monospace.
- **Don't** introduce a fourth line colour or reuse a line colour for decoration.
- **Don't** add a seventh type size.
