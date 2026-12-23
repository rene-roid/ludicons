import { useId } from 'react'
import type { SVGProps } from 'react'

export interface EighthNoteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shorter and shorter: struck on the beat, the note's head fills up solid; struck again, a second flag flicks out of
// its stem and it is a sixteenth; then the flag folds back in, the head drains and it is an eighth note again. The
// head is pressed into a tilted oval at each strike, exactly like half-note's.
const css = `
.la-eighth-note .la-eighth-note__head { transform-box: view-box; transform-origin: 9px 22px; }
.la-eighth-note .la-eighth-note__fx-ink { opacity: 0; }
.la-eighth-note .la-eighth-note__fx-flag { opacity: 0; }
.la-eighth-note:hover .la-eighth-note__head, .la-eighth-note.la-on .la-eighth-note__head { animation: la-eighth-note-struck 1.2s both; }
.la-eighth-note:hover .la-eighth-note__stem, .la-eighth-note.la-on .la-eighth-note__stem { animation: la-eighth-note-dip 1.2s both; }
.la-eighth-note:hover .la-eighth-note__fx-ink, .la-eighth-note.la-on .la-eighth-note__fx-ink { animation: la-eighth-note-ink 1.2s both; }
.la-eighth-note:hover .la-eighth-note__fx-flag, .la-eighth-note.la-on .la-eighth-note__fx-flag { animation: la-eighth-note-flag 1.2s both; }
@keyframes la-eighth-note-struck {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  8% { transform: rotate(-9deg) scale(1.12, 0.76); animation-timing-function: ease-out; }
  21%, 36% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  42% { transform: rotate(-9deg) scale(1.12, 0.76); animation-timing-function: ease-out; }
  55%, 100% { transform: none; }
}
@keyframes la-eighth-note-dip {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  8% { transform: translateY(1px); animation-timing-function: ease-out; }
  21%, 36% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  42% { transform: translateY(1px); animation-timing-function: ease-out; }
  55%, 100% { transform: none; }
}
@keyframes la-eighth-note-ink {
  0%, 6% { opacity: 1; transform: translateY(7.2px); animation-timing-function: ease-out; }
  16%, 74% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  97% { opacity: 1; transform: translateY(7.2px); animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; transform: translateY(7.2px); }
}
@keyframes la-eighth-note-flag {
  0%, 41.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  42% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54%, 74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  84% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; }
}
@media (prefers-reduced-motion: reduce) { .la-eighth-note .la-eighth-note__head, .la-eighth-note .la-eighth-note__stem, .la-eighth-note .la-eighth-note__fx-ink, .la-eighth-note .la-eighth-note__fx-flag { animation: none !important; } }
`

export function EighthNoteIcon({ size = 24, animate, className, ...props }: EighthNoteIconProps) {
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
      className={`la-eighth-note${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-eighth-note-inside-${uid}`} clipPathUnits="userSpaceOnUse">
          <circle cx="9" cy="18" r="4" />
        </clipPath>
      </defs>
      <g className="la-eighth-note__head">
        <g clipPath={`url(#la-eighth-note-inside-${uid})`}>
          <rect className="la-eighth-note__fx-ink" x="5" y="14" width="8" height="8" fill="currentColor" stroke="none" />
        </g>
        <circle cx="9" cy="18" r="4" />
      </g>
      <g className="la-eighth-note__stem">
        <path className="la-eighth-note__fx-flag" pathLength={1} d="M13 7l6 4.5" />
        <path d="m19 6-5.2-3.9a.5.5 0 0 0-.8.4V18" />
      </g>
    </svg>
  )
}

export default EighthNoteIcon
