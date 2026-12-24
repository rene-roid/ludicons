import { type SVGProps, useId } from 'react'

export interface StickyNoteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A note is made: its corner is peeled up wide and pressed down flat again, and as it sticks two lines of text are
// written on it; then they run out.
const css = `
.la-sticky-note__fold, .la-sticky-note__fx-edge, .la-sticky-note__fx-off { transform-box: view-box; transform-origin: 21px 3px; }
.la-sticky-note__fx-off, .la-sticky-note__fx-edge, .la-sticky-note__fx-line-1, .la-sticky-note__fx-line-2 { opacity: 0; }
.la-sticky-note:hover .la-sticky-note__note, .la-sticky-note.la-on .la-sticky-note__note { animation: la-sticky-note-note 1s both; }
.la-sticky-note:hover .la-sticky-note__fold, .la-sticky-note.la-on .la-sticky-note__fold { animation: la-sticky-note-fold 1s both; }
.la-sticky-note:hover .la-sticky-note__fx-edge, .la-sticky-note.la-on .la-sticky-note__fx-edge { animation: la-sticky-note-fx-edge 1s both, la-sticky-note-fx-edge-show 1s steps(1, end) both; }
.la-sticky-note:hover .la-sticky-note__fx-off, .la-sticky-note.la-on .la-sticky-note__fx-off { animation: la-sticky-note-fx-off 1s both, la-sticky-note-fx-off-show 1s steps(1, end) both; }
.la-sticky-note:hover .la-sticky-note__fx-line-1, .la-sticky-note.la-on .la-sticky-note__fx-line-1 { animation: la-sticky-note-fx-line-1 1s both, la-sticky-note-fx-line-1-show 1s steps(1, end) both; }
.la-sticky-note:hover .la-sticky-note__fx-line-2, .la-sticky-note.la-on .la-sticky-note__fx-line-2 { animation: la-sticky-note-fx-line-2 1s both, la-sticky-note-fx-line-2-show 1s steps(1, end) both; }
@keyframes la-sticky-note-note {
  0%, 40% { transform: none; animation-timing-function: steps(1, end); }
  40.1%, 46% { transform: translateY(1px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  62%, 100% { transform: none; }
}
@keyframes la-sticky-note-fold {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  22%, 26% { transform: scale(1.8); stroke-width: 1.11px; animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  40%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-sticky-note-fx-edge {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  22%, 26% { transform: scale(1.8); stroke-width: 1.11px; animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  40%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-sticky-note-fx-edge-show {
  0% { opacity: 0; }
  .1% { opacity: 1; }
  40%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-fx-off {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  22%, 26% { transform: scale(1.8); stroke-width: 1.11px; animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  40%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-sticky-note-fx-off-show {
  0% { opacity: 0; }
  .1% { opacity: 1; }
  40%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-fx-line-1 {
  0%, 40% { stroke-dasharray: .15 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  53%, 72% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  86%, 100% { stroke-dasharray: .2 3; stroke-dashoffset: -.85; }
}
@keyframes la-sticky-note-fx-line-1-show {
  0% { opacity: 0; }
  40% { opacity: 1; }
  86%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-fx-line-2 {
  0%, 50% { stroke-dasharray: .15 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  63%, 78% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  92%, 100% { stroke-dasharray: .2 3; stroke-dashoffset: -.85; }
}
@keyframes la-sticky-note-fx-line-2-show {
  0% { opacity: 0; }
  50% { opacity: 1; }
  92%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-sticky-note .la-sticky-note__note, .la-sticky-note .la-sticky-note__fold, .la-sticky-note .la-sticky-note__fx-edge, .la-sticky-note .la-sticky-note__fx-off, .la-sticky-note .la-sticky-note__fx-line-1, .la-sticky-note .la-sticky-note__fx-line-2 { animation: none !important; } }
`

export function StickyNoteIcon({ size = 24, animate, className, ...props }: StickyNoteIconProps) {
  const id = `la-sticky-note-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-sticky-note${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-flat`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path className="la-sticky-note__fx-off" d="M15 3 17 .5h6.5V7L21 9z" fill="#000" stroke="#000" />
        </mask>
      </defs>
      <g className="la-sticky-note__note">
        <g mask={`url(#${id}-flat)`}>
          <path d="M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" />
        </g>
        <path className="la-sticky-note__fx-edge" d="M15 3a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 21 9" />
        <path className="la-sticky-note__fold" d="M15 3v5a1 1 0 0 0 1 1h5" />
        <path className="la-sticky-note__fx-line-1" pathLength={1} d="M7.5 12.5H14" />
        <path className="la-sticky-note__fx-line-2" pathLength={1} d="M7.5 16.5h3.5" />
      </g>
    </svg>
  )
}

export default StickyNoteIcon
