import type { SVGProps } from 'react'

export interface CloverIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hidden luck: the leaves fold away to the stalk and come out again solid, one, two, three, and it is just an
// ordinary clover; then a sparkle glints in the empty corner and the fourth, lucky leaf bursts out of it.
const css = `
.la-clover .la-clover__fx-bl { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-clover .la-clover__fx-tl { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-clover .la-clover__fx-br { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-clover .la-clover__fx-tr { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-clover .la-clover__fx-star { opacity: 0; transform-box: view-box; transform-origin: 17.4px 6.6px; }
.la-clover:hover .la-clover__outline, .la-clover.la-on .la-clover__outline { animation: la-clover-outline 1.28s both; }
.la-clover:hover .la-clover__fx-bl, .la-clover.la-on .la-clover__fx-bl { animation: la-clover-fx-bl 1.28s both; }
.la-clover:hover .la-clover__fx-tl, .la-clover.la-on .la-clover__fx-tl { animation: la-clover-fx-tl 1.28s both; }
.la-clover:hover .la-clover__fx-br, .la-clover.la-on .la-clover__fx-br { animation: la-clover-fx-br 1.28s both; }
.la-clover:hover .la-clover__fx-tr, .la-clover.la-on .la-clover__fx-tr { animation: la-clover-fx-tr 1.28s both; }
.la-clover:hover .la-clover__fx-star, .la-clover.la-on .la-clover__fx-star { animation: la-clover-fx-star 1.28s both; }
@keyframes la-clover-outline {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.13% { opacity: 0; animation-timing-function: steps(1, end); }
  84.38% { opacity: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.19% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-clover-fx-bl {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.13% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.84% { opacity: 1; transform: scale(.12); animation-timing-function: steps(1, end); }
  14.92% { opacity: 0; transform: scale(.12); animation-timing-function: steps(1, end); }
  17.97% { opacity: 1; transform: scale(.12); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.25% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  84.38% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  96.09% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-clover-fx-tl {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.13% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.84% { opacity: 1; transform: scale(.12); animation-timing-function: steps(1, end); }
  14.92% { opacity: 0; transform: scale(.12); animation-timing-function: steps(1, end); }
  25.78% { opacity: 1; transform: scale(.12); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.06% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  84.38% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  96.09% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-clover-fx-br {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.13% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.84% { opacity: 1; transform: scale(.12); animation-timing-function: steps(1, end); }
  14.92% { opacity: 0; transform: scale(.12); animation-timing-function: steps(1, end); }
  33.59% { opacity: 1; transform: scale(.12); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.88% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  84.38% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  96.09% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-clover-fx-tr {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.13% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.84% { opacity: 1; transform: scale(.12); animation-timing-function: steps(1, end); }
  14.92% { opacity: 0; transform: scale(.12); animation-timing-function: steps(1, end); }
  65.63% { opacity: 1; transform: scale(.12); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78.91% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  84.38% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  96.09% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-clover-fx-star {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  48.44% { opacity: 1; transform: rotate(-60deg) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.38% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  64.06% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.75% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  68.83% { opacity: 0; transform: scale(.2); }
  100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-clover .la-clover__outline, .la-clover .la-clover__fx-bl, .la-clover .la-clover__fx-tl, .la-clover .la-clover__fx-br, .la-clover .la-clover__fx-tr, .la-clover .la-clover__fx-star { animation: none !important; } }
`

export function CloverIcon({ size = 24, animate, className, ...props }: CloverIconProps) {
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
      className={`la-clover${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M16.17 7.83 2 22" />
      <path className="la-clover__outline" d="M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 1 1-4.17-3.81A1 1 0 1 1 4 12" />
      <path d="m7.83 7.83 8.34 8.34" />
      <g fill="currentColor" stroke="none">
        <path className="la-clover__fx-tl" d="M11.3 11.3L5.6 11.93A2.75 2.75 0 1 1 7.25 7.25A2.75 2.75 0 1 1 11.93 5.6z" />
        <g transform="rotate(90 12 12)">
          <path className="la-clover__fx-tr" d="M11.3 11.3L5.6 11.93A2.75 2.75 0 1 1 7.25 7.25A2.75 2.75 0 1 1 11.93 5.6z" />
        </g>
        <g transform="rotate(180 12 12)">
          <path className="la-clover__fx-br" d="M11.3 11.3L5.6 11.93A2.75 2.75 0 1 1 7.25 7.25A2.75 2.75 0 1 1 11.93 5.6z" />
        </g>
        <g transform="rotate(270 12 12)">
          <path className="la-clover__fx-bl" d="M11.3 11.3L5.6 11.93A2.75 2.75 0 1 1 7.25 7.25A2.75 2.75 0 1 1 11.93 5.6z" />
        </g>
        <path className="la-clover__fx-star" d="M17.4 1c.6 3.7 1.9 5 5.6 5.6-3.7.6-5 1.9-5.6 5.6-.6-3.7-1.9-5-5.6-5.6 3.7-.6 5-1.9 5.6-5.6z" />
      </g>
    </svg>
  )
}

export default CloverIcon
