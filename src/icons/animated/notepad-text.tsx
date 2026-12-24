import { type SVGProps, useId } from 'react'

export interface NotepadTextIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Next page: the top sheet is ripped off the pad from its left corner, along the rings, and drops away with
// everything on it; there is a clean page under it, and it is written on from the top.
const css = `
.la-notepad-text { overflow: visible; }
.la-notepad-text__fx-sheet { opacity: 0; }
.la-notepad-text__fx-sheet { transform-box: view-box; transform-origin: 18px 7px; }
.la-notepad-text:hover .la-notepad-text__fx-sheet, .la-notepad-text.la-on .la-notepad-text__fx-sheet { animation: la-notepad-text-sheet 1.15s both; }
.la-notepad-text:hover .la-notepad-text__lines, .la-notepad-text.la-on .la-notepad-text__lines { animation: la-notepad-text-lines 1.15s both; }
.la-notepad-text:hover .la-notepad-text__line1, .la-notepad-text.la-on .la-notepad-text__line1 { animation: la-notepad-text-line1 1.15s both; }
.la-notepad-text:hover .la-notepad-text__line2, .la-notepad-text.la-on .la-notepad-text__line2 { animation: la-notepad-text-line2 1.15s both; }
.la-notepad-text:hover .la-notepad-text__line3, .la-notepad-text.la-on .la-notepad-text__line3 { animation: la-notepad-text-line3 1.15s both; }
.la-notepad-text:hover .la-notepad-text__pad, .la-notepad-text.la-on .la-notepad-text__pad { animation: la-notepad-text-pad 1.15s both; }
@keyframes la-notepad-text-sheet {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { opacity: 1; transform: rotate(-9deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29% { opacity: 1; transform: translate(1px, 2.5px) rotate(-13deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52% { opacity: 1; transform: translate(6px, 20px) rotate(14deg); }
  55% { opacity: 0; transform: translate(7px, 23px) rotate(18deg); }
  100% { opacity: 0; transform: translate(7px, 23px) rotate(18deg); }
}
@keyframes la-notepad-text-lines {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4% { opacity: 0; animation-timing-function: steps(1, end); }
  54% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-notepad-text-line1 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-notepad-text-line2 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  66% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-notepad-text-line3 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  81% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-notepad-text-pad {
  0% { transform: none; animation-timing-function: steps(1, end); }
  29% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-notepad-text .la-notepad-text__fx-sheet, .la-notepad-text .la-notepad-text__lines, .la-notepad-text .la-notepad-text__line1, .la-notepad-text .la-notepad-text__line2, .la-notepad-text .la-notepad-text__line3, .la-notepad-text .la-notepad-text__pad { animation: none !important; } }
`

export function NotepadTextIcon({ size = 24, animate, className, ...props }: NotepadTextIconProps) {
  const id = `la-notepad-text-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-notepad-text${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-away`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path className="la-notepad-text__fx-sheet" fill="#000" stroke="#000" strokeWidth={5} d="M4 7.5V20a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5l-2.7-1.6-2.6 1.6-2.7-1.6-2.7 1.6-2.6-1.6z" />
        </mask>
      </defs>
      <g mask={`url(#${id}-away)`}>
        <g className="la-notepad-text__pad">
          <path d="M8 2v4" />
          <path d="M12 2v4" />
          <path d="M16 2v4" />
          <rect width="16" height="18" x="4" y="4" rx="2" />
        </g>
        <g className="la-notepad-text__lines">
          <path className="la-notepad-text__line1" pathLength={1} d="M8 10h6" />
          <path className="la-notepad-text__line2" pathLength={1} d="M8 14h8" />
          <path className="la-notepad-text__line3" pathLength={1} d="M8 18h5" />
        </g>
      </g>
      <path className="la-notepad-text__fx-sheet" d="M4 7.5V20a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5l-2.7-1.6-2.6 1.6-2.7-1.6-2.7 1.6-2.6-1.6zM8.5 11h5.5M8.5 14.5h7M8.5 18H13" />
    </svg>
  )
}

export default NotepadTextIcon
