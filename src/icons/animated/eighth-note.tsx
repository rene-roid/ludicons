import type { SVGProps } from 'react'

export interface EighthNoteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The note hops to the beat: it tips and hops to one side, then hops back, its head pressed into a tilted oval at each landing.
const css = `
.la-eighth-note .la-eighth-note__note { transform-box: view-box; transform-origin: 9px 22px; }
.la-eighth-note .la-eighth-note__head { transform-box: view-box; transform-origin: 9px 22px; }
.la-eighth-note:hover .la-eighth-note__note, .la-eighth-note.la-on .la-eighth-note__note { animation: la-eighth-note-hop 1.1s both; }
.la-eighth-note:hover .la-eighth-note__head, .la-eighth-note.la-on .la-eighth-note__head { animation: la-eighth-note-land 1.1s both; }
.la-eighth-note:hover .la-eighth-note__stem, .la-eighth-note.la-on .la-eighth-note__stem { animation: la-eighth-note-dip 1.1s both; }
@keyframes la-eighth-note-hop {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.2,.6,.5,1); }
  26% { transform: translate(-1.7px, -2.7px) rotate(16deg); animation-timing-function: cubic-bezier(.5,0,.8,.4); }
  42%, 50% { transform: translate(-3px, 0) rotate(0deg); animation-timing-function: cubic-bezier(.2,.6,.5,1); }
  66% { transform: translate(-1.5px, -2.7px) rotate(16deg); animation-timing-function: cubic-bezier(.5,0,.8,.4); }
  82%, 100% { transform: none; }
}
@keyframes la-eighth-note-land {
  0% { transform: none; animation-timing-function: ease-out; }
  8% { transform: rotate(-9deg) scale(1.1, .8); }
  17%, 40% { transform: none; }
  45% { transform: rotate(-9deg) scale(1.12, .76); }
  57%, 80% { transform: none; }
  86%, 88% { transform: rotate(-9deg) scale(1.12, .76); animation-timing-function: ease-out; }
  100% { transform: none; }
}
@keyframes la-eighth-note-dip {
  0% { transform: none; animation-timing-function: ease-out; }
  8% { transform: translateY(.8px); }
  17%, 40% { transform: none; }
  45% { transform: translateY(1px); }
  57%, 80% { transform: none; }
  86%, 88% { transform: translateY(1px); animation-timing-function: ease-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-eighth-note .la-eighth-note__note, .la-eighth-note .la-eighth-note__head, .la-eighth-note .la-eighth-note__stem { animation: none !important; } }
`

export function EighthNoteIcon({ size = 24, animate, className, ...props }: EighthNoteIconProps) {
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
      <g className="la-eighth-note__note">
        <path className="la-eighth-note__stem" d="m19 6-5.2-3.9a.5.5 0 0 0-.8.4V18" />
        <circle className="la-eighth-note__head" cx="9" cy="18" r="4" />
      </g>
    </svg>
  )
}

export default EighthNoteIcon
