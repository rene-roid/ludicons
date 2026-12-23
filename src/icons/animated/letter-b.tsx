import { useId, type SVGProps } from 'react'

export interface LetterBIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The two bowls work like pistons on the stem: the upper one slides in as the lower one pushes out, then they swap and slide home.
const css = `
.la-letter-b .la-letter-b__fx-line { opacity: 0; }
.la-letter-b:hover .la-letter-b__fx-line, .la-letter-b.la-on .la-letter-b__fx-line { opacity: 1; }
.la-letter-b .la-letter-b__fx-stand { opacity: 0; }
.la-letter-b:hover .la-letter-b__top, .la-letter-b.la-on .la-letter-b__top { animation: la-letter-b-top 1.05s both; }
.la-letter-b:hover .la-letter-b__low, .la-letter-b.la-on .la-letter-b__low { animation: la-letter-b-low 1.05s both; }
.la-letter-b:hover .la-letter-b__whole, .la-letter-b.la-on .la-letter-b__whole { animation: la-letter-b-whole 1.05s both; }
.la-letter-b:hover .la-letter-b__fx-stand, .la-letter-b.la-on .la-letter-b__fx-stand { animation: la-letter-b-stand 1.05s both; }
@keyframes la-letter-b-top {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26%, 34% { transform: translateX(-6px); animation-timing-function: ease-in-out; }
  60%, 68% { transform: translateX(3px); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@keyframes la-letter-b-low {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26%, 34% { transform: translateX(2.6px); animation-timing-function: ease-in-out; }
  60%, 68% { transform: translateX(-7px); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@keyframes la-letter-b-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .1%, 99.9% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-letter-b-stand {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1%, 99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-b .la-letter-b__top, .la-letter-b .la-letter-b__low, .la-letter-b .la-letter-b__whole, .la-letter-b .la-letter-b__fx-stand { animation: none !important; } }
`

export function LetterBIcon({ size = 24, animate, className, ...props }: LetterBIconProps) {
  const id = `la-letter-b-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-letter-b${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={id}>
          <rect x="7" y="0" width="17" height="24" />
        </clipPath>
      </defs>
      <g className="la-letter-b__whole">
        <path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" />
      </g>
      <g className="la-letter-b__fx-stand">
        <path className="la-letter-b__fx-line" d="M7 4a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1M6 12h1" />
        <g clipPath={`url(#${id})`}>
          <path className="la-letter-b__fx-line la-letter-b__top" d="M-4 4h18a4 4 0 0 1 0 8H-4" />
          <path className="la-letter-b__fx-line la-letter-b__low" d="M-4 12h19a4 4 0 0 1 0 8H-4" />
        </g>
      </g>
    </svg>
  )
}

export default LetterBIcon
