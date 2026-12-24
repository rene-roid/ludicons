import type { SVGProps } from 'react'

export interface LetterQPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Q and A: the tail is pulled out of the bowl to make room, a question mark is asked inside it, stroke first and dot
// after, and once it has been read it is taken back and the tail pokes in again.
const css = `
.la-letter-q-playful .la-letter-q-playful__fx-hook, .la-letter-q-playful .la-letter-q-playful__fx-dot { opacity: 0; }
.la-letter-q-playful .la-letter-q-playful__fx-dot { transform-box: view-box; transform-origin: 12px 15.6px; }
.la-letter-q-playful:hover .la-letter-q-playful__tail, .la-letter-q-playful.la-on .la-letter-q-playful__tail { animation: la-letter-q-playful-tail 1.15s both; }
.la-letter-q-playful:hover .la-letter-q-playful__fx-hook, .la-letter-q-playful.la-on .la-letter-q-playful__fx-hook { animation: la-letter-q-playful-ask 1.15s both; }
.la-letter-q-playful:hover .la-letter-q-playful__fx-dot, .la-letter-q-playful.la-on .la-letter-q-playful__fx-dot { animation: la-letter-q-playful-dot 1.15s both; }
@keyframes la-letter-q-playful-tail {
  0%, 3% { stroke-dasharray: 7.2 9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16%, 80% { stroke-dasharray: 3.2 9; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  93%, 100% { stroke-dasharray: 7.2 9; }
}
@keyframes la-letter-q-playful-ask {
  0%, 14% { opacity: 0; stroke-dasharray: .1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  14.1% { opacity: 1; stroke-dasharray: .1 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 66% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -.92; animation-timing-function: steps(1, end); }
  82.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: -.92; }
}
@keyframes la-letter-q-playful-dot {
  0%, 35.9% { opacity: 0; transform: translateY(-2px); animation-timing-function: steps(1, end); }
  36% { opacity: 1; transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43%, 84% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-q-playful .la-letter-q-playful__tail, .la-letter-q-playful .la-letter-q-playful__fx-hook, .la-letter-q-playful .la-letter-q-playful__fx-dot { animation: none !important; } }
`

export function LetterQPlayfulIcon({ size = 24, animate, className, ...props }: LetterQPlayfulIconProps) {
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
      className={`la-letter-q-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="8" />
      <path className="la-letter-q-playful__tail" d="m20 20-5-5" />
      <path className="la-letter-q-playful__fx-hook" pathLength={1} d="M9.7 9.4a2.35 2.35 0 0 1 4.6.7c0 1.6-2.3 2-2.3 2.6" />
      <path className="la-letter-q-playful__fx-dot" d="M12 15.9h.01" />
    </svg>
  )
}

export default LetterQPlayfulIcon
