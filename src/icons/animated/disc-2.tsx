import type { SVGProps } from 'react'

export interface Disc2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A record under a DJ’s hand: its grooves light up as it is scratched forward, back and forward again, then let go to spin out.
const css = `
.la-disc-2 .la-disc-2__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-disc-2 .la-disc-2__fx-groove { opacity: 0; stroke-width: 1.7; stroke-linecap: butt; }
.la-disc-2:hover .la-disc-2__spin, .la-disc-2.la-on .la-disc-2__spin { animation: la-disc-2-scratch 1.2s both; }
.la-disc-2:hover .la-disc-2__fx-groove, .la-disc-2.la-on .la-disc-2__fx-groove { animation: la-disc-2-light 1.2s both; }
@keyframes la-disc-2-scratch {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.3,1); }
  18% { transform: rotate(95deg); animation-timing-function: cubic-bezier(.45,0,.3,1); }
  34% { transform: rotate(-55deg); animation-timing-function: cubic-bezier(.45,0,.3,1); }
  50% { transform: rotate(95deg); animation-timing-function: cubic-bezier(.45,0,.3,1); }
  64% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.4,0,.3,1); }
  99.9% { transform: rotate(330deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-disc-2-light {
  0% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: -.5; animation-timing-function: ease-out; }
  14%, 78% { opacity: 1; stroke-dasharray: .98 2; stroke-dashoffset: -.01; animation-timing-function: ease-in; }
  96%, 100% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: -.5; }
}
@media (prefers-reduced-motion: reduce) { .la-disc-2 .la-disc-2__spin, .la-disc-2 .la-disc-2__fx-groove { animation: none !important; } }
`

export function Disc2Icon({ size = 24, animate, className, ...props }: Disc2IconProps) {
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
      className={`la-disc-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 12h.01" />
      <g className="la-disc-2__spin">
        <path className="la-disc-2__fx-groove" pathLength={1} d="M10.784 5.106A7 7 0 0 1 18.894 13.216" />
        <path className="la-disc-2__fx-groove" pathLength={1} d="M9.606 18.578A7 7 0 0 1 5.422 14.394" />
      </g>
    </svg>
  )
}

export default Disc2Icon
