import type { SVGProps } from 'react'

export interface BookOpenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reading on: two pages lift off the right one close behind the other, turn over the spine and settle on the left. The turning
// pages are stand-ins that leave from the right page and end exactly on the left one; their edges move on their own, so the line keeps its weight.
const css = `
.la-book-open__fx-page-1, .la-book-open__fx-page-2 { opacity: 0; }
.la-book-open__fx-page-1-bend, .la-book-open__fx-page-2-bend, .la-book-open__fx-page-1-leaf, .la-book-open__fx-page-2-leaf { transform-box: view-box; transform-origin: 12px 13px; }
.la-book-open:hover .la-book-open__fx-page-1, .la-book-open.la-on .la-book-open__fx-page-1 { animation: la-book-open-page-1 .95s steps(1, end) both; }
.la-book-open:hover .la-book-open__fx-page-1-bend, .la-book-open.la-on .la-book-open__fx-page-1-bend { animation: la-book-open-page-1-bend .95s both; }
.la-book-open:hover .la-book-open__fx-page-1-leaf, .la-book-open.la-on .la-book-open__fx-page-1-leaf { animation: la-book-open-page-1-leaf .95s both; }
.la-book-open:hover .la-book-open__fx-page-1-edge, .la-book-open.la-on .la-book-open__fx-page-1-edge { animation: la-book-open-page-1-edge .95s both; }
.la-book-open:hover .la-book-open__fx-page-2, .la-book-open.la-on .la-book-open__fx-page-2 { animation: la-book-open-page-2 .95s steps(1, end) both; }
.la-book-open:hover .la-book-open__fx-page-2-bend, .la-book-open.la-on .la-book-open__fx-page-2-bend { animation: la-book-open-page-2-bend .95s both; }
.la-book-open:hover .la-book-open__fx-page-2-leaf, .la-book-open.la-on .la-book-open__fx-page-2-leaf { animation: la-book-open-page-2-leaf .95s both; }
.la-book-open:hover .la-book-open__fx-page-2-edge, .la-book-open.la-on .la-book-open__fx-page-2-edge { animation: la-book-open-page-2-edge .95s both; }
@keyframes la-book-open-page-1 {
  0% { opacity: 1; }
  50.63%, 100% { opacity: 0; }
}
@keyframes la-book-open-page-1-bend {
  0% { transform: skewY(0deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  11.58% { transform: skewY(-7deg); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  26.32% { transform: skewY(-4deg); animation-timing-function: cubic-bezier(.2, .5, .7, .9); }
  50.53%, 100% { transform: skewY(0deg); }
}
@keyframes la-book-open-page-1-leaf {
  0% { transform: scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  11.58% { transform: scaleX(0.78); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  26.32% { transform: scaleX(0); animation-timing-function: cubic-bezier(.2, .5, .7, .9); }
  50.53%, 100% { transform: scaleX(-1); }
}
@keyframes la-book-open-page-1-edge {
  0% { transform: translateX(0px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  11.58% { transform: translateX(-2.1999999999999993px); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  26.32% { transform: translateX(-10px); animation-timing-function: cubic-bezier(.2, .5, .7, .9); }
  50.53%, 100% { transform: translateX(-20px); }
}
@keyframes la-book-open-page-2 {
  0% { opacity: 0; }
  34.74% { opacity: 1; }
  85.37%, 100% { opacity: 0; }
}
@keyframes la-book-open-page-2-bend {
  0%, 34.74% { transform: skewY(0deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  46.32% { transform: skewY(-7deg); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  61.05% { transform: skewY(-4deg); animation-timing-function: cubic-bezier(.2, .5, .7, .9); }
  85.26%, 100% { transform: skewY(0deg); }
}
@keyframes la-book-open-page-2-leaf {
  0%, 34.74% { transform: scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  46.32% { transform: scaleX(0.78); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  61.05% { transform: scaleX(0); animation-timing-function: cubic-bezier(.2, .5, .7, .9); }
  85.26%, 100% { transform: scaleX(-1); }
}
@keyframes la-book-open-page-2-edge {
  0%, 34.74% { transform: translateX(0px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  46.32% { transform: translateX(-2.1999999999999993px); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  61.05% { transform: translateX(-10px); animation-timing-function: cubic-bezier(.2, .5, .7, .9); }
  85.26%, 100% { transform: translateX(-20px); }
}
@media (prefers-reduced-motion: reduce) { .la-book-open .la-book-open__fx-page-1, .la-book-open .la-book-open__fx-page-1-bend, .la-book-open .la-book-open__fx-page-1-leaf, .la-book-open .la-book-open__fx-page-1-edge, .la-book-open .la-book-open__fx-page-2, .la-book-open .la-book-open__fx-page-2-bend, .la-book-open .la-book-open__fx-page-2-leaf, .la-book-open .la-book-open__fx-page-2-edge { animation: none !important; } }
`

export function BookOpenIcon({ size = 24, animate, className, ...props }: BookOpenIconProps) {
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
      className={`la-book-open${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 5v16" />
      <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />
      <g className="la-book-open__fx-page-1">
        <g className="la-book-open__fx-page-1-bend">
          <path className="la-book-open__fx-page-1-leaf" d="M12 5A5 5 0 0 1 16 3.002L20.001 3A2 2 0 0 1 22 5V17A2 2 0 0 1 20.001 19H16A5 5 0 0 0 12 21" />
          <path className="la-book-open__fx-page-1-edge" d="M22 5v12" />
        </g>
      </g>
      <g className="la-book-open__fx-page-2">
        <g className="la-book-open__fx-page-2-bend">
          <path className="la-book-open__fx-page-2-leaf" d="M12 5A5 5 0 0 1 16 3.002L20.001 3A2 2 0 0 1 22 5V17A2 2 0 0 1 20.001 19H16A5 5 0 0 0 12 21" />
          <path className="la-book-open__fx-page-2-edge" d="M22 5v12" />
        </g>
      </g>
    </svg>
  )
}

export default BookOpenIcon
