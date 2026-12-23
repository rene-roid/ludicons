import type { SVGProps } from 'react'

export interface EarbudsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stereo test: the left bud plays, solid, with sound waves running out of its tip, then the right one, then both of
// them together.
const css = `
.la-earbuds { overflow: visible; }
.la-earbuds .la-earbuds__fx-bud-l, .la-earbuds .la-earbuds__fx-bud-r, .la-earbuds .la-earbuds__fx-near-l, .la-earbuds .la-earbuds__fx-far-l, .la-earbuds .la-earbuds__fx-near-r, .la-earbuds .la-earbuds__fx-far-r { opacity: 0; }
.la-earbuds:hover .la-earbuds__fx-bud-l, .la-earbuds.la-on .la-earbuds__fx-bud-l { animation: la-earbuds-bud-l 1.15s both; }
.la-earbuds:hover .la-earbuds__fx-bud-r, .la-earbuds.la-on .la-earbuds__fx-bud-r { animation: la-earbuds-bud-r 1.15s both; }
.la-earbuds:hover .la-earbuds__fx-near-l, .la-earbuds.la-on .la-earbuds__fx-near-l { animation: la-earbuds-near-l 1.15s both; }
.la-earbuds:hover .la-earbuds__fx-far-l, .la-earbuds.la-on .la-earbuds__fx-far-l { animation: la-earbuds-far-l 1.15s both; }
.la-earbuds:hover .la-earbuds__fx-near-r, .la-earbuds.la-on .la-earbuds__fx-near-r { animation: la-earbuds-near-r 1.15s both; }
.la-earbuds:hover .la-earbuds__fx-far-r, .la-earbuds.la-on .la-earbuds__fx-far-r { animation: la-earbuds-far-r 1.15s both; }
@keyframes la-earbuds-bud-l {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3% { opacity: 1; animation-timing-function: steps(1, end); }
  27% { opacity: 0; animation-timing-function: steps(1, end); }
  59% { opacity: 1; animation-timing-function: steps(1, end); }
  84% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-earbuds-bud-r {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  31% { opacity: 1; animation-timing-function: steps(1, end); }
  55% { opacity: 0; animation-timing-function: steps(1, end); }
  59% { opacity: 1; animation-timing-function: steps(1, end); }
  84% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-earbuds-near-l {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6% { opacity: 1; animation-timing-function: steps(1, end); }
  20% { opacity: 0; animation-timing-function: steps(1, end); }
  62% { opacity: 1; animation-timing-function: steps(1, end); }
  76% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-earbuds-far-l {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13% { opacity: 1; animation-timing-function: steps(1, end); }
  27% { opacity: 0; animation-timing-function: steps(1, end); }
  69% { opacity: 1; animation-timing-function: steps(1, end); }
  83% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-earbuds-near-r {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  34% { opacity: 1; animation-timing-function: steps(1, end); }
  48% { opacity: 0; animation-timing-function: steps(1, end); }
  62% { opacity: 1; animation-timing-function: steps(1, end); }
  76% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-earbuds-far-r {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  41% { opacity: 1; animation-timing-function: steps(1, end); }
  55% { opacity: 0; animation-timing-function: steps(1, end); }
  69% { opacity: 1; animation-timing-function: steps(1, end); }
  83% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-earbuds .la-earbuds__fx-bud-l, .la-earbuds .la-earbuds__fx-bud-r, .la-earbuds .la-earbuds__fx-near-l, .la-earbuds .la-earbuds__fx-far-l, .la-earbuds .la-earbuds__fx-near-r, .la-earbuds .la-earbuds__fx-far-r { animation: none !important; } }
`

export function EarbudsIcon({ size = 24, animate, className, ...props }: EarbudsIconProps) {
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
      className={`la-earbuds${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M18 3a4 4 90 0 0-4 4v12a2 2 90 0 0 4 0v-8a5 5 90 0 0 3.75-1.693 1 1 90 0 0 .25-.661V5.354a1 1 90 0 0-.25-.661A5 5 90 0 0 18 3" />
      <path d="M6 3a4 4 0 0 1 4 4v12a2 2 0 0 1-4 0v-8a5 5 0 0 1-3.75-1.693A1 1 0 0 1 2 8.646V5.354a1 1 0 0 1 .25-.661A5 5 0 0 1 6 3" />
      {/* the buds filled in while they play, and the sound coming out of their tips */}
      <path className="la-earbuds__fx-bud-l" fill="currentColor" d="M6 3a4 4 0 0 1 4 4v12a2 2 0 0 1-4 0v-8a5 5 0 0 1-3.75-1.693A1 1 0 0 1 2 8.646V5.354a1 1 0 0 1 .25-.661A5 5 0 0 1 6 3" />
      <path className="la-earbuds__fx-bud-r" fill="currentColor" d="M18 3a4 4 90 0 0-4 4v12a2 2 90 0 0 4 0v-8a5 5 90 0 0 3.75-1.693 1 1 90 0 0 .25-.661V5.354a1 1 90 0 0-.25-.661A5 5 90 0 0 18 3" />
      <path className="la-earbuds__fx-near-l" d="M-.9 4.2a5 5 0 0 0 0 5.6" />
      <path className="la-earbuds__fx-far-l" d="M-3.9 2.6a8 8 0 0 0 0 8.8" />
      <path className="la-earbuds__fx-near-r" d="M24.9 4.2a5 5 0 0 1 0 5.6" />
      <path className="la-earbuds__fx-far-r" d="M27.9 2.6a8 8 0 0 1 0 8.8" />
    </svg>
  )
}

export default EarbudsIcon
