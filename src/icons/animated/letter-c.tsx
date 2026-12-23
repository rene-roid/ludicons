import type { SVGProps } from 'react'

export interface LetterCIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A ring being closed: the gap yawns wide, the two tips snap round until they meet and it reads as an O, and it is opened up again.
const css = `
.la-letter-c .la-letter-c__fx-line { opacity: 0; }
.la-letter-c:hover .la-letter-c__fx-line, .la-letter-c.la-on .la-letter-c__fx-line { opacity: 1; }
.la-letter-c .la-letter-c__fx-stand { opacity: 0; }
.la-letter-c:hover .la-letter-c__up, .la-letter-c.la-on .la-letter-c__up { animation: la-letter-c-up 1s both; }
.la-letter-c:hover .la-letter-c__down, .la-letter-c.la-on .la-letter-c__down { animation: la-letter-c-down 1s both; }
.la-letter-c:hover .la-letter-c__whole, .la-letter-c.la-on .la-letter-c__whole { animation: la-letter-c-whole 1s both; }
.la-letter-c:hover .la-letter-c__fx-stand, .la-letter-c.la-on .la-letter-c__fx-stand { animation: la-letter-c-stand 1s both; }
@keyframes la-letter-c-up {
  0% { stroke-dasharray: 138.6 400; animation-timing-function: ease-in-out; }
  26% { stroke-dasharray: 92 400; animation-timing-function: cubic-bezier(.6,0,1,.6); }
  42%, 56% { stroke-dasharray: 180 400; animation-timing-function: ease-in-out; }
  94%, 100% { stroke-dasharray: 138.6 400; }
}
@keyframes la-letter-c-down {
  0% { stroke-dasharray: 138.6 400; animation-timing-function: ease-in-out; }
  26% { stroke-dasharray: 92 400; animation-timing-function: cubic-bezier(.6,0,1,.6); }
  42%, 56% { stroke-dasharray: 180 400; animation-timing-function: ease-in-out; }
  94%, 100% { stroke-dasharray: 138.6 400; }
}
@keyframes la-letter-c-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .1%, 99.9% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-letter-c-stand {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1%, 99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-c .la-letter-c__up, .la-letter-c .la-letter-c__down, .la-letter-c .la-letter-c__whole, .la-letter-c .la-letter-c__fx-stand { animation: none !important; } }
`

export function LetterCIcon({ size = 24, animate, className, ...props }: LetterCIconProps) {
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
      className={`la-letter-c${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-letter-c__whole">
        <path d="M19 6.708a8 8 0 1 0 0 10.584" />
      </g>
      <g className="la-letter-c__fx-stand">
        <path className="la-letter-c__fx-line la-letter-c__up" pathLength={180} d="M5 12a8 8 0 0 1 16 0" />
        <path className="la-letter-c__fx-line la-letter-c__down" pathLength={180} d="M5 12a8 8 0 0 0 16 0" />
      </g>
    </svg>
  )
}

export default LetterCIcon
