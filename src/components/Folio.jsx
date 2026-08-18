/* Folio mark — the small structural label at the head of each section.
   Roman numerals, because this is a letter with pages, not a dashboard. */

export default function Folio({ mark, eyebrow }) {
  return (
    <div data-reveal className="mb-10 flex items-baseline gap-4 md:mb-14">
      <span className="t-folio">{mark}</span>
      <span aria-hidden className="hairline w-8 shrink-0 md:w-14" />
      {eyebrow ? <span className="t-caption text-sm">{eyebrow}</span> : null}
    </div>
  )
}
