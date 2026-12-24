import type { SVGProps } from 'react'

export interface LineSquiggleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A marble run: the squiggle is the track, and two marbles are let go at the top, creep round the first bend, dive
// down, swoop up over the hump, down again and round the loop, one chasing the other, and are gone.
const css = `
.la-line-squiggle .la-line-squiggle__fx-marbles { opacity: 0; }
.la-line-squiggle:hover .la-line-squiggle__fx-marbles, .la-line-squiggle.la-on .la-line-squiggle__fx-marbles { animation: la-line-squiggle-roll 1.3s both; }
@keyframes la-line-squiggle-roll {
  0% { opacity: 0; stroke-dasharray: .01 13 .01 200; stroke-dashoffset: 13; stroke-width: 5px; animation-timing-function: steps(1, end); }
  3.08% { opacity: 1; stroke-dasharray: .01 13 .01 200; stroke-dashoffset: 13; stroke-width: 5px; animation-timing-function: cubic-bezier(.3, 0, .8, .7); }
  27.69% { opacity: 1; stroke-dasharray: .01 13 .01 200; stroke-dashoffset: -6; stroke-width: 5px; animation-timing-function: cubic-bezier(.3, .3, .8, .8); }
  47.69% { opacity: 1; stroke-dasharray: .01 13 .01 200; stroke-dashoffset: -32; stroke-width: 5px; animation-timing-function: cubic-bezier(.3, .4, .7, .6); }
  66.92% { opacity: 1; stroke-dasharray: .01 13 .01 200; stroke-dashoffset: -58; stroke-width: 5px; animation-timing-function: cubic-bezier(.3, .3, .7, .7); }
  92.31% { opacity: 1; stroke-dasharray: .01 13 .01 200; stroke-dashoffset: -100.5; stroke-width: 5px; animation-timing-function: steps(1, end); }
  92.38%, 100% { opacity: 0; stroke-dasharray: .01 13 .01 200; stroke-dashoffset: -100.5; stroke-width: 5px; }
}
@media (prefers-reduced-motion: reduce) { .la-line-squiggle .la-line-squiggle__fx-marbles { animation: none !important; } }
`

export function LineSquiggleIcon({ size = 24, animate, className, ...props }: LineSquiggleIconProps) {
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
      className={`la-line-squiggle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M7 3.5c5-2 7 2.5 3 4C1.5 10 2 15 5 16c5 2 9-10 14-7s.5 13.5-4 12c-5-2.5.5-11 6-2" />
      <path className="la-line-squiggle__fx-marbles" pathLength={100} d="M7 3.5c5-2 7 2.5 3 4C1.5 10 2 15 5 16c5 2 9-10 14-7s.5 13.5-4 12c-5-2.5.5-11 6-2" />
    </svg>
  )
}

export default LineSquiggleIcon
