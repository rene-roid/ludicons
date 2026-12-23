import { useId } from 'react'
import type { SVGProps } from 'react'

export interface EighthNotesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shorter and shorter: the two heads are struck one after the other, da-dum, and each fills up solid; then both are
// struck at once and a second beam shoots across under the first: sixteenths. The beam runs back in, the heads drain
// and they are eighth notes again. The heads are pressed into tilted ovals, like half-note's.
const css = `
.la-eighth-notes .la-eighth-notes__left { transform-box: view-box; transform-origin: 6px 22px; }
.la-eighth-notes .la-eighth-notes__right { transform-box: view-box; transform-origin: 18px 19px; }
.la-eighth-notes .la-eighth-notes__fx-ink-l { opacity: 0; }
.la-eighth-notes .la-eighth-notes__fx-ink-r { opacity: 0; }
.la-eighth-notes .la-eighth-notes__fx-beam { opacity: 0; }
.la-eighth-notes:hover .la-eighth-notes__beam, .la-eighth-notes.la-on .la-eighth-notes__beam { animation: la-eighth-notes-dip 1.2s both; }
.la-eighth-notes:hover .la-eighth-notes__left, .la-eighth-notes.la-on .la-eighth-notes__left { animation: la-eighth-notes-left 1.2s both; }
.la-eighth-notes:hover .la-eighth-notes__right, .la-eighth-notes.la-on .la-eighth-notes__right { animation: la-eighth-notes-right 1.2s both; }
.la-eighth-notes:hover .la-eighth-notes__fx-ink-l, .la-eighth-notes.la-on .la-eighth-notes__fx-ink-l { animation: la-eighth-notes-ink-l 1.2s both; }
.la-eighth-notes:hover .la-eighth-notes__fx-ink-r, .la-eighth-notes.la-on .la-eighth-notes__fx-ink-r { animation: la-eighth-notes-ink-r 1.2s both; }
.la-eighth-notes:hover .la-eighth-notes__fx-beam, .la-eighth-notes.la-on .la-eighth-notes__fx-beam { animation: la-eighth-notes-second 1.2s both; }
@keyframes la-eighth-notes-dip {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  8% { transform: translateY(1px); animation-timing-function: ease-out; }
  17%, 18% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  23% { transform: translateY(1px); animation-timing-function: ease-out; }
  32%, 41% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  46% { transform: translateY(1px); animation-timing-function: ease-out; }
  55%, 100% { transform: none; }
}
@keyframes la-eighth-notes-left {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  8% { transform: rotate(-9deg) scale(1.12, 0.76); animation-timing-function: ease-out; }
  21%, 40% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  46% { transform: rotate(-9deg) scale(1.12, 0.76); animation-timing-function: ease-out; }
  59%, 100% { transform: none; }
}
@keyframes la-eighth-notes-right {
  0%, 17% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  23% { transform: rotate(-9deg) scale(1.12, 0.76); animation-timing-function: ease-out; }
  36%, 40% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  46% { transform: rotate(-9deg) scale(1.12, 0.76); animation-timing-function: ease-out; }
  59%, 100% { transform: none; }
}
@keyframes la-eighth-notes-ink-l {
  0%, 6% { opacity: 1; transform: translateY(5.5px); animation-timing-function: ease-out; }
  16%, 74% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  97% { opacity: 1; transform: translateY(5.5px); animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; transform: translateY(5.5px); }
}
@keyframes la-eighth-notes-ink-r {
  0%, 21% { opacity: 1; transform: translateY(5.5px); animation-timing-function: ease-out; }
  31%, 74% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  97% { opacity: 1; transform: translateY(5.5px); animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; transform: translateY(5.5px); }
}
@keyframes la-eighth-notes-second {
  0%, 45.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  46% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%, 74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  84% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; }
}
@media (prefers-reduced-motion: reduce) { .la-eighth-notes .la-eighth-notes__beam, .la-eighth-notes .la-eighth-notes__left, .la-eighth-notes .la-eighth-notes__right, .la-eighth-notes .la-eighth-notes__fx-ink-l, .la-eighth-notes .la-eighth-notes__fx-ink-r, .la-eighth-notes .la-eighth-notes__fx-beam { animation: none !important; } }
`

export function EighthNotesIcon({ size = 24, animate, className, ...props }: EighthNotesIconProps) {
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
      className={`la-eighth-notes${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-eighth-notes-left-${uid}`} clipPathUnits="userSpaceOnUse">
          <circle cx="6" cy="19" r="3" />
        </clipPath>
        <clipPath id={`la-eighth-notes-right-${uid}`} clipPathUnits="userSpaceOnUse">
          <circle cx="18" cy="16" r="3" />
        </clipPath>
      </defs>
      <g className="la-eighth-notes__beam">
        <path className="la-eighth-notes__fx-beam" pathLength={1} d="M9 9.5 21 6" />
        <path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19" />
      </g>
      <g className="la-eighth-notes__right">
        <g clipPath={`url(#la-eighth-notes-right-${uid})`}>
          <rect className="la-eighth-notes__fx-ink-r" x="15" y="13" width="6" height="6" fill="currentColor" stroke="none" />
        </g>
        <circle cx="18" cy="16" r="3" />
      </g>
      <g className="la-eighth-notes__left">
        <g clipPath={`url(#la-eighth-notes-left-${uid})`}>
          <rect className="la-eighth-notes__fx-ink-l" x="3" y="16" width="6" height="6" fill="currentColor" stroke="none" />
        </g>
        <circle cx="6" cy="19" r="3" />
      </g>
    </svg>
  )
}

export default EighthNotesIcon
