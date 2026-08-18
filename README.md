# For Mou

A single-page birthday letter. Scroll-based, mobile-first, built to be opened
on a phone.

---

## Running it

You need Node.js 18 or newer. **It isn't installed on this machine yet** — get
the LTS installer from [nodejs.org](https://nodejs.org), run it, then close and
reopen your terminal.

Check it worked:

```bash
node --version
```

Then, from this folder:

```bash
npm install
```

```bash
npm run dev
```

Vite prints two addresses. The `Local:` one opens on this computer. The
`Network:` one (something like `http://192.168.1.x:5173`) opens on your phone,
as long as it's on the same Wi-Fi — that's the one to test with, since that's
how she'll see it.

---

## Personalising it

**Everything you need to edit is in one file: [`src/config.js`](src/config.js).**

Names, dates, every line of the letter, the photo captions, the reasons, the
sign-off. It's commented throughout, and all placeholder copy is wrapped in
`[SQUARE BRACKETS]` — search the file for `[` to find everything still to
replace.

Three things need real content before you send it:

1. **The letter** — `letter.lines`. Written as an array of short lines rather
   than paragraphs; that's what lets each one fade up on its own. An empty
   string `''` is a paragraph break.
2. **The date** — `counter.date`. Set to your wedding day (or the day you met).
   The count updates itself daily.
3. **Your name** — `sender`, and `finale.signature`.

Photos go in `public/photos/`, music in `public/audio/`. Each folder has a
README with the specifics.

---

## How it's put together

```
src/
  config.js              ← all editable content
  App.jsx                  section order, scroll lock
  index.css                design tokens, paper texture, envelope
  components/
    Envelope.jsx           1 · landing, open sequence
    Letter.jsx             2 · the letter
    Gallery.jsx            3 · photographs
    PhotoFrame.jsx             one framed photo
    Reasons.jsx            4 · reasons
    Counter.jsx            5 · the count
    MusicToggle.jsx        6 · music
    Finale.jsx             7 · her name, signature
    Folio.jsx                  section label
    Flourish.jsx               the self-drawing ink stroke
    Petals.jsx                 one-time petal fall
  hooks/
    useSmoothScroll.js     Lenis + GSAP ScrollTrigger
    useReveal.js           scroll reveals, parallax
    useReducedMotion.js
  lib/dates.js             day/year arithmetic
```

React · Vite · Tailwind v4 · Framer Motion · GSAP ScrollTrigger · Lenis.

### Design notes

- **Palette** — warm stationery. `#F7F1EC` paper, `#EBD9D1` blush,
  `#C08A82` clay-rose, `#A8834B` antique brass, `#2A2422` warm brown-black
  ink. No gradients anywhere.
- **Type** — Fraunces for display (its `SOFT` and `WONK` variable axes are
  dialled in, which is why it doesn't read as stock Playfair), Cormorant
  Garamond italic strictly for captions and marginalia, DM Sans for body.
- **Structure** — it's a letter, so it's paginated like one: roman-numeral
  folio marks, a hairline margin rail, a real drop cap.
- **The ink stroke** — appears exactly three times: the wax seal you break,
  a flourish under the letter's closing, and the same flourish enlarged as
  the signature at the finale. Once each, at the three beats that matter.
- Petals fall once, on opening, and never again.
- Everything respects `prefers-reduced-motion`: no smooth-scroll hijacking,
  no petals, no parallax, no drawing — the letter just reads.

---

## Publishing it

```bash
npm run build
```

That writes a `dist/` folder of plain static files. Drag it onto
[Netlify Drop](https://app.netlify.com/drop) or run `npx vercel` — either
gives you a link to text her. No server needed.
