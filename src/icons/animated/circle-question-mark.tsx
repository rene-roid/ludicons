import { useId } from 'react'
import type { SVGProps } from 'react'

export interface CircleQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A-ha!: the hook of the question mark is reeled into its own foot and shoots up straight as an exclamation mark, and the
// whole circle lights up solid with the answer; then the light goes out and the doubt curls back up.
const css = `
.la-circle-question-mark .la-circle-question-mark__fx-stem, .la-circle-question-mark .la-circle-question-mark__fx-lit { opacity: 0; }
.la-circle-question-mark:hover .la-circle-question-mark__hook, .la-circle-question-mark.la-on .la-circle-question-mark__hook { animation: la-circle-question-mark-reel 1.2s both; }
.la-circle-question-mark:hover .la-circle-question-mark__fx-stem, .la-circle-question-mark.la-on .la-circle-question-mark__fx-stem { animation: la-circle-question-mark-stem-on 1.2s both, la-circle-question-mark-shoot 1.2s both; }
.la-circle-question-mark:hover .la-circle-question-mark__mark, .la-circle-question-mark.la-on .la-circle-question-mark__mark { animation: la-circle-question-mark-blank 1.2s both; }
.la-circle-question-mark:hover .la-circle-question-mark__fx-lit, .la-circle-question-mark.la-on .la-circle-question-mark__fx-lit { animation: la-circle-question-mark-lit 1.2s both; }
@keyframes la-circle-question-mark-reel {
  0%, 5% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23% { stroke-dasharray: 1.05 3; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  69% { stroke-dasharray: 1.05 3; stroke-dashoffset: -1.02; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  92%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-circle-question-mark-stem-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  17% { opacity: 1; animation-timing-function: steps(1, end); }
  70% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-circle-question-mark-shoot {
  0%, 17% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  29%, 62% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.05; }
}
@keyframes la-circle-question-mark-blank {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  30% { opacity: 0; animation-timing-function: steps(1, end); }
  62% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-circle-question-mark-lit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30% { opacity: 1; animation-timing-function: steps(1, end); }
  62% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-question-mark .la-circle-question-mark__hook, .la-circle-question-mark .la-circle-question-mark__fx-stem, .la-circle-question-mark .la-circle-question-mark__mark, .la-circle-question-mark .la-circle-question-mark__fx-lit { animation: none !important; } }
`

export function CircleQuestionMarkIcon({ size = 24, animate, className, ...props }: CircleQuestionMarkIconProps) {
  const id = `la-circle-question-mark-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-circle-question-mark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-answer`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M12 13V6.5M12 17h.01" stroke="#000" strokeWidth={2.4} />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <path className="la-circle-question-mark__fx-lit" d="M1 12a11 11 0 1 0 22 0a11 11 0 1 0-22 0z" fill="currentColor" stroke="none" mask={`url(#${id}-answer)`} />
      <g className="la-circle-question-mark__mark">
        <path className="la-circle-question-mark__hook" pathLength={1} d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
        <path className="la-circle-question-mark__fx-stem" pathLength={1} d="M12 13V6.5" />
        <path d="M12 17h.01" />
      </g>
    </svg>
  )
}

export default CircleQuestionMarkIcon
