import type { SVGProps } from 'react'

export interface PlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Adding up: the plus comes apart into four pieces that spread out as they turn, hang a beat, and slam together into one
// plus again, a quarter turn on. The pieces are stand-ins that match the two bars.
const css = `
.la-plus .la-plus__fx-parts { transform-box: view-box; transform-origin: 12px 12px; }
.la-plus .la-plus__fx-parts, .la-plus .la-plus__fx-n, .la-plus .la-plus__fx-e, .la-plus .la-plus__fx-s, .la-plus .la-plus__fx-w { opacity: 0; }
.la-plus:hover .la-plus__bars, .la-plus.la-on .la-plus__bars { animation: la-plus-hide .85s steps(1, end) both; }
.la-plus:hover .la-plus__fx-parts, .la-plus.la-on .la-plus__fx-parts { animation: la-plus-turn .85s both; }
.la-plus:hover .la-plus__fx-n, .la-plus.la-on .la-plus__fx-n { animation: la-plus-n .85s both; }
.la-plus:hover .la-plus__fx-e, .la-plus.la-on .la-plus__fx-e { animation: la-plus-e .85s both; }
.la-plus:hover .la-plus__fx-s, .la-plus.la-on .la-plus__fx-s { animation: la-plus-s .85s both; }
.la-plus:hover .la-plus__fx-w, .la-plus.la-on .la-plus__fx-w { animation: la-plus-w .85s both; }
@keyframes la-plus-hide {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-plus-turn {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  36% { opacity: 1; transform: rotate(45deg); animation-timing-function: linear; }
  56% { opacity: 1; transform: rotate(50deg); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  75%, 99.9% { opacity: 1; transform: rotate(90deg); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-plus-n {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  36%, 56% { opacity: 1; transform: translate(0px, -3.5px); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  75%, 99.9% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-plus-e {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  36%, 56% { opacity: 1; transform: translate(3.5px, 0px); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  75%, 99.9% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-plus-s {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  36%, 56% { opacity: 1; transform: translate(0px, 3.5px); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  75%, 99.9% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-plus-w {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  36%, 56% { opacity: 1; transform: translate(-3.5px, 0px); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  75%, 99.9% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-plus .la-plus__bars, .la-plus .la-plus__fx-parts, .la-plus .la-plus__fx-n, .la-plus .la-plus__fx-e, .la-plus .la-plus__fx-s, .la-plus .la-plus__fx-w { animation: none !important; } }
`

export function PlusIcon({ size = 24, animate, className, ...props }: PlusIconProps) {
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
      className={`la-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-plus__bars">
        <path d="M5 12h14" />
        <path d="M12 5v14" />
      </g>
      <g className="la-plus__fx-parts">
        <path className="la-plus__fx-n" d="M12 12V5" />
        <path className="la-plus__fx-e" d="M12 12h7" />
        <path className="la-plus__fx-s" d="M12 12v7" />
        <path className="la-plus__fx-w" d="M12 12H5" />
      </g>
    </svg>
  )
}

export default PlusIcon
