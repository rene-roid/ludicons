import type { SVGProps } from 'react'

export interface SquarePiIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pi is half a turn: the letter swings pi radians round and stops standing on its head, holds a beat, then swings another
// pi radians on round to land on its feet. It draws in a little while it turns so its corners clear the frame.
const css = `
.la-square-pi .la-square-pi__pi { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-pi:hover .la-square-pi__pi, .la-square-pi.la-on .la-square-pi__pi { animation: la-square-pi-half-turn 1.15s both; }
@keyframes la-square-pi-half-turn {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(-14deg) scale(.88); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42%, 53% { transform: rotate(180deg) scale(.88); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83% { transform: rotate(360deg) scale(.88); animation-timing-function: ease-out; }
  94%, 99% { transform: rotate(360deg); animation-timing-function: step-end; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-pi .la-square-pi__pi { animation: none !important; } }
`

export function SquarePiIcon({ size = 24, animate, className, ...props }: SquarePiIconProps) {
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
      className={`la-square-pi${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g className="la-square-pi__pi">
        <path d="M7 7h10" />
        <path d="M10 7v10" />
        <path d="M16 17a2 2 0 0 1-2-2V7" />
      </g>
    </svg>
  )
}

export default SquarePiIcon
