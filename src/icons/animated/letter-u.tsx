import type { SVGProps } from 'react'

export interface LetterUIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A U-turn: the stroke gathers at the top of one stem, drives down, round the bend and up the other, then stretches back.
const css = `
.la-letter-u:hover .la-letter-u__road, .la-letter-u.la-on .la-letter-u__road { animation: la-letter-u-road 1.15s both; }
@keyframes la-letter-u-road {
  0% { stroke-dasharray: 1.06 3; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  24% { stroke-dasharray: .48 3; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  60%, 66% { stroke-dasharray: .54 3; stroke-dashoffset: -.52; animation-timing-function: ease-in-out; }
  94%, 100% { stroke-dasharray: 1.06 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-u .la-letter-u__road { animation: none !important; } }
`

export function LetterUIcon({ size = 24, animate, className, ...props }: LetterUIconProps) {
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
      className={`la-letter-u${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-u__road" pathLength={1} d="M6 4v10a6 6 0 0 0 12 0V4" />
    </svg>
  )
}

export default LetterUIcon
