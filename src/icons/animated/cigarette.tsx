import type { SVGProps } from 'react'

export interface CigaretteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tapping off the ash: the cigarette is held by the filter and tapped twice, its lit end jerking down and back; on the
// second tap the ash at the tip breaks off and falls away, tumbling and fading, while the smoke keeps curling up. Then a
// new tip of ash builds back up round the end, starting as a short stroke.
// The cigarette turns about the fingers on the filter (4, 15), low on the left so its left end never swings past the
// frame edge. The ash shares the cigarette's turn exactly until it breaks off at the bottom of the second tap, then
// keeps that tilt and falls straight down.
const css = `
.la-cigarette .la-cigarette__stick { transform-box: view-box; transform-origin: 4px 15px; }
.la-cigarette .la-cigarette__ash { transform-box: view-box; transform-origin: 4px 15px; }
.la-cigarette:hover .la-cigarette__stick, .la-cigarette.la-on .la-cigarette__stick { animation: la-cigarette-tap 1.2s both; }
.la-cigarette:hover .la-cigarette__ash, .la-cigarette.la-on .la-cigarette__ash { animation: la-cigarette-ash 1.2s both; }
.la-cigarette:hover .la-cigarette__grow, .la-cigarette.la-on .la-cigarette__grow { animation: la-cigarette-grow 1.2s both; }
.la-cigarette:hover .la-cigarette__smoke-a, .la-cigarette.la-on .la-cigarette__smoke-a { animation: la-cigarette-smoke 1.2s both; }
.la-cigarette:hover .la-cigarette__smoke-b, .la-cigarette.la-on .la-cigarette__smoke-b { animation: la-cigarette-smoke .9s .3s both; }
@keyframes la-cigarette-tap {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 100% { transform: none; }
}
@keyframes la-cigarette-ash {
  0% { transform: translate(0px, 0px) rotate(0deg); opacity: 1; animation-timing-function: ease-in-out; }
  10% { transform: translate(0px, 0px) rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15% { transform: translate(0px, 0px) rotate(7deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { transform: translate(0px, 0px) rotate(-3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30% { transform: translate(0px, 0px) rotate(9deg); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  42% { opacity: 1; animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  54% { transform: translate(.6px, 3.4px) rotate(9deg); opacity: 0; animation-timing-function: steps(1, end); }
  54.1%, 100% { transform: translate(0px, 0px) rotate(0deg); opacity: 1; }
}
@keyframes la-cigarette-grow {
  0%, 54% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  54.1% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .7; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cigarette-smoke {
  0% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  45% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.6; animation-timing-function: linear; }
  55% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: -1.5; animation-timing-function: ease-out; }
  100% { stroke-dasharray: 1.05 1.2; stroke-dashoffset: -2.25; }
}
@media (prefers-reduced-motion: reduce) { .la-cigarette .la-cigarette__stick, .la-cigarette .la-cigarette__ash, .la-cigarette .la-cigarette__grow, .la-cigarette .la-cigarette__smoke-a, .la-cigarette .la-cigarette__smoke-b { animation: none !important; } }
`

export function CigaretteIcon({ size = 24, animate, className, ...props }: CigaretteIconProps) {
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
      className={`la-cigarette${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-cigarette__stick">
        <path d="M17 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h14" />
        <path d="M7 12v4" />
      </g>
      <g className="la-cigarette__ash">
        <path className="la-cigarette__grow" pathLength={1} d="M21 16a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
      </g>
      <path className="la-cigarette__smoke-a" pathLength={1} d="M18 8c0-2.5-2-2.5-2-5" />
      <path className="la-cigarette__smoke-b" pathLength={1} d="M22 8c0-2.5-2-2.5-2-5" />
    </svg>
  )
}

export default CigaretteIcon
