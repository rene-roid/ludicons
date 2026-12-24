import type { SVGProps } from 'react'

export interface HouseCrackGroundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The ground gives way: the house is set straight on level ground, a crack runs down through the earth under it, and
// the ground sinks on one side and the house settles over with it. The ground is drawn once whole and once broken.
const css = `
.la-house-crack-ground .la-house-crack-ground__fx-level { opacity: 0; transform-box: view-box; transform-origin: 3.816px 15px; }
.la-house-crack-ground .la-house-crack-ground__house { transform-box: view-box; transform-origin: 3.816px 15px; }
.la-house-crack-ground:hover .la-house-crack-ground__house, .la-house-crack-ground.la-on .la-house-crack-ground__house { animation: la-house-crack-ground-house 0.95s both; }
.la-house-crack-ground:hover .la-house-crack-ground__ground, .la-house-crack-ground.la-on .la-house-crack-ground__ground { animation: la-house-crack-ground-ground 0.95s both; }
.la-house-crack-ground:hover .la-house-crack-ground__fx-level, .la-house-crack-ground.la-on .la-house-crack-ground__fx-level { animation: la-house-crack-ground-level 0.95s both; }
.la-house-crack-ground:hover .la-house-crack-ground__crack, .la-house-crack-ground.la-on .la-house-crack-ground__crack { animation: la-house-crack-ground-crack 0.95s both; }
.la-house-crack-ground:hover .la-house-crack-ground__quake, .la-house-crack-ground.la-on .la-house-crack-ground__quake { animation: la-house-crack-ground-quake 0.95s both; }
@keyframes la-house-crack-ground-house {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.053%, 44% { transform: translate(0px, .2px) rotate(-6deg); animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-house-crack-ground-ground {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2% { opacity: 0; animation-timing-function: steps(1, end); }
  70%, 100% { opacity: 1; }
}
@keyframes la-house-crack-ground-level {
  0% { opacity: 0; transform: rotate(6deg); animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: rotate(6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.053%, 44% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  70% { opacity: 1; transform: rotate(6deg); animation-timing-function: steps(1, end); }
  70.1%, 100% { opacity: 0; transform: rotate(6deg); }
}
@keyframes la-house-crack-ground-crack {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17%, 32% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  64%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-house-crack-ground-quake {
  0%, 62% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71% { transform: translateY(.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-house-crack-ground .la-house-crack-ground__house, .la-house-crack-ground .la-house-crack-ground__ground, .la-house-crack-ground .la-house-crack-ground__fx-level, .la-house-crack-ground .la-house-crack-ground__crack, .la-house-crack-ground .la-house-crack-ground__quake { animation: none !important; } }
`

export function HouseCrackGroundIcon({ size = 24, animate, className, ...props }: HouseCrackGroundIconProps) {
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
      className={`la-house-crack-ground${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-house-crack-ground__quake">
        <path className="la-house-crack-ground__crack" pathLength={1} d="m12 16-2.766 1.76a.5.5 0 0 0-.067.793l1.625 1.464a.5.5 0 0 1-.051.784L9 22" />
        <g className="la-house-crack-ground__house">
          <path d="m12.961 16.32 1.215-4.534a1 1 0 0 0-.709-1.228l-1.936-.52a1 1 0 0 0-1.227.71l-1.15 4.303" />
          <path d="m18.213 17.033 1.851-6.914a1.6 1.6 0 0 0-.232-1.331L15.657 2.68a1.6 1.6 0 0 0-2.002-.538l-6.667 3.2a1.6 1.6 0 0 0-.865 1.036L3.816 15" />
        </g>
        <g className="la-house-crack-ground__ground">
          <path d="M17.084 17.34a2 2 0 0 1-1.158-.032" />
          <path d="M2 15h6.838a1 1 0 0 1 .316.051l6.772 2.257a2 2 0 0 0 1.158.033L22 16" />
        </g>
        <path className="la-house-crack-ground__fx-level" d="M3 15.1 21 15.7" />
      </g>
    </svg>
  )
}

export default HouseCrackGroundIcon
