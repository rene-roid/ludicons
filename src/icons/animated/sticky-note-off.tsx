import type { SVGProps } from 'react'

export interface StickyNoteOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No notes: the slash pulls out and the note is whole, two lines are being written on it, but the slash strikes back
// through them, and they run back off the note.
const css = `
.la-sticky-note-off__fx-whole, .la-sticky-note-off__fx-line-1, .la-sticky-note-off__fx-line-2 { opacity: 0; }
.la-sticky-note-off:hover .la-sticky-note-off__note, .la-sticky-note-off.la-on .la-sticky-note-off__note { animation: la-sticky-note-off-note .95s both; }
.la-sticky-note-off:hover .la-sticky-note-off__slash, .la-sticky-note-off.la-on .la-sticky-note-off__slash { animation: la-sticky-note-off-slash .95s both, la-sticky-note-off-slash-hide .95s steps(1, end) both; }
.la-sticky-note-off:hover .la-sticky-note-off__fx-whole, .la-sticky-note-off.la-on .la-sticky-note-off__fx-whole { animation: la-sticky-note-off-fx-whole-show .95s steps(1, end) both; }
.la-sticky-note-off:hover .la-sticky-note-off__fx-line-1, .la-sticky-note-off.la-on .la-sticky-note-off__fx-line-1 { animation: la-sticky-note-off-fx-line-1 .95s both, la-sticky-note-off-fx-line-1-show .95s steps(1, end) both; }
.la-sticky-note-off:hover .la-sticky-note-off__fx-line-2, .la-sticky-note-off.la-on .la-sticky-note-off__fx-line-2 { animation: la-sticky-note-off-fx-line-2 .95s both, la-sticky-note-off-fx-line-2-show .95s steps(1, end) both; }
@keyframes la-sticky-note-off-note {
  0%, 61.176% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  68%, 71% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-sticky-note-off-slash {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  17.647% { stroke-dasharray: .06 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  51.765% { stroke-dasharray: .06 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61.176%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-sticky-note-off-slash-hide {
  0% { opacity: 1; }
  17.765% { opacity: 0; }
  51.765%, 100% { opacity: 1; }
}
@keyframes la-sticky-note-off-fx-whole-show {
  0% { opacity: 0; }
  12.941% { opacity: 1; }
  61.176%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-off-fx-line-1 {
  0%, 20% { stroke-dasharray: .15 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  37.647%, 61.176% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  82%, 100% { stroke-dasharray: .05 3; stroke-dashoffset: 0; }
}
@keyframes la-sticky-note-off-fx-line-1-show {
  0% { opacity: 0; }
  20% { opacity: 1; }
  82%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-off-fx-line-2 {
  0%, 34.118% { stroke-dasharray: .15 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  49.412%, 58% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  74%, 100% { stroke-dasharray: .05 3; stroke-dashoffset: 0; }
}
@keyframes la-sticky-note-off-fx-line-2-show {
  0% { opacity: 0; }
  34.118% { opacity: 1; }
  74%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-sticky-note-off .la-sticky-note-off__note, .la-sticky-note-off .la-sticky-note-off__slash, .la-sticky-note-off .la-sticky-note-off__fx-whole, .la-sticky-note-off .la-sticky-note-off__fx-line-1, .la-sticky-note-off .la-sticky-note-off__fx-line-2 { animation: none !important; } }
`

export function StickyNoteOffIcon({ size = 24, animate, className, ...props }: StickyNoteOffIconProps) {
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
      className={`la-sticky-note-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-sticky-note-off__note">
        <path d="M3.586 3.586A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.414-.586" />
        <path d="M8.656 3H15a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 21 9v6.344" />
        <path d="M15 3v5a1 1 0 0 0 1 1h5" />
        <path className="la-sticky-note-off__fx-whole" d="M3.586 3.586A2 2 0 0 1 5 3h3.656m11.758 17.414A2 2 0 0 0 21 19v-3.656" />
        <path className="la-sticky-note-off__fx-line-1" pathLength={1} d="M7.5 12.5H14" />
        <path className="la-sticky-note-off__fx-line-2" pathLength={1} d="M7.5 16.5h3.5" />
      </g>
      <path className="la-sticky-note-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default StickyNoteOffIcon
