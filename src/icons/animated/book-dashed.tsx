import { type SVGProps, useId } from 'react'

export interface BookDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The book stays shut and its cover tells the story, dipping under every knock (shared by the closed books). Made
// real: the dashes stretch along the outline until they join, and the placeholder turns into a finished book with a
// star on its cover, before it fades back into dashes.
const css = `
.la-book-dashed .la-book-dashed__fx-ink, .la-book-dashed .la-book-dashed__fx-outline, .la-book-dashed .la-book-dashed__fx-star { opacity: 0; }
.la-book-dashed .la-book-dashed__fx-star { transform-box: view-box; transform-origin: 12px 9.5px; }
.la-book-dashed:hover .la-book-dashed__dip, .la-book-dashed.la-on .la-book-dashed__dip { animation: la-book-dashed-dip 1.2s both; }
.la-book-dashed:hover .la-book-dashed__dashes, .la-book-dashed.la-on .la-book-dashed__dashes { animation: la-book-dashed-dashes 1.2s both; }
.la-book-dashed:hover .la-book-dashed__fx-outline, .la-book-dashed.la-on .la-book-dashed__fx-outline { animation: la-book-dashed-outline 1.2s both; }
.la-book-dashed:hover .la-book-dashed__fx-ink, .la-book-dashed.la-on .la-book-dashed__fx-ink { animation: la-book-dashed-ink 1.2s both; }
.la-book-dashed:hover .la-book-dashed__fx-star, .la-book-dashed.la-on .la-book-dashed__fx-star { animation: la-book-dashed-star 1.2s both; }
@keyframes la-book-dashed-dip {
  0%, 27.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.25% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.33%, 100% { transform: none; }
}
@keyframes la-book-dashed-dashes {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.5% { opacity: 0; animation-timing-function: steps(1, end); }
  99.17%, 100% { opacity: 1; }
}
@keyframes la-book-dashed-outline {
  0% { opacity: 0; stroke-dasharray: 5.5 4 1.5 4 5.43 4 1.5 4 4.57 4 1.5 4 3 4 3.07 4 1.5 4 10.85 4 1.5 4 2.5 6; animation-timing-function: steps(1, end); }
  0.5% { opacity: 1; stroke-dasharray: 5.5 4 1.5 4 5.43 4 1.5 4 4.57 4 1.5 4 3 4 3.07 4 1.5 4 10.85 4 1.5 4 2.5 6; animation-timing-function: cubic-bezier(.55, 0, .4, 1); }
  25.83%, 73.33% { opacity: 1; stroke-dasharray: 9.5 0 5.5 0 9.43 0 5.5 0 8.57 0 5.5 0 7 0 7.07 0 5.5 0 14.85 0 5.5 0 8.5 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17% { opacity: 1; stroke-dasharray: 5.5 4 1.5 4 5.43 4 1.5 4 4.57 4 1.5 4 3 4 3.07 4 1.5 4 10.85 4 1.5 4 2.5 6; animation-timing-function: steps(1, end); }
  99.17%, 100% { opacity: 0; stroke-dasharray: 5.5 4 1.5 4 5.43 4 1.5 4 4.57 4 1.5 4 3 4 3.07 4 1.5 4 10.85 4 1.5 4 2.5 6; }
}
@keyframes la-book-dashed-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27.5% { opacity: 1; animation-timing-function: steps(1, end); }
  70.83%, 100% { opacity: 0; }
}
@keyframes la-book-dashed-star {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  31.67% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45%, 61.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  70.83%, 100% { opacity: 0; transform: scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-book-dashed .la-book-dashed__dip, .la-book-dashed .la-book-dashed__dashes, .la-book-dashed .la-book-dashed__fx-outline, .la-book-dashed .la-book-dashed__fx-ink, .la-book-dashed .la-book-dashed__fx-star { animation: none !important; } }
`

export function BookDashedIcon({ size = 24, animate, className, ...props }: BookDashedIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cutId = `la-book-dashed-cut-${uid}`

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`la-book-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-book-dashed__fx-star" fill="#000" stroke="none" d="m12 4.3 1.6 3.5 3.8.4-2.8 2.6.8 3.8-3.4-1.9-3.4 1.9.8-3.8-2.8-2.6 3.8-.4z" />
        </mask>
      </defs>
      <g className="la-book-dashed__dip">
        <g className="la-book-dashed__dashes">
          <path d="M12 17h1.5" />
          <path d="M12 22h1.5" />
          <path d="M12 2h1.5" />
          <path d="M17.5 22H19a1 1 0 0 0 1-1" />
          <path d="M17.5 2H19a1 1 0 0 1 1 1v1.5" />
          <path d="M20 14v3h-2.5" />
          <path d="M20 8.5V10" />
          <path d="M4 10V8.5" />
          <path d="M4 19.5V14" />
          <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H8" />
          <path d="M8 22H6.5a1 1 0 0 1 0-5H8" />
        </g>
        <g mask={`url(#${cutId})`}>
          <path className="la-book-dashed__fx-ink" fill="currentColor" stroke="none" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v15H4z" />
        </g>
        <path className="la-book-dashed__fx-outline" d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      </g>
    </svg>
  )
}

export default BookDashedIcon
