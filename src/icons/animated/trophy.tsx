import { useId, type SVGProps } from 'react'

export interface TrophyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Champions: the cup is drawn down onto its stem, then thrust up and held aloft at a tilt, filling with a golden
// shine from the bottom up; a gleam sweeps across it, then it is set down straight and the shine sinks away.
const css = `
.la-trophy .la-trophy__all { transform-box: view-box; transform-origin: 12px 13px; }
.la-trophy .la-trophy__fx-shine { opacity: 0; }
.la-trophy:hover .la-trophy__all, .la-trophy.la-on .la-trophy__all { animation: la-trophy-all 1.2s both; }
.la-trophy:hover .la-trophy__cup, .la-trophy.la-on .la-trophy__cup { animation: la-trophy-cup 1.2s both; }
.la-trophy:hover .la-trophy__stem, .la-trophy.la-on .la-trophy__stem { animation: la-trophy-stem 1.2s both; }
.la-trophy:hover .la-trophy__fx-shine, .la-trophy.la-on .la-trophy__fx-shine { animation: la-trophy-shine 1.2s both; }
.la-trophy:hover .la-trophy__level, .la-trophy.la-on .la-trophy__level { animation: la-trophy-level 1.2s both; }
.la-trophy:hover .la-trophy__gleam, .la-trophy.la-on .la-trophy__gleam { animation: la-trophy-gleam 1.2s both; }
@keyframes la-trophy-all {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17%, 21% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  37%, 64% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-trophy-cup {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17%, 21% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  33%, 100% { transform: none; }
}
@keyframes la-trophy-stem {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17%, 21% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: -0.2; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  33%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; }
}
@keyframes la-trophy-shine {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22% { opacity: 1; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; }
}
@keyframes la-trophy-level {
  0%, 22% { transform: translateY(15px); animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  39%, 70% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  90% { transform: translateY(15px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-trophy-gleam {
  0%, 40% { transform: translateX(-12px); animation-timing-function: cubic-bezier(.3, .2, .7, .8); }
  68% { transform: translateX(12px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-trophy .la-trophy__all, .la-trophy .la-trophy__cup, .la-trophy .la-trophy__stem, .la-trophy .la-trophy__fx-shine, .la-trophy .la-trophy__level, .la-trophy .la-trophy__gleam { animation: none !important; } }
`

export function TrophyIcon({ size = 24, animate, className, ...props }: TrophyIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const maskId = `la-trophy-mask-${uid}`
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
      className={`la-trophy${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect className="la-trophy__level" x="0" y="2" width="24" height="16" fill="#fff" stroke="none" />
          <path className="la-trophy__gleam" stroke="#000" strokeWidth={2.6} d="M15 -1 9 18" />
        </mask>
      </defs>
      <g className="la-trophy__all">
        <path className="la-trophy__stem" pathLength={1} d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2" />
        <path className="la-trophy__stem" pathLength={1} d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2" />
        <path d="M4 22h16" />
        <g className="la-trophy__cup">
          <g mask={`url(#${maskId})`}>
            <path className="la-trophy__fx-shine" fill="currentColor" stroke="none" d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" />
          </g>
          <path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3" />
          <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" />
          <path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3" />
        </g>
      </g>
    </svg>
  )
}

export default TrophyIcon
