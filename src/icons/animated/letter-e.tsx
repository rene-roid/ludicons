import { useId, type SVGProps } from 'react'

export interface LetterEIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The three arms are pulled into the stem and shot back out one after another, top to bottom.
const css = `
.la-letter-e .la-letter-e__fx-line { opacity: 0; }
.la-letter-e:hover .la-letter-e__fx-line, .la-letter-e.la-on .la-letter-e__fx-line { opacity: 1; }
.la-letter-e .la-letter-e__fx-stand { opacity: 0; }
.la-letter-e:hover .la-letter-e__a1, .la-letter-e.la-on .la-letter-e__a1 { animation: la-letter-e-a1 1s both; }
.la-letter-e:hover .la-letter-e__a2, .la-letter-e.la-on .la-letter-e__a2 { animation: la-letter-e-a2 1s both; }
.la-letter-e:hover .la-letter-e__a3, .la-letter-e.la-on .la-letter-e__a3 { animation: la-letter-e-a3 1s both; }
.la-letter-e:hover .la-letter-e__whole, .la-letter-e.la-on .la-letter-e__whole { animation: la-letter-e-whole 1s both; }
.la-letter-e:hover .la-letter-e__fx-stand, .la-letter-e.la-on .la-letter-e__fx-stand { animation: la-letter-e-stand 1s both; }
@keyframes la-letter-e-a1 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 30% { transform: translateX(-10.5px); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  56%, 100% { transform: none; }
}
@keyframes la-letter-e-a2 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 46% { transform: translateX(-6.5px); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  74%, 100% { transform: none; }
}
@keyframes la-letter-e-a3 {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 62% { transform: translateX(-10.5px); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  96%, 100% { transform: none; }
}
@keyframes la-letter-e-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .1%, 99.9% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-letter-e-stand {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1%, 99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-e .la-letter-e__a1, .la-letter-e .la-letter-e__a2, .la-letter-e .la-letter-e__a3, .la-letter-e .la-letter-e__whole, .la-letter-e .la-letter-e__fx-stand { animation: none !important; } }
`

export function LetterEIcon({ size = 24, animate, className, ...props }: LetterEIconProps) {
  const id = `la-letter-e-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      <defs>
        <clipPath id={id}>
          <rect x="7" y="0" width="17" height="24" />
        </clipPath>
      </defs>
      <g className="la-letter-e__whole">
        <path d="M18 4H7a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h11" />
        <path d="M6 12h8" />
      </g>
      <g className="la-letter-e__fx-stand">
        <path className="la-letter-e__fx-line" d="M7 4a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1" />
        <g clipPath={`url(#${id})`}>
          <path className="la-letter-e__fx-line la-letter-e__a1" d="M-6 4h24" />
          <path className="la-letter-e__fx-line la-letter-e__a2" d="M-6 12h20" />
          <path className="la-letter-e__fx-line la-letter-e__a3" d="M-6 20h24" />
        </g>
      </g>
    </svg>
  )
}

export default LetterEIcon
