import { type SVGProps } from 'react'

export interface HockeyStickIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Keeping it up: the puck drops onto the blade, the stick gives a little and bats it, and it floats back up to where
// it was.
const css = `
.la-hockey-stick .la-hockey-stick__stick { transform-box: view-box; transform-origin: 20px 4px; }
.la-hockey-stick:hover .la-hockey-stick__puck, .la-hockey-stick.la-on .la-hockey-stick__puck { animation: la-hockey-stick-puck 0.9s both; }
.la-hockey-stick:hover .la-hockey-stick__stick, .la-hockey-stick.la-on .la-hockey-stick__stick { animation: la-hockey-stick-stick 0.9s both; }
@keyframes la-hockey-stick-puck {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  27.78%, 32.22% { transform: translateY(5px); animation-timing-function: cubic-bezier(.15, .6, .4, 1); }
  91.11%, 100% { transform: none; }
}
@keyframes la-hockey-stick-stick {
  0%, 13.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.56% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  34.44% { transform: rotate(1deg); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  44.44% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.89%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-hockey-stick .la-hockey-stick__puck, .la-hockey-stick .la-hockey-stick__stick { animation: none !important; } }
`

export function HockeyStickIcon({ size = 24, animate, className, ...props }: HockeyStickIconProps) {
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
      className={`la-hockey-stick${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-hockey-stick__puck">
        <path d="M11 4v4c0 1.1-2.025 2-4.5 2S2 9.1 2 8V4" />
        <ellipse cx="6.5" cy="4" rx="4.5" ry="2" />
      </g>
      <g className="la-hockey-stick__stick">
        <path d="M18.21 3.106a2 2 0 0 1 3.579 1.789l-6.895 13.789A6 6 0 0 1 9.529 22H4.5a1 1 0 0 1 0-5h5.528a2 2 0 0 0 1.788-1.105z" />
        <path d="m18.59 11.295-3.578-1.789" />
        <path d="m20.79 6.895-3.578-1.789" />
        <path d="M7 17v5" />
      </g>
    </svg>
  )
}

export default HockeyStickIcon
