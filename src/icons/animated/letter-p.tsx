import type { SVGProps } from 'react'

export interface LetterPIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A flag on its pole: the bowl slides down the stem to the foot, so it reads as a b, and is hoisted back up.
const css = `
.la-letter-p .la-letter-p__fx-line { opacity: 0; }
.la-letter-p:hover .la-letter-p__fx-line, .la-letter-p.la-on .la-letter-p__fx-line { opacity: 1; }
.la-letter-p .la-letter-p__fx-stand { opacity: 0; }
.la-letter-p:hover .la-letter-p__bowl, .la-letter-p.la-on .la-letter-p__bowl { animation: la-letter-p-bowl 1.1s both; }
.la-letter-p:hover .la-letter-p__whole, .la-letter-p.la-on .la-letter-p__whole { animation: la-letter-p-whole 1.1s both; }
.la-letter-p:hover .la-letter-p__fx-stand, .la-letter-p.la-on .la-letter-p__fx-stand { animation: la-letter-p-stand 1.1s both; }
@keyframes la-letter-p-bowl {
  0% { transform: none; animation-timing-function: cubic-bezier(.6,0,1,.6); }
  32%, 46% { transform: translateY(8px); animation-timing-function: cubic-bezier(.5,0,.2,1); }
  90%, 100% { transform: none; }
}
@keyframes la-letter-p-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .1%, 99.9% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-letter-p-stand {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1%, 99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-p .la-letter-p__bowl, .la-letter-p .la-letter-p__whole, .la-letter-p .la-letter-p__fx-stand { animation: none !important; } }
`

export function LetterPIcon({ size = 24, animate, className, ...props }: LetterPIconProps) {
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
      className={`la-letter-p${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-letter-p__whole">
        <path d="M6 12h8a4 4 0 0 0 0-8H7a1 1 0 0 0-1 1v15" />
      </g>
      <g className="la-letter-p__fx-stand">
        <path className="la-letter-p__fx-line" d="M6 20V4.6" />
        <path className="la-letter-p__fx-line la-letter-p__bowl" d="M6 12h8a4 4 0 0 0 0-8H7a1 1 0 0 0-1 1z" />
      </g>
    </svg>
  )
}

export default LetterPIcon
