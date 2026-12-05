import type { SVGProps } from 'react'

export interface BookUp2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud. While it is up it shrinks a little (stroke-width kept at 2), so the
// raised corner stays in the frame.
// Sent up and out: after the thud the arrow crouches and punches upward, knocking the top chevron clean out of
// the gap in the cover like a popped lid: it flies up out of the frame (overflow visible), turns over at the top
// and drops back into its slot.
const css = `
.la-book-up-2 { overflow: visible; }
.la-book-up-2__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-up-2__hi { transform-box: fill-box; transform-origin: center; }
.la-book-up-2:hover .la-book-up-2__body, .la-book-up-2.la-on .la-book-up-2__body { animation: la-book-up-2-tip 1.1s both; }
.la-book-up-2:hover .la-book-up-2__push, .la-book-up-2.la-on .la-book-up-2__push { animation: la-book-up-2-punch 1.1s both; }
.la-book-up-2:hover .la-book-up-2__hi, .la-book-up-2.la-on .la-book-up-2__hi { animation: la-book-up-2-fly 1.1s both; }
@keyframes la-book-up-2-tip {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  27.27% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  33.64% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.91%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-up-2-punch {
  0%, 43% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  50% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  54% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-book-up-2-fly {
  0%, 52.5% { transform: none; animation-timing-function: cubic-bezier(.15, .7, .35, 1); }
  66% { transform: translateY(-5.5px) rotate(-16deg); animation-timing-function: ease-in-out; }
  72% { transform: translateY(-5.8px) rotate(6deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-up-2 .la-book-up-2__body, .la-book-up-2 .la-book-up-2__push, .la-book-up-2 .la-book-up-2__hi { animation: none !important; } }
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
        <g className="la-book-up-2__push">
          <path d="M12 13V7" />
          <path d="m9 10 3-3 3 3" />
        </g>
        <path className="la-book-up-2__hi" d="m9 5 3-3 3 3" />
      </g>
    </svg>
  )
}

export default BookUp2Icon
