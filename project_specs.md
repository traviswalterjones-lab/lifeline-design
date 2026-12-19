# Project Specs — Lifeline (John Donnelly author site)

## What the app does & who uses it
A marketing/author website for the book **_Lifeline: The Story of PEPFAR_** by
John Donnelly (HarperCollins, Oct 2026). Visitors: readers, press, event
bookers, and booksellers. Goals: pre-orders, author credibility, event RSVPs,
and contact for press/speaking/rights. Content-only — no login, no database.

## Tech stack
- **Framework:** Next.js (App Router), JavaScript/JSX.
- **Styling:** Plain CSS with design tokens in `app/globals.css` (no Tailwind in this repo).
- **Animation:** GSAP + ScrollTrigger via the shared `components/Reveal.jsx`.
- **Hosting:** Vercel. Analytics: `@vercel/analytics`.
- **Backend/DB/Auth:** none. Contact form is client-side `mailto:` only.

## Pages & flows (all public)
- `/` — home: Hero, Story, LivesLost, VideoWall, AuthorIntro, Praise, **Events (teaser)**, FinalCTA.
- `/about` — author bio.
- `/events` — full book-tour listing, grouped by month, with RSVP / "Details soon".
- `/contact` — contact details + `mailto:` form.
- Shared: `Nav` (with `variant="light"` for subpages) + `Footer`.

## Data
- Centralized in `lib/content.js` (retailers, praise quotes, `EVENTS`, etc.).
- `EVENTS`: one flat array of tour dates; the homepage shows the first three,
  `/events` groups them by month. `rsvp` is an external ticket URL or `null`
  (renders a non-clickable "Details soon").
- No persistence; nothing is written anywhere.

## Third-party services
HarperCollins + retailer links (HarperCollins, Amazon, Apple Books, B&N,
Books-A-Million, Bookshop.org), Politics & Prose and Eventbrite (RSVPs),
Vercel Analytics.

## "Done" for the Events feature
- Events teaser on the home page between Praise and FinalCTA, matching the
  supplied design.
- `/events` page matching the supplied design, linked from the nav menu.
- Responsive on mobile / tablet / desktop; no other section restyled.
- `npm run build` passes and pages render without console errors.

---

## Feature: WSJ review landing layer (homepage only)

### What it does
When someone opens `johndonnellyauthor.com` (`/`), the first screen is a white
landing page featuring the Wall Street Journal review. Scrolling pushes the
landing up; the existing newspaper-clipping checkerboard follows it up and,
exactly as today, reveals the purple promo (book + Order now) and the rest of
the site. Other pages (`/about`, `/events`, `/contact`) are unchanged.

### Layout (matches the supplied mockup)
- **No top bar:** no Order button or menu icon (the normal header appears once
  the visitor scrolls into the site).
- **Masthead:** small WSJ logo image (`public/assets/landing/wsj-logo.png`),
  11px tall, left-aligned, sitting just above the headline.
- **Headline:** "WSJ review of LIFELINE. Its conclusion:"
  in the site's Inter, large and light.
- **Clipping:** the supplied WSJ screenshot (highlighted passage), centred,
  saved as `public/assets/landing/wsj-review.png`.
- **Below (close under the clipping):** Kinfolk-style plain text links "Order the book | Read the full review" with a thin
  vertical divider (HarperCollins and the WSJ article, both new tab).
- **LIFELINE wordmark:** the site's fixed wordmark starts in the header (top
  centre) and moves down with the scroll, arriving at its usual footer spot as
  the clipping checkerboard reaches the screen; it stays there from then on.
  Done by `components/LandingBrandTrack.jsx` setting a CSS variable — the
  shared `FixedBrand2.jsx` is not edited.
- Responsive: stacks and scales down cleanly on mobile. On mobile the layer
  is only as tall as its content, and the links follow Kinfolk mobile:
  "Order book" at the left edge, "Read review" at the right, no divider (short labels).
- Gentle fade-up on load using the existing `Reveal` helper. No new libraries.

### How it's built
- New `components/Landing.jsx` (+ its styles appended to `app/globals.css`
  under a new `LANDING` heading, all classes prefixed `ld-`).
- `app/page.jsx`: render `<Landing />` first, before `Nav` and `Hero`.
- It sits in the normal page flow, so the native scroll moves it up and the
  checkerboard (Hero) comes up directly behind it — no change to `Hero.jsx`.
- No other component, page or existing style is edited.

### Data
- WSJ article URL, logo and clipping paths stored as one `WSJ_REVIEW` entry in
  `lib/content.js`. No database, nothing saved.

### "Done" looks like
- `/` opens on the landing; scrolling moves it up, then the checkerboard
  reveals the site as before.
- Looks right on mobile, tablet and desktop; other pages untouched.
- Dev server runs with no console errors; `npm run build` passes.

---

## Feature: second review in the Reviews section

- Add Jay Lefkowitz (Commentary) to `REVIEWS` in `lib/content.js`, shown first
  (before the Ratevosian review).
- `components/Reviews.jsx` shows one review at a time in the existing green
  panel; dots underneath (same style as the Media section) switch between
  them with a soft crossfade. The panel keeps the height of the longest
  quote, so nothing jumps. One review → no dots (as before).
- Done: both reviews readable and linked on desktop and mobile; no console
  errors; build passes.

---

## Feature: full-screen YouTube video after the promo

- New `components/VideoEmbed.jsx`, placed on `/` right after the Hero (purple
  promo) and before the Bush photo feature.
- Embeds https://youtu.be/ENVHvCeNojw ("Interview with President George W. Bush
  about PEPFAR") via youtube-nocookie. The player keeps 16:9 and is as large
  as fits below the sticky header; the section is exactly the player's height,
  so there are no black bands above or below. Does not autoplay.
- Video id/title in `FEATURE_VIDEO` in `lib/content.js`. The floating LIFELINE
  wordmark hides over the video.
- Direct link: `/#videogwb` (older `/#video` still works), plus short link
  `/video` (redirect in `next.config.mjs`). After load the page re-jumps once the checkerboard has
  sized itself, so the link lands on the video.
- Done: plays on desktop and mobile, no console errors, build passes.
