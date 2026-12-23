import type { SVGProps } from 'react'

export interface LetterXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scissors: the two strokes open on their crossing point and snip shut, twice.
const css = `
.la-letter-x .la-letter-x__one { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-x .la-letter-x__two { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-x:hover .la-letter-x__one, .la-letter-x.la-on .la-letter-x__one { animation: la-letter-x-one 1.1s both; }
.la-letter-x:hover .la-letter-x__two, .la-letter-x.la-on .la-letter-x__two { animation: la-letter-x-two 1.1s both; }
@keyframes la-letter-x-one {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  32%, 36% { transform: rotate(-22deg); animation-timing-function: ease-in-out; }
  54% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  68%, 72% { transform: rotate(-22deg); animation-timing-function: ease-in-out; }
  96%, 100% { transform: none; }
}
@keyframes la-letter-x-two {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  32%, 36% { transform: rotate(22deg); animation-timing-function: ease-in-out; }
  54% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  68%, 72% { transform: rotate(22deg); animation-timing-function: ease-in-out; }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-x .la-letter-x__one, .la-letter-x .la-letter-x__two { animation: none !important; } }
`

export function LetterXIcon({ size = 24, animate, className, ...props }: LetterXIconProps) {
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
      className={`la-letter-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-x__one" d="M18 4 6 20" />
      <path className="la-letter-x__two" d="m6 4 12 16" />
    </svg>
  )
}

export default LetterXIcon
