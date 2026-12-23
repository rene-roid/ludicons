import type { SVGProps } from 'react'

export interface LetterLIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It taps its foot twice, the foot hinged at the heel.
const css = `
.la-letter-l .la-letter-l__fx-line { opacity: 0; }
.la-letter-l:hover .la-letter-l__fx-line, .la-letter-l.la-on .la-letter-l__fx-line { opacity: 1; }
.la-letter-l .la-letter-l__foot { transform-box: view-box; transform-origin: 7px 20px; }
.la-letter-l .la-letter-l__stem { transform-box: view-box; transform-origin: 6px 20px; }
.la-letter-l .la-letter-l__fx-stand { opacity: 0; }
.la-letter-l:hover .la-letter-l__foot, .la-letter-l.la-on .la-letter-l__foot { animation: la-letter-l-foot .95s both; }
.la-letter-l:hover .la-letter-l__stem, .la-letter-l.la-on .la-letter-l__stem { animation: la-letter-l-stem .95s both; }
.la-letter-l:hover .la-letter-l__whole, .la-letter-l.la-on .la-letter-l__whole { animation: la-letter-l-whole .95s both; }
.la-letter-l:hover .la-letter-l__fx-stand, .la-letter-l.la-on .la-letter-l__fx-stand { animation: la-letter-l-stand .95s both; }
@keyframes la-letter-l-foot {
  0% { transform: none; animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  22% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  38%, 44% { transform: none; animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  66% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  84%, 100% { transform: none; }
}
@keyframes la-letter-l-stem {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  38%, 44% { transform: none; animation-timing-function: ease-in-out; }
  66% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  84%, 100% { transform: none; }
}
@keyframes la-letter-l-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .1%, 99.9% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-letter-l-stand {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1%, 99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-l .la-letter-l__foot, .la-letter-l .la-letter-l__stem, .la-letter-l .la-letter-l__whole, .la-letter-l .la-letter-l__fx-stand { animation: none !important; } }
`

export function LetterLIcon({ size = 24, animate, className, ...props }: LetterLIconProps) {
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
      className={`la-letter-l${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-letter-l__whole">
        <path d="M6 4v15a1 1 0 0 0 1 1h11" />
      </g>
      <g className="la-letter-l__fx-stand">
        <path className="la-letter-l__fx-line la-letter-l__stem" d="M6 4v15a1 1 0 0 0 1 1" />
        <path className="la-letter-l__fx-line la-letter-l__foot" d="M7 20h11" />
      </g>
    </svg>
  )
}

export default LetterLIcon
