import type { SVGProps } from 'react'

export interface StickyNoteMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One line less: two lines are written on the note while the minus draws in, then it strikes out with force and the
// second line is wiped off; the first one runs out after it.
const css = `
.la-sticky-note-minus__fx-line-1, .la-sticky-note-minus__fx-line-2 { opacity: 0; }
.la-sticky-note-minus:hover .la-sticky-note-minus__note, .la-sticky-note-minus.la-on .la-sticky-note-minus__note { animation: la-sticky-note-minus-note .95s both; }
.la-sticky-note-minus:hover .la-sticky-note-minus__bar, .la-sticky-note-minus.la-on .la-sticky-note-minus__bar { animation: la-sticky-note-minus-bar .95s both; }
.la-sticky-note-minus:hover .la-sticky-note-minus__fx-line-1, .la-sticky-note-minus.la-on .la-sticky-note-minus__fx-line-1 { animation: la-sticky-note-minus-fx-line-1 .95s both, la-sticky-note-minus-fx-line-1-show .95s steps(1, end) both; }
.la-sticky-note-minus:hover .la-sticky-note-minus__fx-line-2, .la-sticky-note-minus.la-on .la-sticky-note-minus__fx-line-2 { animation: la-sticky-note-minus-fx-line-2 .95s both, la-sticky-note-minus-fx-line-2-show .95s steps(1, end) both; }
@keyframes la-sticky-note-minus-note {
  0%, 48.421% { transform: none; animation-timing-function: steps(1, end); }
  48.526%, 54.737% { transform: translateY(1px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  71.579%, 100% { transform: none; }
}
@keyframes la-sticky-note-minus-bar {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  15.789%, 42.105% { stroke-dasharray: .15 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.421%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-sticky-note-minus-fx-line-1 {
  0%, 10.526% { stroke-dasharray: .15 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  24.211%, 73.684% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  91.579%, 100% { stroke-dasharray: .2 3; stroke-dashoffset: -.85; }
}
@keyframes la-sticky-note-minus-fx-line-1-show {
  0% { opacity: 0; }
  10.526% { opacity: 1; }
  91.579%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-minus-fx-line-2 {
  0%, 21.053% { stroke-dasharray: .15 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  34.737%, 48.421% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  60%, 100% { stroke-dasharray: .15 3; stroke-dashoffset: 0; }
}
@keyframes la-sticky-note-minus-fx-line-2-show {
  0% { opacity: 0; }
  21.053% { opacity: 1; }
  60%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-sticky-note-minus .la-sticky-note-minus__note, .la-sticky-note-minus .la-sticky-note-minus__bar, .la-sticky-note-minus .la-sticky-note-minus__fx-line-1, .la-sticky-note-minus .la-sticky-note-minus__fx-line-2 { animation: none !important; } }
`

export function StickyNoteMinusIcon({ size = 24, animate, className, ...props }: StickyNoteMinusIconProps) {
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
      className={`la-sticky-note-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-sticky-note-minus__note">
        <path d="M21 14V9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.35" />
        <path d="M15 3v5a1 1 0 0 0 1 1h5" />
        <path className="la-sticky-note-minus__fx-line-1" pathLength={1} d="M7.5 12.5H14" />
        <path className="la-sticky-note-minus__fx-line-2" pathLength={1} d="M7.5 16.5h3.5" />
      </g>
      <path className="la-sticky-note-minus__bar" pathLength={1} d="M21 18h-6" />
    </svg>
  )
}

export default StickyNoteMinusIcon
