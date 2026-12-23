import { useId } from 'react'
import type { SVGProps } from 'react'

export interface HalfNoteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shorter and shorter: struck on the beat, the half note's hollow head fills up and it becomes a quarter note; struck
// again, a flag flicks out of its stem and it is an eighth; then the flag folds back in, the head drains and it is a
// half note again. The head is pressed into a tilted oval at each strike, like eighth-note's.
const css = `
.la-half-note .la-half-note__head { transform-box: view-box; transform-origin: 12px 22px; }
.la-half-note .la-half-note__fx-ink { opacity: 0; }
.la-half-note .la-half-note__fx-flag { opacity: 0; }
.la-half-note:hover .la-half-note__head, .la-half-note.la-on .la-half-note__head { animation: la-half-note-struck 1.2s both; }
.la-half-note:hover .la-half-note__stem, .la-half-note.la-on .la-half-note__stem { animation: la-half-note-dip 1.2s both; }
.la-half-note:hover .la-half-note__fx-ink, .la-half-note.la-on .la-half-note__fx-ink { animation: la-half-note-ink 1.2s both; }
.la-half-note:hover .la-half-note__fx-flag, .la-half-note.la-on .la-half-note__fx-flag { animation: la-half-note-flag 1.2s both; }
@keyframes la-half-note-struck {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  8% { transform: rotate(-9deg) scale(1.12, .76); animation-timing-function: ease-out; }
  22%, 34% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  42% { transform: rotate(-9deg) scale(1.12, .76); animation-timing-function: ease-out; }
  56%, 100% { transform: none; }
}
@keyframes la-half-note-dip {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  8% { transform: translateY(1px); animation-timing-function: ease-out; }
  22%, 34% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  42% { transform: translateY(1px); animation-timing-function: ease-out; }
  56%, 100% { transform: none; }
}
@keyframes la-half-note-ink {
  0%, 6% { opacity: 1; transform: translateY(7.2px); animation-timing-function: ease-out; }
  20%, 74% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  97% { opacity: 1; transform: translateY(7.2px); animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; transform: translateY(7.2px); }
}
@keyframes la-half-note-flag {
  0%, 41.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  42% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54%, 74% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  84% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; }
}
@media (prefers-reduced-motion: reduce) { .la-half-note .la-half-note__head, .la-half-note .la-half-note__stem, .la-half-note .la-half-note__fx-ink, .la-half-note .la-half-note__fx-flag { animation: none !important; } }
`

export function HalfNoteIcon({ size = 24, animate, className, ...props }: HalfNoteIconProps) {
  const clipId = `la-half-note-clip-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-half-note${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
          <circle cx="12" cy="18" r="4" />
        </clipPath>
      </defs>
      <g className="la-half-note__head">
        <g clipPath={`url(#${clipId})`}>
          <rect className="la-half-note__fx-ink" x="8" y="14" width="8" height="8" fill="currentColor" stroke="none" />
        </g>
        <circle cx="12" cy="18" r="4" />
      </g>
      <g className="la-half-note__stem">
        <path className="la-half-note__fx-flag" pathLength={1} d="M16 2l5.5 4.4v3" />
        <path d="M16 18V2" />
      </g>
    </svg>
  )
}

export default HalfNoteIcon
