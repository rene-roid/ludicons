import type { SVGProps } from 'react'

export interface AirplayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Now playing on the TV: the triangle ducks, shoots up into the screen, tips over into a solid play button as the
// frame closes under it, plays for a moment, and drops back down to its place.
const css = `
.la-airplay .la-airplay__tri { transform-box: view-box; transform-origin: 12px 19px; }
.la-airplay .la-airplay__fx-sill { opacity: 0; }
.la-airplay:hover .la-airplay__tri, .la-airplay.la-on .la-airplay__tri { animation: la-airplay-tri 1.15s both; }
.la-airplay:hover .la-airplay__fx-sill, .la-airplay.la-on .la-airplay__fx-sill { animation: la-airplay-sill 1.15s both; }
@keyframes la-airplay-tri {
  0% { transform: none; fill: transparent; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  11% { transform: translateY(1px); fill: transparent; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  36% { transform: translate(-.6px, -9px) rotate(90deg) scale(.72); fill: currentColor; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: translate(-.6px, -9px) rotate(90deg) scale(.84); fill: currentColor; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  54%, 64% { transform: translate(-.6px, -9px) rotate(90deg) scale(.72); fill: currentColor; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  90%, 100% { transform: none; fill: transparent; }
}
@keyframes la-airplay-sill {
  0% { opacity: 0; stroke-dasharray: .02 2; animation-timing-function: steps(1, end); }
  27% { opacity: 1; stroke-dasharray: .02 2; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  37%, 62% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  70% { opacity: 1; stroke-dasharray: .02 2; animation-timing-function: steps(1, end); }
  70.1%, 100% { opacity: 0; stroke-dasharray: .02 2; }
}
@media (prefers-reduced-motion: reduce) { .la-airplay .la-airplay__tri, .la-airplay .la-airplay__fx-sill { animation: none !important; } }
`

export function AirplayIcon({ size = 24, animate, className, ...props }: AirplayIconProps) {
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
      className={`la-airplay${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1" />
      {/* closes the bottom of the screen while the picture is on */}
      <path className="la-airplay__fx-sill" pathLength={1} d="M5 17h7" />
      <path className="la-airplay__fx-sill" pathLength={1} d="M19 17h-7" />
      <path className="la-airplay__tri" d="m12 15 5 6H7Z" />
    </svg>
  )
}

export default AirplayIcon
