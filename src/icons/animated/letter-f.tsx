import type { SVGProps } from 'react'

export interface LetterFIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A railway semaphore: both arms drop on their hinges at the mast, hang, and are pulled back up level.
const css = `
.la-letter-f .la-letter-f__fx-line { opacity: 0; }
.la-letter-f:hover .la-letter-f__fx-line, .la-letter-f.la-on .la-letter-f__fx-line { opacity: 1; }
.la-letter-f .la-letter-f__hi { transform-box: view-box; transform-origin: 7px 4px; }
.la-letter-f .la-letter-f__mid { transform-box: view-box; transform-origin: 6px 12px; }
.la-letter-f .la-letter-f__fx-stand { opacity: 0; }
.la-letter-f:hover .la-letter-f__hi, .la-letter-f.la-on .la-letter-f__hi { animation: la-letter-f-hi 1s both; }
.la-letter-f:hover .la-letter-f__mid, .la-letter-f.la-on .la-letter-f__mid { animation: la-letter-f-mid 1s both; }
.la-letter-f:hover .la-letter-f__whole, .la-letter-f.la-on .la-letter-f__whole { animation: la-letter-f-whole 1s both; }
.la-letter-f:hover .la-letter-f__fx-stand, .la-letter-f.la-on .la-letter-f__fx-stand { animation: la-letter-f-stand 1s both; }
@keyframes la-letter-f-hi {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  34%, 50% { transform: rotate(46deg); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  86%, 100% { transform: none; }
}
@keyframes la-letter-f-mid {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  40%, 56% { transform: rotate(46deg); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  92%, 100% { transform: none; }
}
@keyframes la-letter-f-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .1%, 99.9% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-letter-f-stand {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1%, 99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-f .la-letter-f__hi, .la-letter-f .la-letter-f__mid, .la-letter-f .la-letter-f__whole, .la-letter-f .la-letter-f__fx-stand { animation: none !important; } }
`

export function LetterFIcon({ size = 24, animate, className, ...props }: LetterFIconProps) {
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
      className={`la-letter-f${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-letter-f__whole">
        <path d="M6 12h8" />
        <path d="M6 20V5a1 1 0 0 1 1-1h11" />
      </g>
      <g className="la-letter-f__fx-stand">
        <path className="la-letter-f__fx-line" d="M6 20V5a1 1 0 0 1 1-1" />
        <path className="la-letter-f__fx-line la-letter-f__hi" d="M7 4h11" />
        <path className="la-letter-f__fx-line la-letter-f__mid" d="M6 12h8" />
      </g>
    </svg>
  )
}

export default LetterFIcon
