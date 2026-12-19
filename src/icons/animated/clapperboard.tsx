import type { SVGProps } from 'react'

export interface ClapperboardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Action!: the clapper stick is raised a touch further, then slammed shut about its hinge at the board's top-left
// corner, accelerating, until it lies flat on the board (16.2°, the angle Lucide draws it open at); the clack knocks
// the whole slate down, it stays shut a beat and the stick is lifted back open.
const css = `
.la-clapperboard .la-clapperboard__stick { transform-box: view-box; transform-origin: 3px 11px; }
.la-clapperboard:hover .la-clapperboard__stick, .la-clapperboard.la-on .la-clapperboard__stick { animation: la-clapperboard-clap 1s both; }
.la-clapperboard:hover .la-clapperboard__slate, .la-clapperboard.la-on .la-clapperboard__slate { animation: la-clapperboard-jolt 1s both; }
@keyframes la-clapperboard-clap {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  31%, 52% { transform: rotate(16.2deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@keyframes la-clapperboard-jolt {
  0%, 31% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { transform: translateY(1px); animation-timing-function: ease-in-out; }
  52%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clapperboard .la-clapperboard__stick, .la-clapperboard .la-clapperboard__slate { animation: none !important; } }
`

export function ClapperboardIcon({ size = 24, animate, className, ...props }: ClapperboardIconProps) {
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
      className={`la-clapperboard${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-clapperboard__slate">
        <g className="la-clapperboard__stick">
          <path d="m12.296 3.464 3.02 3.956" />
          <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z" />
          <path d="m6.18 5.276 3.1 3.899" />
        </g>
        <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      </g>
    </svg>
  )
}

export default ClapperboardIcon
