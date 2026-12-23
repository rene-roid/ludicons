import type { SVGProps } from 'react'

export interface EighthNotesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The beamed pair hops to the beat twice, tipping in the air, and the heads land one after the other, each pressed into a tilted oval.
const css = `
.la-eighth-notes .la-eighth-notes__notes { transform-box: view-box; transform-origin: 12px 12px; }
.la-eighth-notes .la-eighth-notes__left { transform-box: view-box; transform-origin: 6px 22px; }
.la-eighth-notes .la-eighth-notes__right { transform-box: view-box; transform-origin: 18px 19px; }
.la-eighth-notes:hover .la-eighth-notes__notes, .la-eighth-notes.la-on .la-eighth-notes__notes { animation: la-eighth-notes-hop 1.1s both; }
.la-eighth-notes:hover .la-eighth-notes__left, .la-eighth-notes.la-on .la-eighth-notes__left { animation: la-eighth-notes-land 1.1s both; }
.la-eighth-notes:hover .la-eighth-notes__right, .la-eighth-notes.la-on .la-eighth-notes__right { animation: la-eighth-notes-land 1.1s 35ms both; }
.la-eighth-notes:hover .la-eighth-notes__beam, .la-eighth-notes.la-on .la-eighth-notes__beam { animation: la-eighth-notes-dip 1.1s both; }
@keyframes la-eighth-notes-hop {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.2,.6,.5,1); }
  26% { transform: translateY(-2.3px) rotate(9deg); animation-timing-function: cubic-bezier(.5,0,.8,.4); }
  42%, 50% { transform: none; animation-timing-function: cubic-bezier(.2,.6,.5,1); }
  66% { transform: translateY(-2.3px) rotate(9deg); animation-timing-function: cubic-bezier(.5,0,.8,.4); }
  82%, 100% { transform: none; }
}
@keyframes la-eighth-notes-land {
  0% { transform: none; animation-timing-function: ease-out; }
  8% { transform: rotate(-9deg) scale(1.12, .78); }
  17%, 40% { transform: none; }
  45% { transform: rotate(-9deg) scale(1.14, .74); }
  57%, 80% { transform: none; }
  86%, 88% { transform: rotate(-9deg) scale(1.14, .74); animation-timing-function: ease-out; }
  100% { transform: none; }
}
@keyframes la-eighth-notes-dip {
  0% { transform: none; animation-timing-function: ease-out; }
  8% { transform: translateY(.7px); }
  17%, 40% { transform: none; }
  45% { transform: translateY(.9px); }
  57%, 80% { transform: none; }
  86%, 88% { transform: translateY(.9px); animation-timing-function: ease-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-eighth-notes .la-eighth-notes__notes, .la-eighth-notes .la-eighth-notes__left, .la-eighth-notes .la-eighth-notes__right, .la-eighth-notes .la-eighth-notes__beam { animation: none !important; } }
`

export function EighthNotesIcon({ size = 24, animate, className, ...props }: EighthNotesIconProps) {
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
      <g className="la-eighth-notes__notes">
        <path className="la-eighth-notes__beam" d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19" />
        <circle className="la-eighth-notes__right" cx="18" cy="16" r="3" />
        <circle className="la-eighth-notes__left" cx="6" cy="19" r="3" />
      </g>
    </svg>
  )
}

export default EighthNotesIcon
