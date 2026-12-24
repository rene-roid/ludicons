import { useId, type SVGProps } from 'react'

export interface DiagramSankeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Follow the money: a solid stream pours in at the top left and splits in two, one half running straight on and the other
// down the bend, where it joins the stream that comes in from below; then the taps are shut and they run dry to the right.
const css = `
.la-diagram-sankey .la-diagram-sankey__fx-flow { opacity: 0; }
.la-diagram-sankey:hover .la-diagram-sankey__fx-flow, .la-diagram-sankey.la-on .la-diagram-sankey__fx-flow { animation: la-diagram-sankey-fx-flow 1.15s steps(1, end) both; }
.la-diagram-sankey:hover .la-diagram-sankey__fx-flow-top, .la-diagram-sankey.la-on .la-diagram-sankey__fx-flow-top { animation: la-diagram-sankey-fx-flow-top 1.15s both; }
.la-diagram-sankey:hover .la-diagram-sankey__fx-flow-bend, .la-diagram-sankey.la-on .la-diagram-sankey__fx-flow-bend { animation: la-diagram-sankey-fx-flow-bend 1.15s both; }
.la-diagram-sankey:hover .la-diagram-sankey__fx-flow-low, .la-diagram-sankey.la-on .la-diagram-sankey__fx-flow-low { animation: la-diagram-sankey-fx-flow-low 1.15s both; }
@keyframes la-diagram-sankey-fx-flow {
  0% { opacity: 0; }
  1.74% { opacity: 1; }
  96.52%, 100% { opacity: 0; }
}
@keyframes la-diagram-sankey-fx-flow-top {
  0% { stroke-dashoffset: 1.2; animation-timing-function: steps(1, end); }
  1.74% { stroke-dashoffset: 1.2; animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  32.17% { stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  48.7% { stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  78.26%, 100% { stroke-dashoffset: -1.2; }
}
@keyframes la-diagram-sankey-fx-flow-bend {
  0% { stroke-dashoffset: 1.2; animation-timing-function: steps(1, end); }
  5.22% { stroke-dashoffset: 1.2; animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  48.7% { stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  52.17% { stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  92.17%, 100% { stroke-dashoffset: -1.2; }
}
@keyframes la-diagram-sankey-fx-flow-low {
  0% { stroke-dashoffset: 1.2; animation-timing-function: steps(1, end); }
  20% { stroke-dashoffset: 1.2; animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  52.17% { stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  60.87% { stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  95.65%, 100% { stroke-dashoffset: -1.2; }
}
@media (prefers-reduced-motion: reduce) { .la-diagram-sankey .la-diagram-sankey__fx-flow, .la-diagram-sankey .la-diagram-sankey__fx-flow-top, .la-diagram-sankey .la-diagram-sankey__fx-flow-bend, .la-diagram-sankey .la-diagram-sankey__fx-flow-low { animation: none !important; } }
`

export function DiagramSankeyIcon({ size = 24, animate, className, ...props }: DiagramSankeyIconProps) {
  const id = `la-diagram-sankey-${useId().replace(/\W/g, '')}`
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
      className={`la-diagram-sankey${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-a`}>
          <rect x="2" y="3" width="20" height="5" rx="1" />
        </clipPath>
        <clipPath id={`${id}-b`}>
          <path d="M21 12c-2.534 0-4.058-.492-5.093-1.08-1.065-.606-1.823-1.425-2.736-2.52-.85-1.02-1.97-2.472-3.557-3.557C7.914 3.68 5.814 3 3 3a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1c1.935 0 3.023.444 3.792.97.881.602 1.512 1.4 2.537 2.63.7.84 1.548 1.827 2.691 2.718V17h8.98z" />
        </clipPath>
        <clipPath id={`${id}-c`}>
          <path d="M3 16a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1c10 0 10-4 18-4a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1c-8 0-8 4-18 4z" />
        </clipPath>
      </defs>
      <path d="M21 12c-2.534 0-4.058-.492-5.093-1.08-1.065-.606-1.823-1.425-2.736-2.52-.85-1.02-1.97-2.472-3.557-3.557C7.914 3.68 5.814 3 3 3a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1c1.935 0 3.023.444 3.792.97.881.602 1.512 1.4 2.537 2.63.7.84 1.548 1.827 2.691 2.718" />
      <path d="M3 16a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1c10 0 10-4 18-4a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1c-8 0-8 4-18 4" />
      <path d="M3 3h18a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-8.036" />
      <g className="la-diagram-sankey__fx-flow" strokeWidth={6.4} strokeDasharray="1.02 1.5">
        <g clipPath={`url(#${id}-a)`}><path className="la-diagram-sankey__fx-flow-top" pathLength={1} d="M1 5.5H23" /></g>
        <g clipPath={`url(#${id}-b)`}><path className="la-diagram-sankey__fx-flow-bend" pathLength={1} d="M1 5.5C7 5.5 9 8.4 11.5 11.4 13.6 13.9 17 14.5 23 14.5" /></g>
        <g clipPath={`url(#${id}-c)`}><path className="la-diagram-sankey__fx-flow-low" pathLength={1} d="M1 18.5C11 18.5 13 14.5 23 14.5" /></g>
      </g>
    </svg>
  )
}

export default DiagramSankeyIcon
