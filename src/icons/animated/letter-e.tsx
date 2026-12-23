import type { SVGProps } from 'react'

export interface LetterEIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The stem is rammed through its three arms to their far ends, so the E reads as a backwards E for a moment, and slides home.
// Stand-ins: the arms stay where they are (the short middle one is carried along by the stem) while the stem runs along them.
const css = `
.la-letter-e .la-letter-e__fx-stand, .la-letter-e .la-letter-e__fx-arms, .la-letter-e .la-letter-e__fx-mid, .la-letter-e .la-letter-e__fx-stem { opacity: 0; }
.la-letter-e:hover .la-letter-e__fx-arms, .la-letter-e.la-on .la-letter-e__fx-arms, .la-letter-e:hover .la-letter-e__fx-mid, .la-letter-e.la-on .la-letter-e__fx-mid, .la-letter-e:hover .la-letter-e__fx-stem, .la-letter-e.la-on .la-letter-e__fx-stem { opacity: 1; }
.la-letter-e .la-letter-e__fx-arms { transform-box: view-box; transform-origin: 18px 12px; }
.la-letter-e:hover .la-letter-e__whole, .la-letter-e.la-on .la-letter-e__whole { animation: la-letter-e-whole 1.05s both; }
.la-letter-e:hover .la-letter-e__fx-stand, .la-letter-e.la-on .la-letter-e__fx-stand { animation: la-letter-e-stand 1.05s both, la-letter-e-jolt 1.05s both; }
.la-letter-e:hover .la-letter-e__fx-stem, .la-letter-e.la-on .la-letter-e__fx-stem { animation: la-letter-e-stem 1.05s both; }
.la-letter-e:hover .la-letter-e__fx-mid, .la-letter-e.la-on .la-letter-e__fx-mid { animation: la-letter-e-mid 1.05s both; }
.la-letter-e:hover .la-letter-e__fx-arms, .la-letter-e.la-on .la-letter-e__fx-arms { animation: la-letter-e-arms 1.05s both; }
@keyframes la-letter-e-stem {
  0% { transform: none; animation-timing-function: cubic-bezier(.6,0,.9,.6); }
  30%, 48% { transform: translateX(12px); animation-timing-function: cubic-bezier(.5,0,.2,1); }
  88%, 100% { transform: none; }
}
@keyframes la-letter-e-mid {
  0% { transform: none; animation-timing-function: cubic-bezier(.6,0,.9,.6); }
  30%, 48% { transform: translateX(4px); animation-timing-function: cubic-bezier(.5,0,.2,1); }
  88%, 100% { transform: none; }
}
@keyframes la-letter-e-arms {
  0% { transform: scaleX(.917); animation-timing-function: linear; }
  10%, 74% { transform: none; animation-timing-function: linear; }
  88%, 100% { transform: scaleX(.917); }
}
@keyframes la-letter-e-jolt {
  0%, 29.9% { transform: none; animation-timing-function: linear; }
  34%, 48% { transform: translateX(2px); animation-timing-function: cubic-bezier(.5,0,.2,1); }
  88%, 100% { transform: none; }
}
@keyframes la-letter-e-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3%, 88% { opacity: 0; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 1; }
}
@keyframes la-letter-e-stand {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3%, 88% { opacity: 1; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-e .la-letter-e__whole, .la-letter-e .la-letter-e__fx-stand, .la-letter-e .la-letter-e__fx-stem, .la-letter-e .la-letter-e__fx-mid, .la-letter-e .la-letter-e__fx-arms { animation: none !important; } }
`

export function LetterEIcon({ size = 24, animate, className, ...props }: LetterEIconProps) {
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
      className={`la-letter-e${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-letter-e__whole">
        <path d="M18 4H7a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h11" />
        <path d="M6 12h8" />
      </g>
      <g className="la-letter-e__fx-stand">
        <path className="la-letter-e__fx-arms" d="M6 4h12M6 20h12" />
        <path className="la-letter-e__fx-mid" d="M6 12h8" />
        <path className="la-letter-e__fx-stem" d="M6 4v16" />
      </g>
    </svg>
  )
}

export default LetterEIcon
