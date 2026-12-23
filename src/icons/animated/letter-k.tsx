import type { SVGProps } from 'react'

export interface LetterKIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A high kick: the leg draws back, kicks up level while the body leans away from it, and is set down again.
const css = `
.la-letter-k .la-letter-k__body { transform-box: view-box; transform-origin: 6px 20px; }
.la-letter-k .la-letter-k__leg { transform-box: view-box; transform-origin: 9px 12px; }
.la-letter-k:hover .la-letter-k__body, .la-letter-k.la-on .la-letter-k__body { animation: la-letter-k-body 1s both; }
.la-letter-k:hover .la-letter-k__leg, .la-letter-k.la-on .la-letter-k__leg { animation: la-letter-k-leg 1s both; }
@keyframes la-letter-k-body {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22% { transform: rotate(3deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  38%, 52% { transform: rotate(-9deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@keyframes la-letter-k-leg {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22% { transform: rotate(16deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  38%, 52% { transform: rotate(-41deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-k .la-letter-k__body, .la-letter-k .la-letter-k__leg { animation: none !important; } }
`

export function LetterKIcon({ size = 24, animate, className, ...props }: LetterKIconProps) {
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
      className={`la-letter-k${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-letter-k__body">
        <path d="M17 4 6 15" />
        <path d="M6 20V4" />
        <path className="la-letter-k__leg" d="m9 12 8 8" />
      </g>
    </svg>
  )
}

export default LetterKIcon
