import type { SVGProps } from 'react'

export interface StickyNotePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One line more: a line is written on the note while the plus draws in to its middle, then the plus strikes out with
// force, one bar and then the other, and adds a second line; then both run out.
const css = `
.la-sticky-note-plus__fx-line-1, .la-sticky-note-plus__fx-line-2 { opacity: 0; }
.la-sticky-note-plus:hover .la-sticky-note-plus__note, .la-sticky-note-plus.la-on .la-sticky-note-plus__note { animation: la-sticky-note-plus-note .95s both; }
.la-sticky-note-plus:hover .la-sticky-note-plus__tall, .la-sticky-note-plus.la-on .la-sticky-note-plus__tall { animation: la-sticky-note-plus-tall .95s both, la-sticky-note-plus-tall-hide .95s steps(1, end) both; }
.la-sticky-note-plus:hover .la-sticky-note-plus__wide, .la-sticky-note-plus.la-on .la-sticky-note-plus__wide { animation: la-sticky-note-plus-wide .95s both; }
.la-sticky-note-plus:hover .la-sticky-note-plus__fx-line-1, .la-sticky-note-plus.la-on .la-sticky-note-plus__fx-line-1 { animation: la-sticky-note-plus-fx-line-1 .95s both, la-sticky-note-plus-fx-line-1-show .95s steps(1, end) both; }
.la-sticky-note-plus:hover .la-sticky-note-plus__fx-line-2, .la-sticky-note-plus.la-on .la-sticky-note-plus__fx-line-2 { animation: la-sticky-note-plus-fx-line-2 .95s both, la-sticky-note-plus-fx-line-2-show .95s steps(1, end) both; }
@keyframes la-sticky-note-plus-note {
  0%, 46.316% { transform: none; animation-timing-function: steps(1, end); }
  46.421%, 52.632% { transform: translateY(1px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  69.474%, 100% { transform: none; }
}
@keyframes la-sticky-note-plus-tall {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  15.789%, 46.316% { stroke-dasharray: .1 3; stroke-dashoffset: -.45; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.737%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-sticky-note-plus-tall-hide {
  0% { opacity: 1; }
  15.789% { opacity: 0; }
  46.316%, 100% { opacity: 1; }
}
@keyframes la-sticky-note-plus-wide {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  15.789%, 36.842% { stroke-dasharray: .1 3; stroke-dashoffset: -.45; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.263%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-sticky-note-plus-fx-line-1 {
  0%, 10.526% { stroke-dasharray: .15 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  24.211%, 73.684% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  89.474%, 100% { stroke-dasharray: .2 3; stroke-dashoffset: -.85; }
}
@keyframes la-sticky-note-plus-fx-line-1-show {
  0% { opacity: 0; }
  10.526% { opacity: 1; }
  89.474%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-plus-fx-line-2 {
  0%, 48.421% { stroke-dasharray: .15 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  62.105%, 80% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  94.737%, 100% { stroke-dasharray: .2 3; stroke-dashoffset: -.85; }
}
@keyframes la-sticky-note-plus-fx-line-2-show {
  0% { opacity: 0; }
  48.421% { opacity: 1; }
  94.737%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-sticky-note-plus .la-sticky-note-plus__note, .la-sticky-note-plus .la-sticky-note-plus__tall, .la-sticky-note-plus .la-sticky-note-plus__wide, .la-sticky-note-plus .la-sticky-note-plus__fx-line-1, .la-sticky-note-plus .la-sticky-note-plus__fx-line-2 { animation: none !important; } }
`

export function StickyNotePlusIcon({ size = 24, animate, className, ...props }: StickyNotePlusIconProps) {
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
      className={`la-sticky-note-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-sticky-note-plus__note">
        <path d="M21 12.356V9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.355" />
        <path d="M15 3v5a1 1 0 0 0 1 1h5" />
        <path className="la-sticky-note-plus__fx-line-1" pathLength={1} d="M7.5 12.5H14" />
        <path className="la-sticky-note-plus__fx-line-2" pathLength={1} d="M7.5 16.5h3.5" />
      </g>
      <path className="la-sticky-note-plus__tall" pathLength={1} d="M18 15v6" />
      <path className="la-sticky-note-plus__wide" pathLength={1} d="M21 18h-6" />
    </svg>
  )
}

export default StickyNotePlusIcon
