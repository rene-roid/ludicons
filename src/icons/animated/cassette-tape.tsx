import { type SVGProps, useId } from 'react'

export interface CassetteTapeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Side A: play is pressed and both reels start to turn, their three spokes flashing round, and as the music plays
// the cassette fills up with ink from left to right like a progress bar; at the end of the tape it clicks to a
// stop, and then it is all wound back in one whirr.
const css = `
.la-cassette-tape .la-cassette-tape__fx-ink, .la-cassette-tape .la-cassette-tape__fx-reels { opacity: 0; }
.la-cassette-tape .la-cassette-tape__hub-l { transform-box: view-box; transform-origin: 8px 10px; }
.la-cassette-tape .la-cassette-tape__hub-r { transform-box: view-box; transform-origin: 16px 10px; }
.la-cassette-tape:hover .la-cassette-tape__body, .la-cassette-tape.la-on .la-cassette-tape__body { animation: la-cassette-tape-body 1.2s both; }
.la-cassette-tape:hover .la-cassette-tape__rings, .la-cassette-tape.la-on .la-cassette-tape__rings { animation: la-cassette-tape-rings 1.2s both; }
.la-cassette-tape:hover .la-cassette-tape__fx-reels, .la-cassette-tape.la-on .la-cassette-tape__fx-reels { animation: la-cassette-tape-reels 1.2s both; }
.la-cassette-tape:hover .la-cassette-tape__fx-ink, .la-cassette-tape.la-on .la-cassette-tape__fx-ink { animation: la-cassette-tape-ink 1.2s both; }
.la-cassette-tape:hover .la-cassette-tape__level, .la-cassette-tape.la-on .la-cassette-tape__level { animation: la-cassette-tape-level 1.2s both; }
.la-cassette-tape:hover .la-cassette-tape__hub-l, .la-cassette-tape.la-on .la-cassette-tape__hub-l { animation: la-cassette-tape-hub-l 1.2s both; }
.la-cassette-tape:hover .la-cassette-tape__hub-r, .la-cassette-tape.la-on .la-cassette-tape__hub-r { animation: la-cassette-tape-hub-l 1.2s both; }
@keyframes la-cassette-tape-body {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  4.17% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.17%, 62.92% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.83% { transform: translateY(0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.67%, 100% { transform: none; }
}
@keyframes la-cassette-tape-rings {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5% { opacity: 0; animation-timing-function: steps(1, end); }
  92.08%, 100% { opacity: 1; }
}
@keyframes la-cassette-tape-reels {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  92.08%, 100% { opacity: 0; }
}
@keyframes la-cassette-tape-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.5% { opacity: 1; animation-timing-function: steps(1, end); }
  91.67%, 100% { opacity: 0; }
}
@keyframes la-cassette-tape-level {
  0%, 7.5% { transform: translateX(-20px); animation-timing-function: cubic-bezier(.3, 0, .8, .9); }
  63.33%, 69.17% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  91.67% { transform: translateX(-20px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-cassette-tape-hub-l {
  0%, 5% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .8, .9); }
  63.33%, 69.17% { transform: rotate(480deg); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  91.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cassette-tape .la-cassette-tape__body, .la-cassette-tape .la-cassette-tape__rings, .la-cassette-tape .la-cassette-tape__fx-reels, .la-cassette-tape .la-cassette-tape__fx-ink, .la-cassette-tape .la-cassette-tape__level, .la-cassette-tape .la-cassette-tape__hub-l, .la-cassette-tape .la-cassette-tape__hub-r { animation: none !important; } }
`

export function CassetteTapeIcon({ size = 24, animate, className, ...props }: CassetteTapeIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const playedId = `la-cassette-tape-played-${uid}`
  const windowsId = `la-cassette-tape-windows-${uid}`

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
      <defs>
        <clipPath id={playedId}>
          <path className="la-cassette-tape__level" d="M2 4h20v16H2z" />
        </clipPath>
        <mask id={windowsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle cx="8" cy="10" r="3.2" fill="#000" stroke="none" />
          <circle cx="16" cy="10" r="3.2" fill="#000" stroke="none" />
          <path fill="#000" stroke="none" d="m6 21 .7-3.9A1.4 1.4 0 0 1 8.1 16h7.8a1.4 1.4 0 0 1 1.4 1l.7 4" />
        </mask>
      </defs>
      <g className="la-cassette-tape__body">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <g className="la-cassette-tape__rings">
          <circle cx="8" cy="10" r="2" />
          <path d="M8 12h8" />
          <circle cx="16" cy="10" r="2" />
        </g>
        <path d="m6 20 .7-2.9A1.4 1.4 0 0 1 8.1 16h7.8a1.4 1.4 0 0 1 1.4 1l.7 3" />
        <g clipPath={`url(#${playedId})`}>
          <path className="la-cassette-tape__fx-ink" mask={`url(#${windowsId})`} fill="currentColor" stroke="none" d="M3 4h18v16H3z" />
        </g>
        <g className="la-cassette-tape__fx-reels" strokeWidth="1.3">
          <circle className="la-cassette-tape__fx-reels-in" cx="8" cy="10" r="3" />
          <circle className="la-cassette-tape__fx-reels-in" cx="16" cy="10" r="3" />
          <path className="la-cassette-tape__fx-reels-in la-cassette-tape__hub-l" d="M8 10V7.5M8 10l2.17 1.25M8 10l-2.17 1.25" />
          <path className="la-cassette-tape__fx-reels-in la-cassette-tape__hub-r" d="M16 10V7.5M16 10l2.17 1.25M16 10l-2.17 1.25" />
        </g>
      </g>
    </svg>
  )
}

export default CassetteTapeIcon
