/* Shared section geometry.

   Kept in one place so every section lines up against the margin rail — and
   kept as utility classes in the markup rather than a CSS class, so nothing
   ends up fighting Tailwind over specificity.

   The left margin is deliberately much wider than the right: that's the
   magazine gutter the rail and folio marks live in. Symmetrical padding is
   what makes a page feel like a template. */
export const SECTION_X =
  'pl-12 pr-6 md:pl-24 md:pr-12 lg:pl-[9rem] lg:pr-16 xl:pl-[13vw] xl:pr-[8vw]'
