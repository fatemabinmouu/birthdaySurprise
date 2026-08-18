/* ══════════════════════════════════════════════════════════════════════════
   ✎  EDIT EVERYTHING HERE
   ──────────────────────────────────────────────────────────────────────────
   This is the only file you need to touch. Every name, date, line of the
   letter, photograph and caption lives below.

   ⚠  TWO THINGS STILL NEED YOU:

      1.  counter.date   — your wedding day. It's a guess right now, and
                           it's the one number on the page that can be
                           factually wrong. Search for "⚠" below.

      2.  photos         — drop your files into  public/photos/  and set
                           src: '/photos/your-file.jpg'  on each item.
                           Until then each frame shows a composed
                           placeholder rather than a broken image.

   Everything else is written and ready to send.

   The letter and the reasons are written in your voice, kept true and
   non-specific — no invented trips, no invented dates. Swap any line for
   your own memory and the rhythm still works. Your words will always beat
   mine; these are here so the page is never empty.

   Music is optional:  drop an mp3 in  public/audio/  and point music.src
   at it. Leave it and the button quietly removes itself.
   ══════════════════════════════════════════════════════════════════════════ */

export const config = {
  /* ── Who this is for, and who it's from ──────────────────────────────── */
  recipient: 'Mou',
  sender: 'Md Rayhan',
  senderRole: 'Your hubby', // the small line under the signature

  /* Her birthday, 'YYYY-MM-DD'. Printed small beside the candle (day and
     month only) and as the colophon at the very bottom of the page. Update
     the year each year and the whole page follows. */
  birthday: '2026-09-12',

  /* ── 1. LANDING — the envelope ────────────────────────────────────────
     `monogram` is the letter pressed into the wax seal. The seal cracks in
     half when she taps, so `prompt` says what's about to happen. */
  envelope: {
    monogram: 'M',
    prompt: 'Tap to break the seal',
    // The two lines of the title. Keep line 2 short — it's set very large.
    titleLine1: 'Happy Birthday,',
    titleLine2: 'Mou',
    // Small line beneath the title. Put her age here if you'd like —
    // something like 'Thirty looks extraordinarily good on you.'
    subtitle: 'One more year of you, which is the only present I need.',
    scrollCue: 'Scroll',
  },

  /* ── 2. THE LETTER ────────────────────────────────────────────────────
     Written as an array of LINES, not paragraphs — that's what lets the
     words arrive a few at a time as she scrolls.

     • One sentence or clause per line reads best.
     • An empty string ''  =  a paragraph break (adds vertical space).
     • The first character of the first line becomes the gold drop cap, so
       start line one with a real word, not a quote mark.                 */
  letter: {
    folio: 'ii. the letter',
    eyebrow: 'For your eyes only',
    heading: 'A letter I’ve been\nwriting all year',
    salutation: 'Mou,',
    lines: [
      'There’s a version of this letter I’ve written in my head about forty times this year, and every version starts the same way — with something small you did that you’ve already forgotten.',
      '',
      'You don’t know this, but I watch you when you aren’t performing for anyone. When you’re reading something on your phone and your whole face changes. When you hum without noticing. That’s my favourite version of you, and it’s the one nobody else gets to see.',
      'I think that’s what marriage turned out to be. Not the big days. The ordinary ones, on repeat, with you in them.',
      '',
      'You’re kinder than I am. You’re braver on the hard days than you give yourself any credit for. And you have a way of making a difficult thing sound manageable that I lean on far more often than I admit to you.',
      'I don’t say thank you enough. So — thank you. For staying, for choosing this, for making a home out of wherever the two of us happen to be standing.',
      '',
      'This year I want you to be a little more selfish. Ask for more. Rest more. Let me carry the heavy end of things for a while. You’ve earned a year off from worrying, and I intend to see that you get it.',
      'Happy birthday, my love.',
    ],
    closing: 'Always yours,',
  },

  /* ── 3. PHOTO GALLERY ─────────────────────────────────────────────────
     Add or remove items freely — the layout adapts to any number.
     Tapping a photograph opens it full screen.

       src     '/photos/whatever.jpg'  — leave '' for a placeholder block
       label   shown in the placeholder, ignored once src is set
       caption small italic line underneath, and in the full-screen view
       alt     describes the photo for screen readers; falls back to caption
       ratio   'portrait' | 'landscape' | 'square'                        */
  gallery: {
    folio: 'iii. the evidence',
    eyebrow: 'The photographic record',
    heading: 'Things I don’t\nwant to forget',
    hint: 'Tap any photograph.',
    items: [
      { src: '', label: '[PHOTO_1]', caption: 'You, before you noticed the camera.', ratio: 'portrait' },
      { src: '', label: '[PHOTO_2]', caption: 'Nothing special happening. That was the point.', ratio: 'landscape' },
      { src: '', label: '[PHOTO_3]', caption: 'Mid-laugh. I never get this one on purpose.', ratio: 'square' },
      { src: '', label: '[PHOTO_4]', caption: 'A morning with nowhere to be.', ratio: 'portrait' },
      { src: '', label: '[PHOTO_5]', caption: 'Dressed up, pretending you hadn’t tried.', ratio: 'landscape' },
      { src: '', label: '[PHOTO_6]', caption: 'Us. Recently. Still lucky.', ratio: 'portrait' },
    ],
  },

  /* ── 4. REASONS I LOVE YOU ────────────────────────────────────────────
     Any number of items, numbered automatically in order. Short and
     specific beats long and poetic. */
  reasons: {
    folio: 'iv. the reasons',
    eyebrow: 'An incomplete list',
    heading: 'Reasons I\nlove you',
    items: [
      'You’re kind to people who can’t do anything for you. I’ve watched you do it when nobody else was looking.',
      'You’re better than me at apologising, and you do it first, which I know costs you something.',
      'The way you say my name when you want something. I have never once managed to say no to it.',
      'On the hard days you go quiet, and then you go practical. I’ve learned more from watching that than from anything anyone has told me.',
      'You laugh at your own jokes before you’ve finished them. Every single time. It has never stopped being funny.',
      'You make a room feel like somewhere I want to stay. You’ve done it to every place we’ve lived in.',
      'You did something for me years ago that you’ve almost certainly forgotten, and I think about it more often than you’d believe.',
      'You’re my favourite person. It doesn’t need to be cleverer than that.',
    ],
    coda: 'There are more. I’m keeping some back for next year.',
  },

  /* ── 5. THE COUNT ─────────────────────────────────────────────────────
     The day you're counting from — your wedding, or the day you met.
     Format 'YYYY-MM-DD'. The number updates itself every day. */
  counter: {
    folio: 'v. the count',
    eyebrow: 'Arithmetic',
    date: '2019-11-24', // ← ⚠ CHANGE THIS. It's a placeholder date.
    label: 'days loved',
    // {date} is replaced with the date above, nicely formatted.
    caption: 'since {date} — and not one of them wasted.',
  },

  /* ── 6. THE WISH ──────────────────────────────────────────────────────
     One candle. She taps it, the flame goes out, the smoke rises, and the
     line below appears. The second surprise on the page, and the last
     thing she does before the finale. */
  wish: {
    folio: 'vi. the wish',
    eyebrow: 'One candle',
    heading: 'Make a wish',
    prompt: 'Blow it out',
    // Appears once the flame is out.
    granted: 'Whatever you just wished for — tell me, and I’ll spend the year on it.',
  },

  /* ── 7. MUSIC (optional) ──────────────────────────────────────────────
     Starts SILENT. Browsers block audio until she taps something, and
     surprising someone with sound is rude. Toggle sits bottom-right.
     Set enabled: false to remove the button entirely. */
  music: {
    enabled: true,
    src: '/audio/song.mp3',
    volume: 0.35, // 0 – 1
  },

  /* ── 8. THE FINALE ────────────────────────────────────────────────────
     Her name, as large as the screen allows, written a letter at a time,
     then your signature. `senderRole` is deliberately not repeated here —
     the letter already said it, and twice makes it a footer. */
  finale: {
    folio: 'vii. always',
    line: 'That’s the whole website. I ran out of room, not reasons.',
    name: 'Mou',
    signOff: 'All my love, always —',
    // Set to false to hide the date at the very bottom.
    dateline: true,
  },
}

export default config
