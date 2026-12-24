import type { SVGProps } from 'react'

export interface HouseCrackGroundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The earthquake replayed: the crack closes up, the hollow fills in and the house is lifted back upright on the ground;
// then the ground jolts sideways four times, two pixels each way, with the house riding on it, splits open along the
// crack and sags into the hollow, and the house tips over into it once, landing with a one-pixel thud.
// The house only straightens by 6 degrees, as far as its roof still fits. The filled ground keeps its left side at its
// height and slopes gently to meet the house's right foot, so only the hollow side moves; its ends draw in by a unit
// while it is shaken so they stay in frame. The ground is one path, so it flattens and sags as an __fx stand-in.
const css = `
.la-house-crack-ground .la-house-crack-ground__house { transform-box: view-box; transform-origin: 3.816px 15px; }
.la-house-crack-ground .la-house-crack-ground__fx-ground { opacity: 0; }
.la-house-crack-ground:hover .la-house-crack-ground__quake, .la-house-crack-ground.la-on .la-house-crack-ground__quake { animation: la-house-crack-ground-quake 1.2s both; }
.la-house-crack-ground:hover .la-house-crack-ground__house, .la-house-crack-ground.la-on .la-house-crack-ground__house { animation: la-house-crack-ground-house 1.2s both; }
.la-house-crack-ground:hover .la-house-crack-ground__ground, .la-house-crack-ground.la-on .la-house-crack-ground__ground { animation: la-house-crack-ground-hide 1.2s both; }
.la-house-crack-ground:hover .la-house-crack-ground__fx-ground, .la-house-crack-ground.la-on .la-house-crack-ground__fx-ground { animation: la-house-crack-ground-ground 1.2s both; }
.la-house-crack-ground:hover .la-house-crack-ground__crack, .la-house-crack-ground.la-on .la-house-crack-ground__crack { animation: la-house-crack-ground-crack 1.2s both; }
@keyframes la-house-crack-ground-house {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 53% { transform: translate(0px, .2px) rotate(-6deg); animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  68%, 100% { transform: none; }
}
@keyframes la-house-crack-ground-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.5% { opacity: 0; animation-timing-function: steps(1, end); }
  99.5% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-house-crack-ground-ground {
  0% { opacity: 0; d: path("M2 15L8.838 15C8.945 15 9.052 15.017 9.154 15.051L15.926 17.308C16.3 17.433 16.703 17.444 17.084 17.341L22 16"); animation-timing-function: steps(1, end); }
  0.5% { opacity: 1; d: path("M2 15L8.838 15C8.945 15 9.052 15.017 9.154 15.051L15.926 17.308C16.3 17.433 16.703 17.444 17.084 17.341L22 16"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 53% { opacity: 1; d: path("M3 15.04L8.838 15.3C8.945 15.306 9.052 15.31 9.154 15.315L15.926 15.613C16.3 15.63 16.703 15.647 17.084 15.664L21 15.84"); animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  68% { opacity: 1; d: path("M2 15L8.838 15C8.945 15 9.052 15.017 9.154 15.051L15.926 17.308C16.3 17.433 16.703 17.444 17.084 17.341L22 16"); animation-timing-function: steps(1, end); }
  99.5% { opacity: 0; d: path("M2 15L8.838 15C8.945 15 9.052 15.017 9.154 15.051L15.926 17.308C16.3 17.433 16.703 17.444 17.084 17.341L22 16"); }
  100% { opacity: 0; d: path("M2 15L8.838 15C8.945 15 9.052 15.017 9.154 15.051L15.926 17.308C16.3 17.433 16.703 17.444 17.084 17.341L22 16"); }
}
@keyframes la-house-crack-ground-crack {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  15% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .74; animation-timing-function: steps(1, end); }
  15.5% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  53% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .7; animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  63%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-house-crack-ground-quake {
  0%, 25.9% { transform: none; animation-timing-function: steps(1, end); }
  26% { transform: translateX(-2px); animation-timing-function: steps(1, end); }
  32.5% { transform: translateX(2px); animation-timing-function: steps(1, end); }
  39% { transform: translateX(-2px); animation-timing-function: steps(1, end); }
  45.5% { transform: translateX(2px); animation-timing-function: steps(1, end); }
  52% { transform: none; animation-timing-function: steps(1, end); }
  68% { transform: translateY(1px); animation-timing-function: steps(1, end); }
  73%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-house-crack-ground .la-house-crack-ground__quake, .la-house-crack-ground .la-house-crack-ground__house, .la-house-crack-ground .la-house-crack-ground__ground, .la-house-crack-ground .la-house-crack-ground__fx-ground, .la-house-crack-ground .la-house-crack-ground__crack { animation: none !important; } }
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
        <path className="la-house-crack-ground__fx-ground" d="M2 15L8.838 15C8.945 15 9.052 15.017 9.154 15.051L15.926 17.308C16.3 17.433 16.703 17.444 17.084 17.341L22 16" />
      </g>
    </svg>
  )
}

export default HouseCrackGroundIcon
