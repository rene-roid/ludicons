import type { SVGProps } from 'react'

export interface MergeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two become one: the arrow is wound down to where the branches meet, both branches fill up bold from the bottom at the same
// time, and where they meet the arrow shoots up with the strength of both.
const css = `
.la-merge .la-merge__fx-run-l, .la-merge .la-merge__fx-run-r { opacity: 0; }
.la-merge:hover .la-merge__main, .la-merge.la-on .la-merge__main { animation: la-merge-main 0.95s both; }
.la-merge:hover .la-merge__head, .la-merge.la-on .la-merge__head { animation: la-merge-head 0.95s both; }
.la-merge:hover .la-merge__side, .la-merge.la-on .la-merge__side { animation: la-merge-side 0.95s both; }
.la-merge:hover .la-merge__fx-run-l, .la-merge.la-on .la-merge__fx-run-l { animation: la-merge-run-l 0.95s both; }
.la-merge:hover .la-merge__fx-run-r, .la-merge.la-on .la-merge__fx-run-r { animation: la-merge-run-r 0.95s both; }
@keyframes la-merge-main {
  0% { stroke-dasharray: 1.05 1.1; stroke-dashoffset: 0; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.053% { stroke-dasharray: 1.05 1.1; stroke-dashoffset: -.39; stroke-width: 2; animation-timing-function: steps(1, end); }
  44.737% { stroke-dasharray: 1.05 1.1; stroke-dashoffset: -.39; stroke-width: 3.4; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.842%, 70% { stroke-dasharray: 1.05 1.1; stroke-dashoffset: 0; stroke-width: 3.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.737%, 100% { stroke-dasharray: 1.05 1.1; stroke-dashoffset: 0; stroke-width: 2; }
}
@keyframes la-merge-head {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.053%, 44.737% { transform: translateY(9px); stroke-width: 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.842%, 70% { transform: translateY(.6px); stroke-width: 3.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.737%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-merge-side {
  0% { stroke-width: 2; animation-timing-function: steps(1, end); }
  44.737%, 70% { stroke-width: 3.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.737%, 100% { stroke-width: 2; }
}
@keyframes la-merge-run-l {
  0% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  15% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.4, 0, .8, .7); }
  44.737% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: .22; animation-timing-function: steps(1, end); }
  45%, 100% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: .22; }
}
@keyframes la-merge-run-r {
  0% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  15% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.4, 0, .8, .7); }
  44.737% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  45%, 100% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-merge .la-merge__main, .la-merge .la-merge__head, .la-merge .la-merge__side, .la-merge .la-merge__fx-run-l, .la-merge .la-merge__fx-run-r { animation: none !important; } }
`

export function MergeIcon({ size = 24, animate, className, ...props }: MergeIconProps) {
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
      className={`la-merge${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-merge__head" d="m8 6 4-4 4 4" />
      <path className="la-merge__main" pathLength={1} d="M12 2v10.3a4 4 0 0 1-1.172 2.872L4 22" />
      <path className="la-merge__side" d="m20 22-5-5" />
      <path className="la-merge__fx-run-l" pathLength={1} strokeWidth={3.4} d="m4 22 6.828-6.828A4 4 0 0 0 12 12.3" />
      <path className="la-merge__fx-run-r" pathLength={1} strokeWidth={3.4} d="m20 22-5-5" />
    </svg>
  )
}

export default MergeIcon
