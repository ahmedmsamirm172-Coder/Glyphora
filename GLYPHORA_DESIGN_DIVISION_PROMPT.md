# Glyphora — Design division: build prompt for the agent

## 0. How to use this file

Put this file in the project folder next to `GLYPHORA_BRIEF.md`.
Read `GLYPHORA_BRIEF.md` FIRST. It defines the brand: colors, fonts, the logo SVG
and the rules. Everything there still applies.

This file overrides the brief where they disagree:
- The FIRST division of Glyphora is **Design** (logos, banners, social media
  graphics, business cards and similar design work).
- The earlier suggestions "Courses, Games, Web Design" are cancelled. The owner
  said that list was wrong and will send the other divisions later. Show them on
  the main site only as empty "Coming soon" cards with no names (see 2).
- Working name of this division: **Glyphora Design**. Keep the name in ONE place
  (`content.json`) so it is easy to change. It is an open question.

The owner is not a programmer. The result must be easy for a beginner to edit
and publish for free.

## 1. The goal

Build a static website with two layers:
1. **The Glyphora company site** (the parent): short and calm.
2. **The Glyphora Design sub-site**: when a visitor clicks the Design card, it
   must feel like they entered a different, richer website, with its own
   header, its own navigation, its own layout and its own footer, but still
   clearly the same brand family.

## 2. Site map

```
/index.html                 Company home
/design/index.html          Design division home (the "other website")
/design/portfolio.html      Full portfolio
/design/start.html          Start a project (brief form)
/content.json               All editable text and portfolio data
/assets/...                 Images, logo SVGs, fonts if self-hosted
/README.md                  Plain-language guide for the owner
```

Company home blocks: hero with the open-ring mark; a Divisions area with one live
card (Design) and empty "Coming soon" cards; a short About text; a Contact link.

## 3. "Entering another website" experience

When the visitor clicks the Design card (or any link into /design/):
1. A crimson circle grows from the exact click point until it covers the screen
   (about 600 ms, ease-in-out).
2. The page changes while the screen is covered.
3. On the Design page the circle shrinks away toward the ring in the Design
   header, revealing the page.
Use the CSS View Transitions API where it works, and a small JavaScript
overlay as the fallback so it works in every browser. Going back to Glyphora
uses the same effect in reverse.

With `prefers-reduced-motion: reduce`, skip the animation: change pages instantly.

The Design sub-site must look like its own place:
- Its own header: the division lockup (mark, "glyphora", a thin divider, then the
  division name). Lockup spec: mark 64 px, "glyphora" in Syne 800 at 46 px,
  a 3 px divider line 46 px tall, and the division name in Inter 500 at 30 px.
  Scale the whole lockup down together for the header.
- Its own navigation: Work, Services, Process, Start a project.
- Its own rhythm: alternating dark Seed Ink sections and Parchment sections,
  large type, more motion than the parent site.
- Its own footer, with a clear "Back to Glyphora" link (ring icon + text).

## 4. Design sub-site home: blocks, in order

1. **Hero**: a headline, one line of text and a "Start a project" button.
   The ring draws itself on load, then the dot drops into the gap. Headline and
   text are placeholders until the owner approves copy: [HEADLINE], [ONE LINE].
2. **What we make**: the services as a grid of cards: Logos, Banners, Social
   media graphics, Business cards and stationery, Full brand kits. The owner may
   change this list, so read it from `content.json`.
3. **Selected work**: 3 to 6 portfolio items (see 5) and a link to the full
   portfolio.
4. **Process**: the scroll animation in section 7.
5. **What makes us different**: see section 6.
6. **Start a project**: short form (name, email, what you need, a few lines
   about the project). It must work without a paid backend: use a `mailto:`
   fallback with [YOUR EMAIL], and note in the README that a free form service
   can be connected later.
7. **Footer**.

Prices, delivery times and number of revisions are NOT decided. Do not show any.
Use `[PRICE]`, `[DELIVERY TIME]` placeholders only if a block needs them, or leave
the block out.

## 5. Portfolio

The portfolio is data-driven: one list in `content.json`, and the gallery,
filters and lightbox are generated from it. Each item has: id, title, category,
year, kind ("our own work" | "client work" | "concept"), a short description,
and image files.

Categories to start with: Logos, Banners, Social media, Stationery, Brand kits.

Honesty rules (strict):
- The company has no clients yet. NEVER invent clients, brand names, results or
  testimonials, and never label a concept as client work.
- Item 1 is real: **Glyphora brand identity (our own work)**: the logo, the
  color palette, the typography, the social profile and banner, the business
  card, and the division lockups. Build its images from the specs in
  `GLYPHORA_BRIEF.md`, or use files the owner puts in `assets/portfolio/`.
- Other items stay as clearly marked empty placeholders ("Your project could be
  here") until the owner adds real or concept pieces. Concept pieces must carry a
  visible "Concept" tag.

Gallery behavior: category filter buttons, a responsive grid, a lightbox with
keyboard support (arrow keys, Escape), and a smooth hover effect. Adding an item
must mean editing only `content.json` and dropping the image into the folder.

## 6. What makes us different (proposed angles, owner must confirm)

These are three ideas the real offer could be built on. Write the copy around
them, but mark each as [CONFIRM] in `content.json` and do not add any claim,
number or guarantee beyond these:
1. **A full identity kit, not just a logo.** Every project can come with the same
   kind of kit Glyphora has: logo rules, color use, typography, social graphics,
   stationery. The Glyphora kit is the example.
2. **A process you can see.** The drawing animation is the visual idea: you
   watch an idea turn into a mark, step by step.
3. **Built for everywhere, not one place.** Identities that look at home on any
   screen in the world, not tied to one region or one trend.

Never write: "award-winning", "years of experience", "hand-drawn", "trusted by", or
any statistic. Do not say how the designs are made unless the owner says so.

## 7. The scroll animation: paper and pen

This is the signature moment of the Design sub-site (the Process block).

Setup: a tall section (about 300 vh) with a sticky stage that stays on screen
while the visitor scrolls. Scroll progress p from 0 to 1 drives the scene:
- p 0.00 to 0.15: a sheet of paper (Parchment, thin Seed Ink border, soft shadow)
  slides up from below the screen and settles with a slight rotation of about
  -2 degrees to 0.
- p 0.15 to 0.35: a pen draws faint construction lines: a light grid and a
  circle with its center marked, in thin Seed Ink lines at low opacity.
- p 0.35 to 0.70: the pen draws the ring in Glyph Crimson, with the stroke
  growing along the path (stroke-dashoffset). The pen icon follows the tip of
  the line (use `getPointAtLength`). The ring uses the exact numbers from the
  brief: it starts at 3 o'clock, runs clockwise and leaves the top-right quarter open.
- p 0.70 to 0.80: the dot drops into the gap with a small bounce.
- p 0.80 to 1.00: the construction lines fade out, and four short step labels
  fade in beside the paper: Brief, Sketch, Refine, Deliver. These labels are a
  proposal: [CONFIRM] with the owner.

Pen: a simple pencil drawn as inline SVG (Seed Ink body, Glyph Crimson tip).
No emoji, no stock images.

Implementation notes:
- Use `requestAnimationFrame` and the section's position to compute p. CSS
  `animation-timeline` may be used only as an enhancement.
- Reverse scrolling plays the scene backwards.
- With `prefers-reduced-motion: reduce`, show the finished drawing with no motion.
- Build the scene as a reusable function so 1 or 2 more scenes can be added later
  (for example a banner being outlined, a business card being drawn).

Other motion (keep it restrained): the ring draws on first load of each page,
cards lift slightly on hover, and sections fade up once as they enter. Nothing
may block reading or hide content if JavaScript fails.

## 8. Technical rules

- Static files only: HTML, CSS and a little plain JavaScript. No build step if
  possible, no framework unless there is a clear reason you explain first.
- It must publish free on GitHub Pages or Cloudflare Pages. Use RELATIVE paths
  only so it works in a sub-folder.
- All text and portfolio data in `content.json`. The owner must never have to
  edit HTML to change words.
- Brand tokens (colors, fonts, spacing) in CSS custom properties in one place.
- Fonts: Syne and Inter from Google Fonts. Use logical CSS properties
  (margin-inline, padding-block) so Arabic and right-to-left can be added later.
- Mobile first. No sideways scrolling. The scroll animation must work on a phone.
- Fast: compress images, lazy-load below the fold, no heavy libraries.
- Accessible: real links and buttons, labelled form fields, alt text on every
  image, visible keyboard focus (3 px Glyph Crimson outline), and colors from
  the brief's contrast rules.
- Page titles, descriptions and share images for every page. Favicon from the
  mark.
- No cookies, no trackers, no external scripts other than Google Fonts.
- Write `README.md` in plain language: how to preview, how to change text, how
  to add a portfolio item, how to publish for free, and what the owner still
  has to buy (the domain).

## 9. Content rules

- No lorem ipsum. No invented clients, prices, numbers, awards or reviews.
- Anything unknown is a visible placeholder in square brackets, like [YOUR EMAIL].
- English only at first.
- Keep copy short and concrete. Do not copy the wording or layout of any other
  design studio.

## 10. Order of work (stop and show the owner after each stage)

1. Plan: the file list, the page layouts in words, anything you will do
   differently from this file and why. Wait for approval.
2. Stage 1: shared styles, company home, the click-to-enter transition.
3. Stage 2: Design sub-site home (without the scroll scene).
4. Stage 3: portfolio page, `content.json` data and the lightbox.
5. Stage 4: the paper-and-pen scroll scene.
6. Stage 5: start-a-project page, polish, accessibility pass, README.

At the end of every stage list: what you built, every placeholder you left, and
the questions you still need answered.

## 11. Open questions for the owner (ask, do not guess)

- Final name of the Design division
- Final list of services
- Slogan and the headline copy
- Which of the three "what makes us different" angles are true and approved
- Contact email, social links, domain
- Which pieces go in the portfolio (real work, concept work, or both)
- Prices, delivery times, number of revisions: show them or leave them out?

## 12. First message to the agent

> Read GLYPHORA_BRIEF.md and GLYPHORA_DESIGN_DIVISION_PROMPT.md completely.
> Do not write code yet. Give me your plan for Stage 1 to 5 in plain language,
> list your questions, and wait for my approval before building.
