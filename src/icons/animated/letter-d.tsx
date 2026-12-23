import type { SVGProps } from 'react'

export interface LetterDIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It rolls over onto its round belly, rocks there once, and rolls back up onto its feet.
const css = `
.la-letter-d .la-letter-d__roll { transform-box: view-box; transform-origin: 11px 12px; }
.la-letter-d:hover .la-letter-d__roll, .la-letter-d.la-on .la-letter-d__roll { animation: la-letter-d-roll 1.15s both; }
@keyframes la-letter-d-roll {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: translateX(-.2px) rotate(-12deg); animation-timing-function: ease-in-out; }
  42% { transform: translateX(1.767px) rotate(106deg); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  58% { transform: translateX(1.2px) rotate(72deg); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  66% { transform: translateX(1.333px) rotate(80deg); animation-timing-function: ease-in-out; }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-d .la-letter-d__roll { animation: none !important; } }
`

export function LetterDIcon({ size = 24, animate, className, ...props }: LetterDIconProps) {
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
      className={`la-letter-d${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-d__roll" d="M11 4a8 8 0 0 1 0 16H6.406A.406.406 0 0 1 6 19.594V4.406A.406.406 0 0 1 6.406 4z" />
    </svg>
  )
}

export default LetterDIcon
