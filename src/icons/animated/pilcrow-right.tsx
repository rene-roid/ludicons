import type { SVGProps } from 'react'

export interface PilcrowRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Text that runs to the right: the arrow backs up to where the line begins and the paragraph mark is inked in; then it runs
// to the right, leaving a line of words behind it, and the words close up into its shaft as the ink dries.
const css = `
.la-pilcrow-right .la-pilcrow-right__fx-ink, .la-pilcrow-right .la-pilcrow-right__fx-word-1, .la-pilcrow-right .la-pilcrow-right__fx-word-2 { opacity: 0; }
.la-pilcrow-right:hover .la-pilcrow-right__arrow, .la-pilcrow-right.la-on .la-pilcrow-right__arrow { animation: la-pilcrow-right-arrow 1.1s both; }
.la-pilcrow-right:hover .la-pilcrow-right__shaft, .la-pilcrow-right.la-on .la-pilcrow-right__shaft { animation: la-pilcrow-right-shaft 1.1s both; }
.la-pilcrow-right:hover .la-pilcrow-right__fx-word-1, .la-pilcrow-right.la-on .la-pilcrow-right__fx-word-1 { animation: la-pilcrow-right-word-1 1.1s both; }
.la-pilcrow-right:hover .la-pilcrow-right__fx-word-2, .la-pilcrow-right.la-on .la-pilcrow-right__fx-word-2 { animation: la-pilcrow-right-word-2 1.1s both; }
.la-pilcrow-right:hover .la-pilcrow-right__fx-ink, .la-pilcrow-right.la-on .la-pilcrow-right__fx-ink { animation: la-pilcrow-right-ink 1.1s steps(1, end) both; }
@keyframes la-pilcrow-right-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  24%, 36% { transform: translateX(-15.5px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  58%, 100% { transform: none; }
}
@keyframes la-pilcrow-right-shaft {
  0% { stroke-dasharray: 27 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  24%, 80% { stroke-dasharray: 10.2 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  80.1%, 100% { stroke-dasharray: 27 60; stroke-dashoffset: 0; }
}
@keyframes la-pilcrow-right-word-1 {
  0%, 37.9% { opacity: 0; stroke-dasharray: 3 60; animation-timing-function: steps(1, end); }
  38%, 72% { opacity: 1; stroke-dasharray: 3 60; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  80% { opacity: 1; stroke-dasharray: 7 60; animation-timing-function: steps(1, end); }
  81%, 100% { opacity: 0; stroke-dasharray: 7 60; }
}
@keyframes la-pilcrow-right-word-2 {
  0%, 44.9% { opacity: 0; stroke-dasharray: 4.5 60; animation-timing-function: steps(1, end); }
  45%, 72% { opacity: 1; stroke-dasharray: 4.5 60; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  80% { opacity: 1; stroke-dasharray: 8.5 60; animation-timing-function: steps(1, end); }
  81%, 100% { opacity: 0; stroke-dasharray: 8.5 60; }
}
@keyframes la-pilcrow-right-ink {
  0% { opacity: 0; }
  26% { opacity: 1; }
  78%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-pilcrow-right .la-pilcrow-right__arrow, .la-pilcrow-right .la-pilcrow-right__shaft, .la-pilcrow-right .la-pilcrow-right__fx-word-1, .la-pilcrow-right .la-pilcrow-right__fx-word-2, .la-pilcrow-right .la-pilcrow-right__fx-ink { animation: none !important; } }
`

export function PilcrowRightIcon({ size = 24, animate, className, ...props }: PilcrowRightIconProps) {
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
      className={`la-pilcrow-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M10 3v11" />
      <path d="M10 9H7a1 1 0 0 1 0-6h8" />
      <path d="M14 3v11" />
      <path className="la-pilcrow-right__fx-ink" fill="currentColor" d="M10 9H7a1 1 0 0 1 0-6h3z" />
      <path className="la-pilcrow-right__fx-word-1" d="M2 18H9" />
      <path className="la-pilcrow-right__fx-word-2" d="M9 18H17.5" />
      <g className="la-pilcrow-right__arrow">
        <path className="la-pilcrow-right__shaft" d="m18 14 4 4H2" />
        <path d="m22 18-4 4" />
      </g>
    </svg>
  )
}

export default PilcrowRightIcon
