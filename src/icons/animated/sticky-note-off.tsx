import type { SVGProps } from 'react'

export interface StickyNoteOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No more notes: the slash pulls back and the cut note heals whole; loose again, it peels off and tips back, but the
// slash strikes down through it and nails it flat to the wall, dead.
const css = `
.la-sticky-note-off__note { transform-box: view-box; transform-origin: 12px 12px; }
.la-sticky-note-off__fx-gap-tl, .la-sticky-note-off__fx-gap-br { opacity: 0; }
.la-sticky-note-off:hover .la-sticky-note-off__note, .la-sticky-note-off.la-on .la-sticky-note-off__note { animation: la-sticky-note-off-nail 1.1s linear both; }
.la-sticky-note-off:hover .la-sticky-note-off__fx-gap-br, .la-sticky-note-off.la-on .la-sticky-note-off__fx-gap-br { animation: la-sticky-note-off-heal-br 1.1s steps(1, end) both; }
.la-sticky-note-off:hover .la-sticky-note-off__fx-gap-tl, .la-sticky-note-off.la-on .la-sticky-note-off__fx-gap-tl { animation: la-sticky-note-off-heal-tl 1.1s steps(1, end) both; }
.la-sticky-note-off:hover .la-sticky-note-off__slash, .la-sticky-note-off.la-on .la-sticky-note-off__slash { animation: la-sticky-note-off-slash 1.1s linear both; }
@keyframes la-sticky-note-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  17%, 52% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  64%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-sticky-note-off-heal-br {
  0% { opacity: 0; }
  8% { opacity: 1; }
  63%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-off-heal-tl {
  0% { opacity: 0; }
  16% { opacity: 1; }
  57%, 100% { opacity: 0; }
}
@keyframes la-sticky-note-off-nail {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  38%, 55% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .8); }
  63% { transform: translate(1px, 1px); }
  72% { transform: translate(1px, 1px); animation-timing-function: ease-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-sticky-note-off .la-sticky-note-off__note, .la-sticky-note-off .la-sticky-note-off__fx-gap-br, .la-sticky-note-off .la-sticky-note-off__fx-gap-tl, .la-sticky-note-off .la-sticky-note-off__slash { animation: none !important; } }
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
        <path d="M15 3v5a1 1 0 0 0 1 1h5" />
        <path d="M3.586 3.586A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.414-.586" />
        <path d="M8.656 3H15a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 21 9v6.344" />
        {/* the rest of the note, shown only while the slash is away */}
        <path className="la-sticky-note-off__fx-gap-tl" d="M3.586 3.586A2 2 0 0 1 5 3h3.656" />
        <path className="la-sticky-note-off__fx-gap-br" d="M21 15.344V19a2 2 0 0 1-.586 1.414" />
      </g>
      <path className="la-sticky-note-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default StickyNoteOffIcon
