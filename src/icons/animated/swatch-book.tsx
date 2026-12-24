import { type SVGProps, useId } from 'react'

export interface SwatchBookIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Which colour? The cards fold shut on their pin, one under the other, then fan out again, and the middle one is it: its
// colour floods the card from the pin outwards and it gets a tick.
const css = `
.la-swatch-book .la-swatch-book__card, .la-swatch-book .la-swatch-book__back, .la-swatch-book .la-swatch-book__cover { transform-box: view-box; transform-origin: 7px 17px; }
.la-swatch-book .la-swatch-book__fx-hide-0, .la-swatch-book .la-swatch-book__fx-hide-1 { opacity: 0; }
.la-swatch-book .la-swatch-book__fx-flood { transform-box: view-box; transform-origin: 7px 17px; transform: scale(0); }
.la-swatch-book .la-swatch-book__fx-tick { opacity: 0; }
.la-swatch-book:hover .la-swatch-book__card, .la-swatch-book.la-on .la-swatch-book__card { animation: la-swatch-book-card 1.2s both; }
.la-swatch-book:hover .la-swatch-book__cover, .la-swatch-book.la-on .la-swatch-book__cover { animation: la-swatch-book-card 1.2s both; }
.la-swatch-book:hover .la-swatch-book__back, .la-swatch-book.la-on .la-swatch-book__back { animation: la-swatch-book-back 1.2s both; }
.la-swatch-book:hover .la-swatch-book__fx-hide-0, .la-swatch-book.la-on .la-swatch-book__fx-hide-0 { animation: la-swatch-book-fx-hide-0 1.2s both; }
.la-swatch-book:hover .la-swatch-book__fx-hide-1, .la-swatch-book.la-on .la-swatch-book__fx-hide-1 { animation: la-swatch-book-fx-hide-0 1.2s both; }
.la-swatch-book:hover .la-swatch-book__fx-flood, .la-swatch-book.la-on .la-swatch-book__fx-flood { animation: la-swatch-book-fx-flood 1.2s both; }
.la-swatch-book:hover .la-swatch-book__fx-tick, .la-swatch-book.la-on .la-swatch-book__fx-tick { animation: la-swatch-book-fx-tick 1.2s both; }
@keyframes la-swatch-book-card {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.67%, 30% { transform: rotate(-45deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-swatch-book-back {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.67%, 26.67% { transform: rotate(-90deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-swatch-book-fx-hide-0 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.83% { opacity: 1; animation-timing-function: steps(1, end); }
  58.33%, 100% { opacity: 0; }
}
@keyframes la-swatch-book-fx-flood {
  0%, 46.67% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60%, 83.33% { transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83%, 100% { transform: scale(0); }
}
@keyframes la-swatch-book-fx-tick {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; animation-timing-function: steps(1, end); }
  60.83% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70.83%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-swatch-book .la-swatch-book__card, .la-swatch-book .la-swatch-book__cover, .la-swatch-book .la-swatch-book__back, .la-swatch-book .la-swatch-book__fx-hide-0, .la-swatch-book .la-swatch-book__fx-hide-1, .la-swatch-book .la-swatch-book__fx-flood, .la-swatch-book .la-swatch-book__fx-tick { animation: none !important; } }
`

export function SwatchBookIcon({ size = 24, animate, className, ...props }: SwatchBookIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const colourId = `la-swatch-book-colour-${uid}`
  const underCardId = `la-swatch-book-underCard-${uid}`
  const underFrontId = `la-swatch-book-underFront-${uid}`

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
      className={`la-swatch-book${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={underFrontId} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path className="la-swatch-book__fx-hide-0" fill="#000" stroke="#000" d="M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z" />
        </mask>
        <mask id={underCardId} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g className="la-swatch-book__fx-hide-1">
            <path fill="#000" stroke="#000" d="M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z" />
            <path className="la-swatch-book__cover" fill="#000" stroke="#000" d="m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8 7 21 3 13Z" />
          </g>
        </mask>
        <mask id={colourId} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <circle className="la-swatch-book__fx-flood" cx="7" cy="17" r="17" fill="#fff" stroke="none" />
          <path className="la-swatch-book__fx-tick" pathLength={1} stroke="#000" strokeWidth="1.8" d="m12.2 10.5 1.9 1.9 2.9-3.9" />
        </mask>
      </defs>
      <g mask={`url(#${underCardId})`}>
        <path className="la-swatch-book__back" d="M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7" />
      </g>
      <g mask={`url(#${underFrontId})`}>
        <path className="la-swatch-book__card" d="m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8" />
      </g>
      <g mask={`url(#${colourId})`}>
        <path className="la-swatch-book__fx-flood-colour" fill="currentColor" stroke="none" d="m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L11 18.7Z" />
      </g>
      <path d="M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z" />
      <path d="M7 17h.01" />
    </svg>
  )
}

export default SwatchBookIcon
