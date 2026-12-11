import type { SVGProps } from 'react'

export interface CassetteTapeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fast-forward, then rewind: the key is pressed and the cassette clicks down; the tape whizzes off the left reel
// onto the right one, so the left pack shrinks while the right one swells, and the strip between them runs
// right and tilts to stay on both reels' bottoms. It stops with a clunk at the end of the tape, then rewinds:
// the strip runs back left and the packs trade back to their even sizes. The reels keep a 2-unit stroke at
// every size (stroke-width is 2 / scale on the same stops), and nothing spins: the reels are plain circles.
const css = `
.la-cassette-tape__body { transform-box: view-box; transform-origin: 12px 20px; }
.la-cassette-tape__reel-l { transform-box: view-box; transform-origin: 8px 10px; }
.la-cassette-tape__reel-r { transform-box: view-box; transform-origin: 16px 10px; }
.la-cassette-tape__tape { transform-box: view-box; transform-origin: 12px 12px; }
.la-cassette-tape:hover .la-cassette-tape__body, .la-cassette-tape.la-on .la-cassette-tape__body { animation: la-cassette-tape-clunk 1.1s both; }
.la-cassette-tape:hover .la-cassette-tape__reel-l, .la-cassette-tape.la-on .la-cassette-tape__reel-l { animation: la-cassette-tape-pack-l 1.1s both; }
.la-cassette-tape:hover .la-cassette-tape__reel-r, .la-cassette-tape.la-on .la-cassette-tape__reel-r { animation: la-cassette-tape-pack-r 1.1s both; }
.la-cassette-tape:hover .la-cassette-tape__tape, .la-cassette-tape.la-on .la-cassette-tape__tape { animation: la-cassette-tape-run 1.1s both; }
@keyframes la-cassette-tape-clunk {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  5% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { transform: none; }
  42% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { transform: translateY(.8px) rotate(-2deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%, 100% { transform: none; }
}
@keyframes la-cassette-tape-pack-l {
  0%, 8% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42%, 52% { transform: scale(.7); stroke-width: 2.857; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-cassette-tape-pack-r {
  0%, 8% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42%, 52% { transform: scale(1.32); stroke-width: 1.515; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-cassette-tape-run {
  0%, 8% { transform: none; stroke-dasharray: 1.05 0; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14% { stroke-dasharray: .14 .1; }
  42%, 52% { transform: translateY(.02px) rotate(8deg); stroke-dasharray: .14 .1; stroke-dashoffset: -1.44; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  86% { stroke-dasharray: .14 .1; }
  92%, 100% { transform: none; stroke-dasharray: 1.05 0; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cassette-tape .la-cassette-tape__body, .la-cassette-tape .la-cassette-tape__reel-l, .la-cassette-tape .la-cassette-tape__reel-r, .la-cassette-tape .la-cassette-tape__tape { animation: none !important; } }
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
      <g className="la-cassette-tape__body">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <circle className="la-cassette-tape__reel-l" cx="8" cy="10" r="2" />
        <path className="la-cassette-tape__tape" pathLength={1} d="M8 12h8" />
        <circle className="la-cassette-tape__reel-r" cx="16" cy="10" r="2" />
        <path d="m6 20 .7-2.9A1.4 1.4 0 0 1 8.1 16h7.8a1.4 1.4 0 0 1 1.4 1l.7 3" />
      </g>
    </svg>
  )
}

export default CassetteTapeIcon
