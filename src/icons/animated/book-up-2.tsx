import type { SVGProps } from 'react'

export interface BookUp2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud. While it is up it shrinks a little (stroke-width kept at 2), so the
// raised corner stays in the frame.
// Sent up and out: after the thud the chevrons climb like an escalator, twice. Each time the top one rises out
// through the gap in the cover and shrinks away, the lower one steps up into its place and a fresh one grows
// out of the shaft below. After two climbs each chevron is back in its own slot.
const css = `
.la-book-up-2__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-up-2__hi { transform-box: view-box; transform-origin: 12px 2px; }
.la-book-up-2__lo { transform-box: view-box; transform-origin: 12px 7px; }
.la-book-up-2:hover .la-book-up-2__body, .la-book-up-2.la-on .la-book-up-2__body { animation: la-book-up-2-tip 1.2s both; }
.la-book-up-2:hover .la-book-up-2__hi, .la-book-up-2.la-on .la-book-up-2__hi { animation: la-book-up-2-hi 1.2s both; }
.la-book-up-2:hover .la-book-up-2__lo, .la-book-up-2.la-on .la-book-up-2__lo { animation: la-book-up-2-lo 1.2s both; }
@keyframes la-book-up-2-tip {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  25% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  30.83% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.5%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-up-2-hi {
  0%, 40% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  48% { transform: translateY(-1.6px) scale(.2); opacity: 1; animation-timing-function: linear; }
  50% { transform: translateY(-1.8px) scale(.1); opacity: 0; animation-timing-function: steps(1, end); }
  51% { transform: translateY(5px) scale(0); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61%, 66% { transform: translateY(5px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  78%, 100% { transform: none; opacity: 1; }
}
@keyframes la-book-up-2-lo {
  0%, 43% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  55%, 65% { transform: translateY(-5px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  73% { transform: translateY(-6.6px) scale(.2); opacity: 1; animation-timing-function: linear; }
  75% { transform: translateY(-6.8px) scale(.1); opacity: 0; animation-timing-function: steps(1, end); }
  76% { transform: scale(0); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86%, 100% { transform: none; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-book-up-2 .la-book-up-2__body, .la-book-up-2 .la-book-up-2__hi, .la-book-up-2 .la-book-up-2__lo { animation: none !important; } }
`

export function BookUp2Icon({ size = 24, animate, className, ...props }: BookUp2IconProps) {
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
      className={`la-book-up-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-up-2__body">
        <path d="M18 2h1a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2" />
        <path d="M12 13V7" />
        <path className="la-book-up-2__lo" d="m9 10 3-3 3 3" />
        <path className="la-book-up-2__hi" d="m9 5 3-3 3 3" />
      </g>
    </svg>
  )
}

export default BookUp2Icon
