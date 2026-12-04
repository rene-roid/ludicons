import type { SVGProps } from 'react'

export interface BookOpenCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Finished: the last page lifts, arches over the spine and flops onto the left, the book bumps, and the check that
// was rubbed out as the page lifted is ticked again with a pop. The page is a stand-in that ends on the left page.
const css = `
.la-book-open-check__fx-page { opacity: 0; }
.la-book-open-check__fx-page-leaf { transform-box: view-box; transform-origin: 12px 13px; }
.la-book-open-check__tick { transform-box: fill-box; transform-origin: center; }
.la-book-open-check:hover .la-book-open-check__body, .la-book-open-check.la-on .la-book-open-check__body { animation: la-book-open-check-thud 1.15s both; }
.la-book-open-check:hover .la-book-open-check__fx-page, .la-book-open-check.la-on .la-book-open-check__fx-page { animation: la-book-open-check-show 1.15s linear both; }
.la-book-open-check:hover .la-book-open-check__fx-page-leaf, .la-book-open-check.la-on .la-book-open-check__fx-page-leaf { animation: la-book-open-check-turn 1.15s both; }
.la-book-open-check:hover .la-book-open-check__check, .la-book-open-check.la-on .la-book-open-check__check { animation: la-book-open-check-rewrite 1.15s both; }
.la-book-open-check:hover .la-book-open-check__tick, .la-book-open-check.la-on .la-book-open-check__tick { animation: la-book-open-check-pop 1.15s both; }
@keyframes la-book-open-check-thud {
  0% { transform: none; }
  32.17% { transform: none; animation-timing-function: ease-in; }
  38.26% { transform: translateY(0.7px); animation-timing-function: ease-out; }
  46.09% { transform: translateY(-0.24px); animation-timing-function: ease-in-out; }
  54.78%, 100% { transform: none; }
}
@keyframes la-book-open-check-show {
  0%, 0.7% { opacity: 0; }
  0.8%, 52.17% { opacity: 1; }
  52.27%, 100% { opacity: 0; }
}
@keyframes la-book-open-check-turn {
  0%, 0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  7.65% { transform: skewY(-9deg) scaleX(.8); animation-timing-function: cubic-bezier(.55, 0, .8, .5); }
  21.04% { transform: skewY(-5deg) scaleX(.04); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  38.26% { transform: skewY(2.5deg) scaleX(-1.02); animation-timing-function: ease-in-out; }
  45.22% { transform: skewY(-1deg) scaleX(-.99); animation-timing-function: ease-in-out; }
  52.17%, 100% { transform: scaleX(-1); }
}
@keyframes la-book-open-check-rewrite {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  13.91%, 48.7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  68.7%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-book-open-check-pop {
  0%, 67.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75.65% { transform: scale(1.22) rotate(-6deg); animation-timing-function: ease-in-out; }
  83.48% { transform: scale(.94) rotate(2deg); animation-timing-function: ease-in-out; }
  91.3% { transform: scale(1.03); animation-timing-function: ease-in-out; }
  98.26%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-open-check .la-book-open-check__body, .la-book-open-check .la-book-open-check__fx-page, .la-book-open-check .la-book-open-check__fx-page-leaf, .la-book-open-check .la-book-open-check__check, .la-book-open-check .la-book-open-check__tick { animation: none !important; } }
`

export function BookOpenCheckIcon({ size = 24, animate, className, ...props }: BookOpenCheckIconProps) {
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
      className={`la-book-open-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-book-open-check__body">
        <path d="M12 5v16" />
        <path d="M22 6V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2h4.001A2 2 0 0 0 22 17v-1.344" />
        <g className="la-book-open-check__tick">
          <path className="la-book-open-check__check" pathLength={1} d="m16 12 2 2 4-4" />
        </g>
        <g className="la-book-open-check__fx-page">
          <path className="la-book-open-check__fx-page-leaf" d="M12 5A5 5 0 0 1 16 3.002L20.001 3A2 2 0 0 1 22 5V6M22 15.656V17A2 2 0 0 1 20.001 19H16A5 5 0 0 0 12 21" />
        </g>
      </g>
    </svg>
  )
}

export default BookOpenCheckIcon
