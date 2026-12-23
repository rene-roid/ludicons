import type { SVGProps } from 'react'

export interface LetterHIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A pump: one post goes up while the other goes down, the crossbar tilting between them, then they swap and level out.
const css = `
.la-letter-h .la-letter-h__bar { transform-box: fill-box; transform-origin: center; }
.la-letter-h:hover .la-letter-h__left, .la-letter-h.la-on .la-letter-h__left { animation: la-letter-h-left 1.1s both; }
.la-letter-h:hover .la-letter-h__right, .la-letter-h.la-on .la-letter-h__right { animation: la-letter-h-right 1.1s both; }
.la-letter-h:hover .la-letter-h__bar, .la-letter-h.la-on .la-letter-h__bar { animation: la-letter-h-bar 1.1s both; }
@keyframes la-letter-h-left {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26%, 32% { transform: translateY(-2.7px); animation-timing-function: ease-in-out; }
  60%, 66% { transform: translateY(2.7px); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@keyframes la-letter-h-right {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26%, 32% { transform: translateY(2.7px); animation-timing-function: ease-in-out; }
  60%, 66% { transform: translateY(-2.7px); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@keyframes la-letter-h-bar {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26%, 32% { transform: rotate(24.2deg); animation-timing-function: ease-in-out; }
  60%, 66% { transform: rotate(-24.2deg); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-h .la-letter-h__left, .la-letter-h .la-letter-h__right, .la-letter-h .la-letter-h__bar { animation: none !important; } }
`

export function LetterHIcon({ size = 24, animate, className, ...props }: LetterHIconProps) {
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
      className={`la-letter-h${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-h__right" d="M18 20V4" />
      <path className="la-letter-h__bar" d="M6 12h12" />
      <path className="la-letter-h__left" d="M6 20V4" />
    </svg>
  )
}

export default LetterHIcon
