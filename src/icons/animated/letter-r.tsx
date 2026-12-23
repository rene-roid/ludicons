import type { SVGProps } from 'react'

export interface LetterRIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It puts its foot down: the leg is drawn up under the bowl, leaving a P, and stamped back out with a jolt.
const css = `
.la-letter-r .la-letter-r__body { transform-box: view-box; transform-origin: 6px 20px; }
.la-letter-r:hover .la-letter-r__leg, .la-letter-r.la-on .la-letter-r__leg { animation: la-letter-r-leg 1s both; }
.la-letter-r:hover .la-letter-r__body, .la-letter-r.la-on .la-letter-r__body { animation: la-letter-r-body 1s both; }
@keyframes la-letter-r-leg {
  0% { stroke-dasharray: 1.05 2.5; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  26%, 42% { stroke-dasharray: 1.05 2.5; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6,0,1,.6); }
  60%, 100% { stroke-dasharray: 1.05 2.5; stroke-dashoffset: 0; }
}
@keyframes la-letter-r-body {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26%, 42% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  60% { transform: rotate(-5deg); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-r .la-letter-r__leg, .la-letter-r .la-letter-r__body { animation: none !important; } }
`

export function LetterRIcon({ size = 24, animate, className, ...props }: LetterRIconProps) {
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
      className={`la-letter-r${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-letter-r__body">
        <path className="la-letter-r__leg" pathLength={1} d="m10 12 8 8" />
        <path d="M6 12h8a4 4 0 0 0 0-8H7a1 1 0 0 0-1 1v15" />
      </g>
    </svg>
  )
}

export default LetterRIcon
