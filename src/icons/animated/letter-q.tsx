import type { SVGProps } from 'react'

export interface LetterQIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It wags its tail and its body sways against it: one big swing round under the bowl to the other side, one back past where it started, and home.
const css = `
.la-letter-q .la-letter-q__tail { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-q:hover .la-letter-q__tail, .la-letter-q.la-on .la-letter-q__tail { animation: la-letter-q-tail 1.1s both; }
.la-letter-q:hover .la-letter-q__sway, .la-letter-q.la-on .la-letter-q__sway { animation: la-letter-q-sway 1.1s both; }
@keyframes la-letter-q-tail {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  34% { transform: rotate(88deg) translate(-.4px, -.4px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  68% { transform: rotate(-42deg) translate(-.4px, -.4px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  96%, 100% { transform: none; }
}
@keyframes la-letter-q-sway {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  34% { transform: translateX(2px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  68% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-q .la-letter-q__tail, .la-letter-q .la-letter-q__sway { animation: none !important; } }
`

export function LetterQIcon({ size = 24, animate, className, ...props }: LetterQIconProps) {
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
      className={`la-letter-q${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-letter-q__sway">
        <circle cx="12" cy="12" r="8" />
        <path className="la-letter-q__tail" d="m20 20-5-5" />
      </g>
    </svg>
  )
}

export default LetterQIcon
