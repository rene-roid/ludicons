import { useId } from 'react'
import type { SVGProps } from 'react'

export interface SixteenthNotesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Twice as fast as eighth-notes: the heads are struck in turn, da-da-da-da, and only the one that is sounding is
// solid, so the ink jumps from head to head; the last beat strikes both together, they stay solid for a moment and
// drain. The heads are pressed into tilted ovals, like half-note's.
const css = `
.la-sixteenth-notes .la-sixteenth-notes__left { transform-box: view-box; transform-origin: 6px 22px; }
.la-sixteenth-notes .la-sixteenth-notes__right { transform-box: view-box; transform-origin: 18px 19px; }
.la-sixteenth-notes .la-sixteenth-notes__fx-ink-l { opacity: 0; }
.la-sixteenth-notes .la-sixteenth-notes__fx-ink-r { opacity: 0; }
.la-sixteenth-notes:hover .la-sixteenth-notes__beam, .la-sixteenth-notes.la-on .la-sixteenth-notes__beam { animation: la-sixteenth-notes-dip 1.2s both; }
.la-sixteenth-notes:hover .la-sixteenth-notes__left, .la-sixteenth-notes.la-on .la-sixteenth-notes__left { animation: la-sixteenth-notes-left 1.2s both; }
.la-sixteenth-notes:hover .la-sixteenth-notes__right, .la-sixteenth-notes.la-on .la-sixteenth-notes__right { animation: la-sixteenth-notes-right 1.2s both; }
.la-sixteenth-notes:hover .la-sixteenth-notes__fx-ink-l, .la-sixteenth-notes.la-on .la-sixteenth-notes__fx-ink-l { animation: la-sixteenth-notes-ink-l 1.2s both, la-sixteenth-notes-drain 1.2s both; }
.la-sixteenth-notes:hover .la-sixteenth-notes__fx-ink-r, .la-sixteenth-notes.la-on .la-sixteenth-notes__fx-ink-r { animation: la-sixteenth-notes-ink-r 1.2s both, la-sixteenth-notes-drain 1.2s both; }
@keyframes la-sixteenth-notes-dip {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  7% { transform: translateY(1px); animation-timing-function: ease-out; }
  16%, 17% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  21% { transform: translateY(1px); animation-timing-function: ease-out; }
  30%, 31% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  35% { transform: translateY(1px); animation-timing-function: ease-out; }
  44%, 45% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  49% { transform: translateY(1px); animation-timing-function: ease-out; }
  58%, 59% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  63% { transform: translateY(1px); animation-timing-function: ease-out; }
  72%, 100% { transform: none; }
}
@keyframes la-sixteenth-notes-left {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  7% { transform: rotate(-9deg) scale(1.12, 0.76); animation-timing-function: ease-out; }
  18%, 30% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  35% { transform: rotate(-9deg) scale(1.12, 0.76); animation-timing-function: ease-out; }
  46%, 58% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  63% { transform: rotate(-9deg) scale(1.12, 0.76); animation-timing-function: ease-out; }
  74%, 100% { transform: none; }
}
@keyframes la-sixteenth-notes-right {
  0%, 16% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  21% { transform: rotate(-9deg) scale(1.12, 0.76); animation-timing-function: ease-out; }
  32%, 44% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  49% { transform: rotate(-9deg) scale(1.12, 0.76); animation-timing-function: ease-out; }
  60% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  63% { transform: rotate(-9deg) scale(1.12, 0.76); animation-timing-function: ease-out; }
  74%, 100% { transform: none; }
}
@keyframes la-sixteenth-notes-ink-l {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6% { opacity: 1; animation-timing-function: steps(1, end); }
  20% { opacity: 0; animation-timing-function: steps(1, end); }
  34% { opacity: 1; animation-timing-function: steps(1, end); }
  48% { opacity: 0; animation-timing-function: steps(1, end); }
  62% { opacity: 1; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; }
}
@keyframes la-sixteenth-notes-drain {
  0%, 76% { transform: none; animation-timing-function: ease-in-out; }
  97%, 100% { transform: translateY(5.5px); }
}
@keyframes la-sixteenth-notes-ink-r {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; animation-timing-function: steps(1, end); }
  34% { opacity: 0; animation-timing-function: steps(1, end); }
  48% { opacity: 1; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-sixteenth-notes .la-sixteenth-notes__beam, .la-sixteenth-notes .la-sixteenth-notes__left, .la-sixteenth-notes .la-sixteenth-notes__right, .la-sixteenth-notes .la-sixteenth-notes__fx-ink-l, .la-sixteenth-notes .la-sixteenth-notes__fx-ink-r { animation: none !important; } }
`

export function SixteenthNotesIcon({ size = 24, animate, className, ...props }: SixteenthNotesIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-sixteenth-notes${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-sixteenth-notes-left-${uid}`} clipPathUnits="userSpaceOnUse">
          <circle cx="6" cy="19" r="3" />
        </clipPath>
        <clipPath id={`la-sixteenth-notes-right-${uid}`} clipPathUnits="userSpaceOnUse">
          <circle cx="18" cy="16" r="3" />
        </clipPath>
      </defs>
      <g className="la-sixteenth-notes__beam">
        <path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19" />
        <path d="M21 6 9 9.5" />
      </g>
      <g className="la-sixteenth-notes__right">
        <g clipPath={`url(#la-sixteenth-notes-right-${uid})`}>
          <rect className="la-sixteenth-notes__fx-ink-r" x="15" y="13" width="6" height="6" fill="currentColor" stroke="none" />
        </g>
        <circle cx="18" cy="16" r="3" />
      </g>
      <g className="la-sixteenth-notes__left">
        <g clipPath={`url(#la-sixteenth-notes-left-${uid})`}>
          <rect className="la-sixteenth-notes__fx-ink-l" x="3" y="16" width="6" height="6" fill="currentColor" stroke="none" />
        </g>
        <circle cx="6" cy="19" r="3" />
      </g>
    </svg>
  )
}

export default SixteenthNotesIcon
