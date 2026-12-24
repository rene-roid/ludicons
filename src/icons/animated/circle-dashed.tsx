import { type SVGProps } from 'react'

export interface CircleDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Draft to done and back: the dashes draw back, then chase each other round the ring, each stretching until it
// catches the next and they join into one whole circle; it holds for a beat, then breaks up into dashes again.
const css = `
.la-circle-dashed .la-circle-dashed__fx-ring { opacity: 0; }
.la-circle-dashed:hover .la-circle-dashed__dashes, .la-circle-dashed.la-on .la-circle-dashed__dashes { animation: la-circle-dashed-dashes 0.94s both; }
.la-circle-dashed:hover .la-circle-dashed__fx-ring, .la-circle-dashed.la-on .la-circle-dashed__fx-ring { animation: la-circle-dashed-ring 0.94s both; }
@keyframes la-circle-dashed-dashes {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  97.87%, 100% { opacity: 1; }
}
@keyframes la-circle-dashed-ring {
  0% { opacity: 1; stroke-dasharray: 21.9 23.1; stroke-dashoffset: 10.95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.02% { opacity: 1; stroke-dasharray: 17 28; stroke-dashoffset: 26; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  51.06% { opacity: 1; stroke-dasharray: 45 0; stroke-dashoffset: -79; animation-timing-function: linear; }
  63.83% { opacity: 1; stroke-dasharray: 45 0; stroke-dashoffset: -79; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  97.87% { opacity: 1; stroke-dasharray: 21.9 23.1; stroke-dashoffset: -124.05; animation-timing-function: steps(1, end); }
  98.4%, 100% { opacity: 0; stroke-dasharray: 21.9 23.1; stroke-dashoffset: -124.05; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-dashed .la-circle-dashed__dashes, .la-circle-dashed .la-circle-dashed__fx-ring { animation: none !important; } }
`

export function CircleDashedIcon({ size = 24, animate, className, ...props }: CircleDashedIconProps) {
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
      className={`la-circle-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circle-dashed__dashes">
        <path d="M10.1 2.182a10 10 0 0 1 3.8 0" />
        <path d="M13.9 21.818a10 10 0 0 1-3.8 0" />
        <path d="M17.609 3.721a10 10 0 0 1 2.69 2.7" />
        <path d="M2.182 13.9a10 10 0 0 1 0-3.8" />
        <path d="M20.279 17.609a10 10 0 0 1-2.7 2.69" />
        <path d="M21.818 10.1a10 10 0 0 1 0 3.8" />
        <path d="M3.721 6.391a10 10 0 0 1 2.7-2.69" />
        <path d="M6.391 20.279a10 10 0 0 1-2.69-2.7" />
      </g>
      <circle className="la-circle-dashed__fx-ring" cx="12" cy="12" r="10" pathLength="360" />
    </svg>
  )
}

export default CircleDashedIcon
