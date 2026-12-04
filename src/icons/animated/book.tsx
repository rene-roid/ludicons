import { useId, type SVGProps } from 'react'

export interface BookIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumbed through: a thumb peels the cover's bottom-right corner up as the book tips toward it, the corner
// flicks as the pages riffle past, then slaps flat and the book rocks back level.
// The fold is a flap that grows from the corner (scale s about 20,17, stroke-width 2/s so it keeps its weight) while a mask cuts the
// corner off along the same fold line (cut line x + y = 39 − 9s for flap scale s), on the same keyframe stops.
const css = `
.la-book__body { transform-box: view-box; transform-origin: 12px 12px; }
.la-book__fx-flap { opacity: 0; }
.la-book__fx-flap-fold { transform-box: view-box; transform-origin: 20px 17px; }
.la-book__cut { transform-box: view-box; transform-origin: 0 0; }
.la-book:hover .la-book__body, .la-book.la-on .la-book__body { animation: la-book-tip 1s both; }
.la-book:hover .la-book__fx-flap, .la-book.la-on .la-book__fx-flap { animation: la-book-show 1s linear both; }
.la-book:hover .la-book__fx-flap-fold, .la-book.la-on .la-book__fx-flap-fold { animation: la-book-flap 1s both; }
.la-book:hover .la-book__cut, .la-book.la-on .la-book__cut { animation: la-book-cut 1s both; }
@keyframes la-book-tip {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  22%, 54% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62% { transform: rotate(2.5deg); animation-timing-function: ease-in-out; }
  72% { transform: rotate(-1.2deg); animation-timing-function: ease-in-out; }
  83% { transform: rotate(.5deg); animation-timing-function: ease-in-out; }
  93%, 100% { transform: none; }
}
@keyframes la-book-show {
  0%, 3% { opacity: 0; }
  3.1%, 59% { opacity: 1; }
  59.1%, 100% { opacity: 0; }
}
@keyframes la-book-flap {
  0% { transform: scale(.5); stroke-width: 4px; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  22% { transform: none; stroke-width: 2px; animation-timing-function: ease-in-out; }
  30% { transform: scale(.75); stroke-width: 2.67px; animation-timing-function: ease-in-out; }
  38% { transform: none; stroke-width: 2px; animation-timing-function: ease-in-out; }
  46% { transform: scale(.78); stroke-width: 2.56px; animation-timing-function: ease-in-out; }
  54% { transform: none; stroke-width: 2px; animation-timing-function: ease-in; }
  59%, 100% { transform: scale(.8); stroke-width: 2.5px; }
}
@keyframes la-book-cut {
  0%, 3% { transform: none; }
  3.1% { transform: translateX(-5.85px); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  22% { transform: translateX(-9px); animation-timing-function: ease-in-out; }
  30% { transform: translateX(-6.75px); animation-timing-function: ease-in-out; }
  38% { transform: translateX(-9px); animation-timing-function: ease-in-out; }
  46% { transform: translateX(-7.02px); animation-timing-function: ease-in-out; }
  54% { transform: translateX(-9px); animation-timing-function: ease-in; }
  59% { transform: translateX(-7.2px); }
  59.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book .la-book__body, .la-book .la-book__fx-flap, .la-book .la-book__fx-flap-fold, .la-book .la-book__cut { animation: none !important; } }
`

export function BookIcon({ size = 24, animate, className, ...props }: BookIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cutId = `la-book-cut-${uid}`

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
      className={`la-book${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
          <path className="la-book__cut" d="M21 18H40V-1z" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-book__body">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" mask={`url(#${cutId})`} />
        {/* the peeled corner: crease plus the curled-up flap, drawn at full size and scaled from the corner */}
        <g className="la-book__fx-flap">
          <g className="la-book__fx-flap-fold">
            <path className="la-book__fx-flap-crease" d="M13 17 20 10" />
            <path className="la-book__fx-flap-curl" d="M13 17Q12.5 11.2 13.5 10.5 14.2 9.5 20 10" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookIcon
