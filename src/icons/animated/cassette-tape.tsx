import { type SVGProps } from 'react'

export interface CassetteTapeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The tape plays: the reels open up and show their three spokes, turn together, slowly at first, and close again as
// they come to a stop.
const css = `
.la-cassette-tape .la-cassette-tape__ring-l, .la-cassette-tape .la-cassette-tape__fx-hub-l { transform-box: view-box; transform-origin: 8px 10px; }
.la-cassette-tape .la-cassette-tape__ring-r, .la-cassette-tape .la-cassette-tape__fx-hub-r { transform-box: view-box; transform-origin: 16px 10px; }
.la-cassette-tape .la-cassette-tape__fx-hub-l, .la-cassette-tape .la-cassette-tape__fx-hub-r { opacity: 0; }
.la-cassette-tape:hover .la-cassette-tape__ring-l, .la-cassette-tape.la-on .la-cassette-tape__ring-l, .la-cassette-tape:hover .la-cassette-tape__ring-r, .la-cassette-tape.la-on .la-cassette-tape__ring-r { animation: la-cassette-tape-ring-l 1.1s both; }
.la-cassette-tape:hover .la-cassette-tape__tape, .la-cassette-tape.la-on .la-cassette-tape__tape { animation: la-cassette-tape-tape 1.1s both; }
.la-cassette-tape:hover .la-cassette-tape__fx-hub-l, .la-cassette-tape.la-on .la-cassette-tape__fx-hub-l, .la-cassette-tape:hover .la-cassette-tape__fx-hub-r, .la-cassette-tape.la-on .la-cassette-tape__fx-hub-r { animation: la-cassette-tape-fx-hub-l 1.1s both; }
@keyframes la-cassette-tape-ring-l {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.27%, 78.18% { transform: scale(1.5); stroke-width: 1.33px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.36%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-cassette-tape-tape {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.27%, 78.18% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.36%, 100% { transform: none; }
}
@keyframes la-cassette-tape-fx-hub-l {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  5.45% { opacity: 1; transform: scale(0); animation-timing-function: linear; }
  20% { opacity: 1; transform: rotate(40deg); animation-timing-function: cubic-bezier(.3, .3, .6, .9); }
  80% { opacity: 1; transform: rotate(460deg); animation-timing-function: cubic-bezier(.3, .4, .5, 1); }
  93.64% { opacity: 1; transform: rotate(480deg) scale(0); animation-timing-function: steps(1, end); }
  93.73%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-cassette-tape .la-cassette-tape__ring-l, .la-cassette-tape .la-cassette-tape__ring-r, .la-cassette-tape .la-cassette-tape__tape, .la-cassette-tape .la-cassette-tape__fx-hub-l, .la-cassette-tape .la-cassette-tape__fx-hub-r { animation: none !important; } }
`

export function CassetteTapeIcon({ size = 24, animate, className, ...props }: CassetteTapeIconProps) {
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
      className={`la-cassette-tape${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <circle className="la-cassette-tape__ring-l" cx="8" cy="10" r="2" />
      <path className="la-cassette-tape__tape" d="M8 12h8" />
      <circle className="la-cassette-tape__ring-r" cx="16" cy="10" r="2" />
      <path d="m6 20 .7-2.9A1.4 1.4 0 0 1 8.1 16h7.8a1.4 1.4 0 0 1 1.4 1l.7 3" />
      <path className="la-cassette-tape__fx-hub-l" strokeWidth="1.3" d="M8 10V7.4M8 10l2.25 1.3M8 10l-2.25 1.3" />
      <path className="la-cassette-tape__fx-hub-r" strokeWidth="1.3" d="M16 10V7.4M16 10l2.25 1.3M16 10l-2.25 1.3" />
    </svg>
  )
}

export default CassetteTapeIcon
