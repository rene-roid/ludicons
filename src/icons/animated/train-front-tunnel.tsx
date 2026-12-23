import type { SVGProps } from 'react'

export interface TrainFrontTunnelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Out of the dark: the train slips back into the tunnel until only its two headlights glare in the dark, then it
// comes rushing out around them and fills the tunnel mouth again.
const css = `
.la-train-front-tunnel__train { transform-box: view-box; transform-origin: 12px 14.5px; }
.la-train-front-tunnel__light { transform-box: fill-box; transform-origin: center; }
.la-train-front-tunnel:hover .la-train-front-tunnel__train, .la-train-front-tunnel.la-on .la-train-front-tunnel__train { animation: la-train-front-tunnel-rush 1.1s both, la-train-front-tunnel-dark 1.1s steps(1, end) both; }
.la-train-front-tunnel:hover .la-train-front-tunnel__light, .la-train-front-tunnel.la-on .la-train-front-tunnel__light { animation: la-train-front-tunnel-glare 1.1s both; }
@keyframes la-train-front-tunnel-rush {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  26%, 36% { transform: scale(.4); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-train-front-tunnel-dark {
  0% { opacity: 1; }
  19% { opacity: 0; }
  49%, 100% { opacity: 1; }
}
@keyframes la-train-front-tunnel-glare {
  0%, 16% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  28%, 43% { transform: scale(1.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-train-front-tunnel .la-train-front-tunnel__train, .la-train-front-tunnel .la-train-front-tunnel__light { animation: none !important; } }
`

export function TrainFrontTunnelIcon({ size = 24, animate, className, ...props }: TrainFrontTunnelIconProps) {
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
      className={`la-train-front-tunnel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2 22V12a10 10 0 1 1 20 0v10" />
      <path d="m9 19-2 3" />
      <path d="m15 19 2 3" />
      <g className="la-train-front-tunnel__train">
        <path d="M15 6.8v1.4a3 2.8 0 1 1-6 0V6.8" />
        <path d="M10 19a4 4 0 0 1-4-4v-3a6 6 0 1 1 12 0v3a4 4 0 0 1-4 4Z" />
      </g>
      <path className="la-train-front-tunnel__light" d="M10 15h.01" />
      <path className="la-train-front-tunnel__light" d="M14 15h.01" />
    </svg>
  )
}

export default TrainFrontTunnelIcon
