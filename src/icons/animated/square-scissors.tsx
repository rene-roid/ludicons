import { type SVGProps } from 'react'

export interface SquareScissorsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snip, snip: the scissors open wide and shut twice, both blades turning about the screw where they cross, and ease
// back open to where they were.
const css = `
.la-square-scissors .la-square-scissors__up, .la-square-scissors .la-square-scissors__down { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-scissors:hover .la-square-scissors__up, .la-square-scissors.la-on .la-square-scissors__up { animation: la-square-scissors-up 1s both; }
.la-square-scissors:hover .la-square-scissors__down, .la-square-scissors.la-on .la-square-scissors__down { animation: la-square-scissors-down 1s both; }
@keyframes la-square-scissors-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18% { transform: rotate(15deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31%, 35% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  52% { transform: rotate(15deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  65%, 70% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-square-scissors-down {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31%, 35% { transform: rotate(15deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  52% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  65%, 70% { transform: rotate(15deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-scissors .la-square-scissors__up, .la-square-scissors .la-square-scissors__down { animation: none !important; } }
`

export function SquareScissorsIcon({ size = 24, animate, className, ...props }: SquareScissorsIconProps) {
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
      className={`la-square-scissors${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g className="la-square-scissors__down">
        <path d="m17 17-2.18-2.18" />
        <path d="M9.56 9.56 12 12" />
        <circle cx="8.5" cy="8.5" r="1.5" />
      </g>
      <g className="la-square-scissors__up">
        <path d="M9.56 14.44 17 7" />
        <circle cx="8.5" cy="15.5" r="1.5" />
      </g>
    </svg>
  )
}

export default SquareScissorsIcon
