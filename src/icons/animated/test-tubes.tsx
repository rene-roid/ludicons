import { type SVGProps, useId } from 'react'

export interface TestTubesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Siphon: the left tube turns dark and its liquid arches over in three big gulps into the right one, one level
// dropping while the other climbs almost to the brim; then the right one clears and the left is topped up again.
const css = `
.la-test-tubes { overflow: visible; }
.la-test-tubes__fx-brew-l, .la-test-tubes__fx-brew-r, .la-test-tubes__fx-stream { opacity: 0; }
.la-test-tubes:hover .la-test-tubes__line-l, .la-test-tubes.la-on .la-test-tubes__line-l { animation: la-test-tubes-line-l 1.25s both; }
.la-test-tubes:hover .la-test-tubes__line-r, .la-test-tubes.la-on .la-test-tubes__line-r { animation: la-test-tubes-line-r 1.25s both; }
.la-test-tubes:hover .la-test-tubes__fx-brew-l, .la-test-tubes.la-on .la-test-tubes__fx-brew-l { animation: la-test-tubes-brew-l 1.25s both; }
.la-test-tubes:hover .la-test-tubes__fx-brew-r, .la-test-tubes.la-on .la-test-tubes__fx-brew-r { animation: la-test-tubes-brew-r 1.25s both; }
.la-test-tubes:hover .la-test-tubes__fx-stream, .la-test-tubes.la-on .la-test-tubes__fx-stream { animation: la-test-tubes-stream 1.25s both; }
@keyframes la-test-tubes-line-l {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  8.8% { opacity: 0; transform: translateY(6px); animation-timing-function: steps(1, end); }
  70.4% { opacity: 1; transform: translateY(6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.6%, 100% { opacity: 1; transform: none; }
}
@keyframes la-test-tubes-line-r {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  38.4% { opacity: 0; animation-timing-function: steps(1, end); }
  87.2%, 100% { opacity: 1; }
}
@keyframes la-test-tubes-brew-l {
  0% { opacity: 0; transform: translateY(23px); animation-timing-function: steps(1, end); }
  0.8% { opacity: 1; transform: translateY(23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.6% { opacity: 1; transform: translateY(12px); }
  20.8% { opacity: 1; transform: translateY(12px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.2% { opacity: 1; transform: translateY(24px); animation-timing-function: steps(1, end); }
  55.28%, 100% { opacity: 0; transform: translateY(24px); }
}
@keyframes la-test-tubes-brew-r {
  0% { opacity: 0; transform: translateY(23px); animation-timing-function: steps(1, end); }
  28% { opacity: 1; transform: translateY(23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.4% { opacity: 1; transform: translateY(5px); }
  72% { opacity: 1; transform: translateY(5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.2% { opacity: 1; transform: translateY(24px); animation-timing-function: steps(1, end); }
  95.28%, 100% { opacity: 0; transform: translateY(24px); }
}
@keyframes la-test-tubes-stream {
  0% { opacity: 0; stroke-dasharray: .14 .3 .14 .3 .14 3; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  13.6% { opacity: 1; stroke-dasharray: .14 .3 .14 .3 .14 3; stroke-dashoffset: 1.1; animation-timing-function: linear; }
  64% { opacity: 1; stroke-dasharray: .14 .3 .14 .3 .14 3; stroke-dashoffset: -1.08; animation-timing-function: steps(1, end); }
  64.08%, 100% { opacity: 0; stroke-dasharray: .14 .3 .14 .3 .14 3; stroke-dashoffset: -1.08; }
}
@media (prefers-reduced-motion: reduce) { .la-test-tubes .la-test-tubes__line-l, .la-test-tubes .la-test-tubes__line-r, .la-test-tubes .la-test-tubes__fx-brew-l, .la-test-tubes .la-test-tubes__fx-brew-r, .la-test-tubes .la-test-tubes__fx-stream { animation: none !important; } }
`

export function TestTubesIcon({ size = 24, animate, className, ...props }: TestTubesIconProps) {
  const id = `la-test-tubes-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-test-tubes${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-left`}><path d="M9 2v17.5A2.5 2.5 0 0 1 6.5 22 2.5 2.5 0 0 1 4 19.5V2z" /></clipPath>
        <clipPath id={`${id}-right`}><path d="M20 2v17.5a2.5 2.5 0 0 1-2.5 2.5 2.5 2.5 0 0 1-2.5-2.5V2z" /></clipPath>
        <clipPath id={`${id}-mouths`}><rect x="0" y="-20" width="24" height="21.5" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-mouths)`}>
        <path className="la-test-tubes__fx-stream" pathLength={1} strokeWidth={3.6} d="M6.5 5V.5C6.5-5.5 17.5-5.5 17.5.5V5" />
      </g>
      <g clipPath={`url(#${id}-left)`}>
        <path className="la-test-tubes__line-l" d="M9 16H4" />
        <path className="la-test-tubes__fx-brew-l" fill="currentColor" stroke="none" d="M0 0c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0 4 1.5 6 0V26H0z" />
      </g>
      <g clipPath={`url(#${id}-right)`}>
        <path className="la-test-tubes__line-r" d="M20 16h-5" />
        <path className="la-test-tubes__fx-brew-r" fill="currentColor" stroke="none" d="M0 0c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0 4 1.5 6 0V26H0z" />
      </g>
      <path d="M9 2v17.5A2.5 2.5 0 0 1 6.5 22 2.5 2.5 0 0 1 4 19.5V2" />
      <path d="M20 2v17.5a2.5 2.5 0 0 1-2.5 2.5 2.5 2.5 0 0 1-2.5-2.5V2" />
      <path d="M3 2h7" />
      <path d="M14 2h7" />
    </svg>
  )
}

export default TestTubesIcon
