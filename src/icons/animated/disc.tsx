import type { SVGProps } from 'react'

export interface DiscIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The disc spins up: two broad bands of sheen fan open on it, whirl round with it and close again as it slows down.
const css = `
.la-disc .la-disc__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-disc .la-disc__fx-sheen { opacity: 0; stroke-width: 3.6; stroke-linecap: butt; }
.la-disc:hover .la-disc__spin, .la-disc.la-on .la-disc__spin { animation: la-disc-whirl 1.15s both; }
.la-disc:hover .la-disc__fx-sheen, .la-disc.la-on .la-disc__fx-sheen { animation: la-disc-fan 1.15s both; }
@keyframes la-disc-whirl {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.45,0,.35,1); }
  99.9% { transform: rotate(540deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-disc-fan {
  0% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: -.5; animation-timing-function: ease-out; }
  18% { opacity: 1; stroke-dasharray: .7 2; stroke-dashoffset: -.15; animation-timing-function: ease-in; }
  45%, 68% { opacity: 1; stroke-dasharray: .98 2; stroke-dashoffset: -.01; animation-timing-function: ease-in; }
  95%, 100% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: -.5; }
}
@media (prefers-reduced-motion: reduce) { .la-disc .la-disc__spin, .la-disc .la-disc__fx-sheen { animation: none !important; } }
`

export function DiscIcon({ size = 24, animate, className, ...props }: DiscIconProps) {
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
      className={`la-disc${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="2" />
      <g className="la-disc__spin">
        <path className="la-disc__fx-sheen" pathLength={1} d="M13.553 6.204A6 6 0 0 1 17.796 10.447" />
        <path className="la-disc__fx-sheen" pathLength={1} d="M10.447 17.796A6 6 0 0 1 6.204 13.553" />
      </g>
    </svg>
  )
}

export default DiscIcon
