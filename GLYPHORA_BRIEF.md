<USER_REQUEST>
# Glyphora â€” project brief for the build agent

Read this whole file before writing any code. Follow it exactly. Where it says
"open question", do not invent an answer: use a clearly marked placeholder
such as [YOUR EMAIL] and list what you left open when you finish.

## 1. The company

Glyphora is a new technology company with a global, not local, identity. The
owner is not a programmer, has no budget yet, and wants everything built with
free tools and as simply as possible. The company will grow section by section:
each section is a separate division under the one brand.

Owner's stated ideas for sections:
- Pixel Rig (details not given yet; the owner will explain later; open question)
- A data center / hosting business (a later stage, needs income first)
- Courses
- Games

Starting sections proposed so far (simple, near-zero cost to begin):
1. Courses: short video courses on tech skills
2. Games: small 2D mobile or browser games
3. Web Design: simple websites for small businesses

The final list of starting sections is not confirmed by the owner. Treat these
three as the first cards on the site and make adding a card easy.

## 2. The name

"Glyphora" is an invented brand name. "Glyph" comes from a Greek root for
carving and is used today for a symbol on a screen. The "-ora" ending is just a
sound that makes it feel like a company. Do not claim a fake meaning or history
anywhere on the site.

Web searches found no company named exactly Glyphora, but search coverage is
limited. Domain, social handles and trademark are NOT checked yet (open question).

## 3. Visual identity (use this everywhere)

The owner rejected the common tech palette (navy, cyan, purple, lime) because
it looks like every other tech brand. The identity below was approved.

Colors:
| Name | Hex | Use |
|---|---|---|
| Glyph Crimson | #D1006E | Primary brand color, large headings, big buttons, the logo ring |
| Parchment | #F5E6CC | Main page background |
| Seed Ink | #1B0B12 | All body text, the logo dot, dark sections |
| Deep Plum (surface) | #2A1420 | Cards on dark sections |
| Plum Line | #5A3346 | Borders on dark sections |
| Crimson Text | #B00060 | Use instead of Glyph Crimson for SMALL crimson text on Parchment |

Contrast rules (checked by hand, please re-check with a tool):
- Glyph Crimson on Parchment, or Parchment on Glyph Crimson, is only about 4.3:1.
  That is fine for large headings (24px+) and big buttons, but too weak for small text.
- For body text on Parchment use Seed Ink (very high contrast).
- For small crimson text on Parchment use #B00060 (about 5.7:1).
- Never put small text on a crimson background.
- Do not use navy, cyan, purple, lime or any gradient wash. Keep it flat and bold.

Fonts (both free on Google Fonts):
- Headings and the wordmark: Syne, weight 700 or 800.
- Body text: a clean readable sans-serif. Suggested: Inter (suggestion only, not decided).

## 4. The logo

Concept: "the open ring". A crimson ring with a gap, and a small dark dot sitting
in the gap. The ring stays open because the company keeps adding new sections;
each new section can be another dot.

The wordmark is the word "glyphora" in lowercase, Syne ExtraBold.

Exact SVG (keep these numbers, do not redraw it):

```svg
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Glyphora">
  <circle cx="100" cy="100" r="70" fill="none" stroke="#D1006E" stroke-width="26" stroke-dasharray="330 110"/>
  <circle cx="149.5" cy="50.5" r="17" fill="#1B0B12"/>
</svg>
```

The ring starts at the 3 o'clock position and runs clockwise, so the gap is the
top-right quarter and the dot sits inside it. The ring ends are flat (no rounded caps).

Approved color versions:
- On Parchment: ring #D1006E, dot #1B0B12 (default)
- On Glyph Crimson: ring #F5E6CC, dot #1B0B12
- On Seed Ink: ring #D1006E, dot #F5E6CC

Also make a favicon and app icon from the mark alone (no text), on a #1B0B12
rounded square, with a #D1006E ring and a #F5E6CC dot.

## 5. What to build, in this order

### Step 1: One-page website (build this first)
Use plain HTML, CSS and a little JavaScript so it can be hosted free on
GitHub Pages or Cloudflare Pages. No paid services, no required backend.

Sections of the page:
1. Hero: the open-ring mark, "glyphora", one short line of text (placeholder:
   [YOUR SLOGAN]), and one button
2. Divisions: one card each for Courses, Games and Web Design, plus a "Coming
   soon" card for Pixel Rig and one for a future cloud/data center division
3. About: a short honest description of the company (use section 1 of this file;
   no invented history, numbers or team)
4. Contact: a simple contact form or a mailto link with [YOUR EMAIL]

Requirements:
- Works well on a phone first, then desktop; no sideways scrolling
- Fast: no heavy libraries; at most the two fonts above
- Accessible: real buttons and links, labelled form fields, alt text, visible keyboard focus
- Page title, description and a social share image using the mark
- Leave no lorem ipsum. No fake testimonials, statistics, prices or logos of other companies.

### Step 2: Web app (later, after the site is live)
Build a web app (installable from the browser as a PWA), not a store app.
Free plans of the common no-code app builders cannot publish to Google Play or
the App Store, so a web app is the free route. What the app should do is an
open question: ask the owner before starting it.

## 6. Open questions (ask the owner, do not guess)
- Pixel Rig: what is it?
- Slogan, contact email, social handles, domain name
- What the first course and first game will be
- Languages for the site (English only at first, or English plus Arabic)
- What the app should do and who it is for
- Whether to keep the three starting divisions or change them

## 7. First message to give the agent

> Read GLYPHORA_BRIEF.md fully. Then build Step 1, the one-page website, using
> only the colors, fonts and logo SVG in the brief. Show me a plan first, then
> build it. List every placeholder you left and every question you need answered.

</USER_REQUEST>
<ADDITIONAL_METADATA>
The current local time is: 2026-10-24T21:42:57+03:00.
</ADDITIONAL_METADATA>
<USER_SETTINGS_CHANGE>
The user changed setting `Model Selection` from None to Gemini 3.8 Flash (High). No need to comment on this change if the user doesn't ask about it. If reporting what model you are, please use a human readable name instead of the exact string.
</USER_SETTINGS_CHANGE>
