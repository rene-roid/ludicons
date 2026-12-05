import type { SVGProps } from 'react'

export interface BookUp2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thumped down (shared by the closed books): the book is tipped up onto its bottom-right corner, hangs there a
// moment, and drops flat with a thud. While it is up it shrinks a little (stroke-width kept at 2), so the
// raised corner stays in the frame.
// Sent up and out: after the thud the arrow crouches and punches upward; the lower chevron rams up into the top
// slot and knocks the top chevron clean out through the gap in the cover: it flies off upward out of the frame
// (overflow visible) and fades away, gone. A fresh chevron (__fx) grows out of the shaft into the lower slot,
// and once everything is still the parts step back to the identical rest image.
const css = `
.la-book-up-2 { overflow: visible; }
.la-book-up-2__body { transform-box: view-box; transform-origin: 12px 22px; }
.la-book-up-2__hi { transform-box: view-box; transform-origin: 12px 3.5px; }
.la-book-up-2__fx-new { transform-box: view-box; transform-origin: 12px 7px; opacity: 0; }
.la-book-up-2:hover .la-book-up-2__body, .la-book-up-2.la-on .la-book-up-2__body { animation: la-book-up-2-tip 1.1s both; }
.la-book-up-2:hover .la-book-up-2__shaft, .la-book-up-2.la-on .la-book-up-2__shaft { animation: la-book-up-2-punch 1.1s both; }
.la-book-up-2:hover .la-book-up-2__lo, .la-book-up-2.la-on .la-book-up-2__lo { animation: la-book-up-2-ram 1.1s both; }
.la-book-up-2:hover .la-book-up-2__hi, .la-book-up-2.la-on .la-book-up-2__hi { animation: la-book-up-2-away 1.1s both; }
.la-book-up-2:hover .la-book-up-2__fx-new, .la-book-up-2.la-on .la-book-up-2__fx-new { animation: la-book-up-2-grow 1.1s both; }
@keyframes la-book-up-2-tip {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  27.27% { transform: translateX(7.36px) rotate(10deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: ease-in-out; }
  33.64% { transform: translateX(7.36px) rotate(10.8deg) translateX(-7.36px) scale(0.92); stroke-width: 2.17px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.91%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-book-up-2-punch {
  0%, 43% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  50% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  55% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-book-up-2-ram {
  0%, 43% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  50% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  56%, 91.9% { transform: translateY(-5px); animation-timing-function: steps(1, end); }
  92%, 100% { transform: none; }
}
@keyframes la-book-up-2-away {
  0%, 53% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  62% { transform: translateY(-5px) scale(.85); opacity: 1; animation-timing-function: linear; }
  70% { transform: translateY(-7px) scale(.7); opacity: 0; animation-timing-function: steps(1, end); }
  92%, 100% { transform: none; opacity: 1; }
}
@keyframes la-book-up-2-grow {
  0%, 55% { transform: scale(0); opacity: 0; animation-timing-function: steps(1, end); }
  55.1% { transform: scale(0); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72%, 91.9% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  92%, 100% { transform: none; opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-book-up-2 .la-book-up-2__body, .la-book-up-2 .la-book-up-2__shaft, .la-book-up-2 .la-book-up-2__lo, .la-book-up-2 .la-book-up-2__hi, .la-book-up-2 .la-book-up-2__fx-new { animation: none !important; } }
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
        <path className="la-book-up-2__shaft" d="M12 13V7" />
        <path className="la-book-up-2__lo" d="m9 10 3-3 3 3" />
        <path className="la-book-up-2__fx-new" d="m9 10 3-3 3 3" />
        <path className="la-book-up-2__hi" d="m9 5 3-3 3 3" />
      </g>
    </svg>
  )
}

export default BookUp2Icon
