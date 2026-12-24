import type { SVGProps } from 'react'

export interface ScreenShareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Presenting: the arrow is drawn back into the screen like on a bow, a chart runs up and down across the screen
// until it reaches its tail, and the arrow is let go and takes the line up and out through the open corner of the
// screen, for everyone to see; then the line is reeled in after it.
const css = `
.la-screen-share .la-screen-share__fx-chart { opacity: 0; }
.la-screen-share .la-screen-share__fx-line { opacity: 0; }
.la-screen-share:hover .la-screen-share__fx-chart, .la-screen-share.la-on .la-screen-share__fx-chart { animation: la-screen-share-chart 1.25s both, la-screen-share-chart-show 1.25s both; }
.la-screen-share:hover .la-screen-share__head, .la-screen-share.la-on .la-screen-share__head { animation: la-screen-share-pull 1.25s both; }
.la-screen-share:hover .la-screen-share__fx-line, .la-screen-share.la-on .la-screen-share__fx-line { animation: la-screen-share-line 1.25s both, la-screen-share-line-show 1.25s both; }
.la-screen-share:hover .la-screen-share__shaft, .la-screen-share.la-on .la-screen-share__shaft { animation: la-screen-share-whole 1.25s both; }
@keyframes la-screen-share-chart {
  0% { stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  18.4% { stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  28.56% { stroke-dasharray: 6 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  38.4%, 100% { stroke-dasharray: 11.82 60; stroke-dashoffset: 0; }
}
@keyframes la-screen-share-chart-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  19.04% { opacity: 1; animation-timing-function: steps(1, end); }
  38.4%, 100% { opacity: 0; }
}
@keyframes la-screen-share-pull {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.8% { transform: translate(-5px, 5px); animation-timing-function: linear; }
  41.6% { transform: translate(-5px, 5px); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  52%, 100% { transform: none; }
}
@keyframes la-screen-share-line {
  0% { stroke-dasharray: 7.07 60; stroke-dashoffset: -17.48; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.8% { stroke-dasharray: 5.66 60; stroke-dashoffset: -11.82; animation-timing-function: linear; }
  38.32% { stroke-dasharray: 5.66 60; stroke-dashoffset: -11.82; animation-timing-function: steps(1, end); }
  38.4% { stroke-dasharray: 17.48 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  41.6% { stroke-dasharray: 17.48 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  52% { stroke-dasharray: 24.55 60; stroke-dashoffset: 0; animation-timing-function: linear; }
  73.6% { stroke-dasharray: 24.55 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  95.2%, 100% { stroke-dasharray: 7.07 60; stroke-dashoffset: -17.48; }
}
@keyframes la-screen-share-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.28% { opacity: 0; animation-timing-function: steps(1, end); }
  96.8%, 100% { opacity: 1; }
}
@keyframes la-screen-share-line-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.28% { opacity: 1; animation-timing-function: steps(1, end); }
  96.8%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-screen-share .la-screen-share__fx-chart, .la-screen-share .la-screen-share__head, .la-screen-share .la-screen-share__fx-line, .la-screen-share .la-screen-share__shaft { animation: none !important; } }
`

export function ScreenShareIcon({ size = 24, animate, className, ...props }: ScreenShareIconProps) {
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
      className={`la-screen-share${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3" />
      <path d="M8 21h8" />
      <path d="M12 17v4" />
      <path className="la-screen-share__fx-chart" d="M5.6 13.4 8.6 8.2 13 12 22 3" />
      <path className="la-screen-share__fx-line" d="M5.6 13.4 8.6 8.2 13 12 22 3" />
      <path className="la-screen-share__shaft" d="m17 8 5-5" />
      <path className="la-screen-share__head" d="M17 3h5v5" />
    </svg>
  )
}

export default ScreenShareIcon
