import type { SVGProps } from 'react'

export interface LetterYIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A cheer: it lets its arms drop out to the sides and throws them up in the air.
const css = `
.la-letter-y .la-letter-y__fx-line { opacity: 0; }
.la-letter-y:hover .la-letter-y__fx-line, .la-letter-y.la-on .la-letter-y__fx-line { opacity: 1; }
.la-letter-y .la-letter-y__l { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-y .la-letter-y__r { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-y .la-letter-y__fx-stand { opacity: 0; }
.la-letter-y:hover .la-letter-y__l, .la-letter-y.la-on .la-letter-y__l { animation: la-letter-y-l 1.05s both; }
.la-letter-y:hover .la-letter-y__r, .la-letter-y.la-on .la-letter-y__r { animation: la-letter-y-r 1.05s both; }
.la-letter-y:hover .la-letter-y__whole, .la-letter-y.la-on .la-letter-y__whole { animation: la-letter-y-whole 1.05s both; }
.la-letter-y:hover .la-letter-y__fx-stand, .la-letter-y.la-on .la-letter-y__fx-stand { animation: la-letter-y-stand 1.05s both; }
@keyframes la-letter-y-l {
  0% { transform: none; animation-timing-function: ease-in-out; }
  32%, 46% { transform: rotate(-57deg); animation-timing-function: cubic-bezier(.6,0,.3,1); }
  66% { transform: rotate(14deg); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@keyframes la-letter-y-r {
  0% { transform: none; animation-timing-function: ease-in-out; }
  32%, 46% { transform: rotate(57deg); animation-timing-function: cubic-bezier(.6,0,.3,1); }
  66% { transform: rotate(-14deg); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@keyframes la-letter-y-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .1%, 99.9% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-letter-y-stand {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1%, 99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-y .la-letter-y__l, .la-letter-y .la-letter-y__r, .la-letter-y .la-letter-y__whole, .la-letter-y .la-letter-y__fx-stand { animation: none !important; } }
`

export function LetterYIcon({ size = 24, animate, className, ...props }: LetterYIconProps) {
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
      className={`la-letter-y${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-letter-y__whole">
        <path d="M12 12v8" />
        <path d="m6 4 6 8 6-8" />
      </g>
      <g className="la-letter-y__fx-stand">
        <path className="la-letter-y__fx-line" d="M12 12v8" />
        <path className="la-letter-y__fx-line la-letter-y__l" d="M12 12 6 4" />
        <path className="la-letter-y__fx-line la-letter-y__r" d="m12 12 6-8" />
      </g>
    </svg>
  )
}

export default LetterYIcon
