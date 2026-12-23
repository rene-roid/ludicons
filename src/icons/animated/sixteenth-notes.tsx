import type { SVGProps } from 'react'

export interface SixteenthNotesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The double-beamed pair hops to the beat twice, tipping in the air, and the heads land one after the other, each pressed into a tilted oval.
const css = `
.la-sixteenth-notes .la-sixteenth-notes__notes { transform-box: view-box; transform-origin: 12px 12px; }
.la-sixteenth-notes .la-sixteenth-notes__left { transform-box: view-box; transform-origin: 6px 22px; }
.la-sixteenth-notes .la-sixteenth-notes__right { transform-box: view-box; transform-origin: 18px 19px; }
.la-sixteenth-notes:hover .la-sixteenth-notes__notes, .la-sixteenth-notes.la-on .la-sixteenth-notes__notes { animation: la-sixteenth-notes-hop 1.1s both; }
.la-sixteenth-notes:hover .la-sixteenth-notes__left, .la-sixteenth-notes.la-on .la-sixteenth-notes__left { animation: la-sixteenth-notes-land 1.1s both; }
.la-sixteenth-notes:hover .la-sixteenth-notes__right, .la-sixteenth-notes.la-on .la-sixteenth-notes__right { animation: la-sixteenth-notes-land 1.1s 35ms both; }
.la-sixteenth-notes:hover .la-sixteenth-notes__beam, .la-sixteenth-notes.la-on .la-sixteenth-notes__beam { animation: la-sixteenth-notes-dip 1.1s both; }
@keyframes la-sixteenth-notes-hop {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.2,.6,.5,1); }
  26% { transform: translateY(-2.3px) rotate(9deg); animation-timing-function: cubic-bezier(.5,0,.8,.4); }
  42%, 50% { transform: none; animation-timing-function: cubic-bezier(.2,.6,.5,1); }
  66% { transform: translateY(-2.3px) rotate(9deg); animation-timing-function: cubic-bezier(.5,0,.8,.4); }
  82%, 100% { transform: none; }
}
@keyframes la-sixteenth-notes-land {
  0% { transform: none; animation-timing-function: ease-out; }
  8% { transform: rotate(-9deg) scale(1.12, .78); }
  17%, 40% { transform: none; }
  45% { transform: rotate(-9deg) scale(1.14, .74); }
  57%, 80% { transform: none; }
  86%, 88% { transform: rotate(-9deg) scale(1.14, .74); animation-timing-function: ease-out; }
  100% { transform: none; }
}
@keyframes la-sixteenth-notes-dip {
  0% { transform: none; animation-timing-function: ease-out; }
  8% { transform: translateY(.7px); }
  17%, 40% { transform: none; }
  45% { transform: translateY(.9px); }
  57%, 80% { transform: none; }
  86%, 88% { transform: translateY(.9px); animation-timing-function: ease-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-sixteenth-notes .la-sixteenth-notes__notes, .la-sixteenth-notes .la-sixteenth-notes__left, .la-sixteenth-notes .la-sixteenth-notes__right, .la-sixteenth-notes .la-sixteenth-notes__beam { animation: none !important; } }
`

export function SixteenthNotesIcon({ size = 24, animate, className, ...props }: SixteenthNotesIconProps) {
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
      <g className="la-sixteenth-notes__notes">
        <g className="la-sixteenth-notes__beam">
          <path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19" />
          <path d="M21 6 9 9.5" />
        </g>
        <circle className="la-sixteenth-notes__right" cx="18" cy="16" r="3" />
        <circle className="la-sixteenth-notes__left" cx="6" cy="19" r="3" />
      </g>
    </svg>
  )
}

export default SixteenthNotesIcon
