import type { SVGProps } from 'react'

export interface PilcrowLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Text that runs to the left: the arrow backs up to where the line begins and the paragraph mark is inked in; then it runs
// to the left, leaving a line of words behind it, and the words close up into its shaft as the ink dries.
const css = `
.la-pilcrow-left .la-pilcrow-left__fx-ink, .la-pilcrow-left .la-pilcrow-left__fx-word-1, .la-pilcrow-left .la-pilcrow-left__fx-word-2 { opacity: 0; }
.la-pilcrow-left:hover .la-pilcrow-left__arrow, .la-pilcrow-left.la-on .la-pilcrow-left__arrow { animation: la-pilcrow-left-arrow 1.1s both; }
.la-pilcrow-left:hover .la-pilcrow-left__shaft, .la-pilcrow-left.la-on .la-pilcrow-left__shaft { animation: la-pilcrow-left-shaft 1.1s both; }
.la-pilcrow-left:hover .la-pilcrow-left__fx-word-1, .la-pilcrow-left.la-on .la-pilcrow-left__fx-word-1 { animation: la-pilcrow-left-word-1 1.1s both; }
.la-pilcrow-left:hover .la-pilcrow-left__fx-word-2, .la-pilcrow-left.la-on .la-pilcrow-left__fx-word-2 { animation: la-pilcrow-left-word-2 1.1s both; }
.la-pilcrow-left:hover .la-pilcrow-left__fx-ink, .la-pilcrow-left.la-on .la-pilcrow-left__fx-ink { animation: la-pilcrow-left-ink 1.1s steps(1, end) both; }
@keyframes la-pilcrow-left-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  24%, 36% { transform: translateX(15.5px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  58%, 100% { transform: none; }
}
@keyframes la-pilcrow-left-shaft {
  0% { stroke-dasharray: 27 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  24%, 80% { stroke-dasharray: 10.2 60; stroke-dashoffset: -15.5; animation-timing-function: steps(1, end); }
  80.1%, 100% { stroke-dasharray: 27 60; stroke-dashoffset: 0; }
}
@keyframes la-pilcrow-left-word-1 {
  0%, 37.9% { opacity: 0; stroke-dasharray: 3 60; animation-timing-function: steps(1, end); }
  38%, 72% { opacity: 1; stroke-dasharray: 3 60; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  80% { opacity: 1; stroke-dasharray: 7 60; animation-timing-function: steps(1, end); }
  81%, 100% { opacity: 0; stroke-dasharray: 7 60; }
}
@keyframes la-pilcrow-left-word-2 {
  0%, 44.9% { opacity: 0; stroke-dasharray: 4.5 60; animation-timing-function: steps(1, end); }
  45%, 72% { opacity: 1; stroke-dasharray: 4.5 60; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  80% { opacity: 1; stroke-dasharray: 8.5 60; animation-timing-function: steps(1, end); }
  81%, 100% { opacity: 0; stroke-dasharray: 8.5 60; }
}
@keyframes la-pilcrow-left-ink {
  0% { opacity: 0; }
  26% { opacity: 1; }
  78%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-pilcrow-left .la-pilcrow-left__arrow, .la-pilcrow-left .la-pilcrow-left__shaft, .la-pilcrow-left .la-pilcrow-left__fx-word-1, .la-pilcrow-left .la-pilcrow-left__fx-word-2, .la-pilcrow-left .la-pilcrow-left__fx-ink { animation: none !important; } }
`

export function PilcrowLeftIcon({ size = 24, animate, className, ...props }: PilcrowLeftIconProps) {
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
      className={`la-pilcrow-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M14 3v11" />
      <path d="M14 9h-3a3 3 0 0 1 0-6h9" />
      <path d="M18 3v11" />
      <path className="la-pilcrow-left__fx-ink" fill="currentColor" d="M14 9h-3a3 3 0 0 1 0-6h3z" />
      <path className="la-pilcrow-left__fx-word-1" d="M22 18H15" />
      <path className="la-pilcrow-left__fx-word-2" d="M15 18H6.5" />
      <g className="la-pilcrow-left__arrow">
        <path className="la-pilcrow-left__shaft" d="M22 18H2l4-4" />
        <path d="m6 22-4-4" />
      </g>
    </svg>
  )
}

export default PilcrowLeftIcon
