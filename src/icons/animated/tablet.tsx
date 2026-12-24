import type { SVGProps } from 'react'

export interface TabletIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The drawing tablet: a stylus comes in and draws a star on the screen in one go, stroke by stroke, without lifting;
// as it leaves, the star fills up and gives a little leap, and then it is wiped away.
const css = `
.la-tablet { overflow: visible; }
.la-tablet .la-tablet__fx-star, .la-tablet .la-tablet__fx-pen, .la-tablet .la-tablet__fx-star-fill { opacity: 0; }
.la-tablet .la-tablet__fx-pen-in { offset-path: path("M9.06 13.95L12.00 4.90L14.94 13.95L7.24 8.35L16.76 8.35L9.06 13.95"); offset-rotate: 0deg; transform-box: view-box; transform-origin: 0px 0px; }
.la-tablet .la-tablet__fx-star-pop { transform-box: view-box; transform-origin: 12px 10.5px; }
.la-tablet:hover .la-tablet__fx-star, .la-tablet.la-on .la-tablet__fx-star { animation: la-tablet-fx-star 1.25s steps(1, end) both; }
.la-tablet:hover .la-tablet__fx-star-line, .la-tablet.la-on .la-tablet__fx-star-line { animation: la-tablet-fx-star-line 1.25s both; }
.la-tablet:hover .la-tablet__fx-pen, .la-tablet.la-on .la-tablet__fx-pen { animation: la-tablet-fx-pen 1.25s steps(1, end) both; }
.la-tablet:hover .la-tablet__fx-pen-in, .la-tablet.la-on .la-tablet__fx-pen-in { animation: la-tablet-fx-pen-in 1.25s both; }
.la-tablet:hover .la-tablet__fx-star-fill, .la-tablet.la-on .la-tablet__fx-star-fill { animation: la-tablet-fx-star-fill 1.25s steps(1, end) both; }
.la-tablet:hover .la-tablet__fx-star-pop, .la-tablet.la-on .la-tablet__fx-star-pop { animation: la-tablet-fx-star-pop 1.25s both; }
@keyframes la-tablet-fx-star {
  0% { opacity: 0; }
  15.2% { opacity: 1; }
  94.4%, 100% { opacity: 0; }
}
@keyframes la-tablet-fx-star-line {
  0% { stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  13.6% { stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.04% { stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.48% { stroke-dashoffset: 0.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.92% { stroke-dashoffset: 0.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.36% { stroke-dashoffset: 0.2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.8%, 100% { stroke-dashoffset: 0.0; }
}
@keyframes la-tablet-fx-pen {
  0% { opacity: 0; }
  4% { opacity: 1; }
  69.6%, 100% { opacity: 0; }
}
@keyframes la-tablet-fx-pen-in {
  0% { offset-distance: 0%; transform: translate(7px, -5px) scale(.5); animation-timing-function: steps(1, end); }
  4% { offset-distance: 0%; transform: translate(7px, -5px) scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.6% { offset-distance: 0%; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.04% { offset-distance: 20%; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.48% { offset-distance: 40%; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.92% { offset-distance: 60%; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.36% { offset-distance: 80%; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.8% { offset-distance: 100%; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.6%, 100% { offset-distance: 100%; transform: translate(8px, -7px) scale(.5); }
}
@keyframes la-tablet-fx-star-fill {
  0% { opacity: 0; }
  61.6% { opacity: 1; }
  94.4%, 100% { opacity: 0; }
}
@keyframes la-tablet-fx-star-pop {
  0% { transform: none; animation-timing-function: steps(1, end); }
  61.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67.2% { transform: scale(1.18); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.6% { transform: none; animation-timing-function: steps(1, end); }
  85.6% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  94.4%, 100% { transform: scale(.15); }
}
@media (prefers-reduced-motion: reduce) { .la-tablet .la-tablet__fx-star, .la-tablet .la-tablet__fx-star-line, .la-tablet .la-tablet__fx-pen, .la-tablet .la-tablet__fx-pen-in, .la-tablet .la-tablet__fx-star-fill, .la-tablet .la-tablet__fx-star-pop { animation: none !important; } }
`

export function TabletIcon({ size = 24, animate, className, ...props }: TabletIconProps) {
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
      className={`la-tablet${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
      <line x1="12" x2="12.01" y1="18" y2="18" />
      <g className="la-tablet__fx-star" strokeWidth={1.6}>
        <g className="la-tablet__fx-star-pop">
          <path className="la-tablet__fx-star-fill" fill="currentColor" d="M9.06 13.95L12.00 4.90L14.94 13.95L7.24 8.35L16.76 8.35L9.06 13.95z" />
          <path className="la-tablet__fx-star-line" pathLength={1} strokeDasharray="1.05 1.1" d="M9.06 13.95L12.00 4.90L14.94 13.95L7.24 8.35L16.76 8.35L9.06 13.95" />
        </g>
      </g>
      <g className="la-tablet__fx-pen" fill="currentColor" stroke="none">
        <path className="la-tablet__fx-pen-in" d="M0 0 1-3.4 6.6-9a1.5 1.5 0 0 1 2.4 2.4L3.4-1z" />
      </g>
    </svg>
  )
}

export default TabletIcon
