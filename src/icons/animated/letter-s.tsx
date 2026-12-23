import type { SVGProps } from 'react'

export interface LetterSIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It sways its hips: the upper and lower bowls slide opposite ways along the spine, swap sides, and line up again.
const css = `
.la-letter-s .la-letter-s__fx-line { opacity: 0; }
.la-letter-s:hover .la-letter-s__fx-line, .la-letter-s.la-on .la-letter-s__fx-line { opacity: 1; }
.la-letter-s .la-letter-s__spine { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-s .la-letter-s__fx-stand { opacity: 0; }
.la-letter-s:hover .la-letter-s__up, .la-letter-s.la-on .la-letter-s__up { animation: la-letter-s-up 1.1s both; }
.la-letter-s:hover .la-letter-s__low, .la-letter-s.la-on .la-letter-s__low { animation: la-letter-s-low 1.1s both; }
.la-letter-s:hover .la-letter-s__spine, .la-letter-s.la-on .la-letter-s__spine { animation: la-letter-s-spine 1.1s both; }
.la-letter-s:hover .la-letter-s__whole, .la-letter-s.la-on .la-letter-s__whole { animation: la-letter-s-whole 1.1s both; }
.la-letter-s:hover .la-letter-s__fx-stand, .la-letter-s.la-on .la-letter-s__fx-stand { animation: la-letter-s-stand 1.1s both; }
@keyframes la-letter-s-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  24% { transform: translateX(-2.7px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  56% { transform: translateX(2.7px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  90%, 100% { transform: none; }
}
@keyframes la-letter-s-low {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  24% { transform: translateX(2.7px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  56% { transform: translateX(-2.7px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  90%, 100% { transform: none; }
}
@keyframes la-letter-s-spine {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  24% { transform: scaleX(2.35); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  56% { transform: scaleX(.05); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  90%, 100% { transform: none; }
}
@keyframes la-letter-s-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .1%, 99.9% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-letter-s-stand {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1%, 99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-s .la-letter-s__up, .la-letter-s .la-letter-s__low, .la-letter-s .la-letter-s__spine, .la-letter-s .la-letter-s__whole, .la-letter-s .la-letter-s__fx-stand { animation: none !important; } }
`

export function LetterSIcon({ size = 24, animate, className, ...props }: LetterSIconProps) {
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
      className={`la-letter-s${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-letter-s__whole">
        <path d="M17 4h-7a4 4 0 0 0 0 8h4a4 4 0 0 1 0 8H6" />
      </g>
      <g className="la-letter-s__fx-stand">
        <path className="la-letter-s__fx-line la-letter-s__spine" strokeLinecap="butt" d="M10 12h4" />
        <path className="la-letter-s__fx-line la-letter-s__up" d="M17 4h-7a4 4 0 0 0 0 8" />
        <path className="la-letter-s__fx-line la-letter-s__low" d="M14 12a4 4 0 0 1 0 8H6" />
      </g>
    </svg>
  )
}

export default LetterSIcon
