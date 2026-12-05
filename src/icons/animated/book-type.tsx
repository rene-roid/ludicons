import type { SVGProps } from 'react'

export interface BookTypeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud. While it is up it shrinks a little (stroke-width kept at 2), so the
// raised corner stays in the frame.
// Letterpress: after the thud the T is lifted off the cover like a piece of metal type, held over it, and
// pressed back in hard, squashing flat as it bites into the cover; the book gives under the press. The
// letter keeps its 2px line weight while lifted.
const css = `
.la-book-type__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-type__type { transform-box: fill-box; transform-origin: center; }
.la-book-type:hover .la-book-type__press, .la-book-type.la-on .la-book-type__press { animation: la-book-type-dent 1.1s both; }
.la-book-type:hover .la-book-type__body, .la-book-type.la-on .la-book-type__body { animation: la-book-type-tip 1.1s both; }
.la-book-type:hover .la-book-type__type, .la-book-type.la-on .la-book-type__type { animation: la-book-type-letter 1.1s both; }
@keyframes la-book-type-tip {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  27.27% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  33.64% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.91%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-type-letter {
  0%, 43% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { transform: translate(-.3px, -.4px) scale(1.22) rotate(-5deg); stroke-width: 1.64px; animation-timing-function: ease-in-out; }
  65% { transform: translate(-.3px, -.5px) scale(1.24) rotate(-6deg); stroke-width: 1.61px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71% { transform: scale(1.14, .76); stroke-width: 2px; animation-timing-function: ease-in-out; }
  77% { transform: scale(1.12, .8); stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  92%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-type-dent {
  0%, 70% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-type .la-book-type__press, .la-book-type .la-book-type__body, .la-book-type .la-book-type__type { animation: none !important; } }
`

export function BookTypeIcon({ size = 24, animate, className, ...props }: BookTypeIconProps) {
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
      className={`la-book-type${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-type__press">
        <g className="la-book-type__body">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
          <g className="la-book-type__type">
            <path d="M10 13h4" />
            <path d="M12 6v7" />
            <path d="M16 8V6H8v2" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BookTypeIcon
