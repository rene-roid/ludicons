import type { SVGProps } from 'react'

export interface TrainTrackIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Laying track: the line is taken up, the rails drawing back and gathering the sleepers into one, and then it is
// laid again up the hill, a length of rail and one sleeper at a time.
const css = `
.la-train-track:hover .la-train-track__tie-1, .la-train-track.la-on .la-train-track__tie-1 { animation: la-train-track-tie-1 1.2s both; }
.la-train-track:hover .la-train-track__tie-2, .la-train-track.la-on .la-train-track__tie-2 { animation: la-train-track-tie-2 1.2s both; }
.la-train-track:hover .la-train-track__tie-3, .la-train-track.la-on .la-train-track__tie-3 { animation: la-train-track-tie-3 1.2s both; }
.la-train-track:hover .la-train-track__tie-4, .la-train-track.la-on .la-train-track__tie-4 { animation: la-train-track-tie-4 1.2s both; }
.la-train-track:hover .la-train-track__rail, .la-train-track.la-on .la-train-track__rail { animation: la-train-track-rail 1.2s both; }
@keyframes la-train-track-tie-1 {
  0%, 22.5% { transform: none; animation-timing-function: linear; }
  30%, 42% { transform: translate(-3px, 3px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  53%, 100% { transform: none; }
}
@keyframes la-train-track-tie-2 {
  0%, 15% { transform: none; animation-timing-function: linear; }
  22.5% { transform: translate(-3px, 3px); animation-timing-function: linear; }
  30%, 42% { transform: translate(-6px, 6px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  53% { transform: translate(-3px, 3px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-train-track-tie-3 {
  0%, 7.5% { transform: none; animation-timing-function: linear; }
  15% { transform: translate(-3px, 3px); animation-timing-function: linear; }
  22.5% { transform: translate(-6px, 6px); animation-timing-function: linear; }
  30%, 42% { transform: translate(-9px, 9px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  53% { transform: translate(-6px, 6px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  64% { transform: translate(-3px, 3px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  75%, 100% { transform: none; }
}
@keyframes la-train-track-tie-4 {
  0% { transform: none; animation-timing-function: linear; }
  7.5% { transform: translate(-3px, 3px); animation-timing-function: linear; }
  15% { transform: translate(-6px, 6px); animation-timing-function: linear; }
  22.5% { transform: translate(-9px, 9px); animation-timing-function: linear; }
  30%, 42% { transform: translate(-12px, 12px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  53% { transform: translate(-9px, 9px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  64% { transform: translate(-6px, 6px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  75% { transform: translate(-3px, 3px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-train-track-rail {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: linear; }
  30%, 42% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .8; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  53% { stroke-dashoffset: .6; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  64% { stroke-dashoffset: .4; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  75% { stroke-dashoffset: .2; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  88%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-train-track .la-train-track__tie-1, .la-train-track .la-train-track__tie-2, .la-train-track .la-train-track__tie-3, .la-train-track .la-train-track__tie-4, .la-train-track .la-train-track__rail { animation: none !important; } }
`

export function TrainTrackIcon({ size = 24, animate, className, ...props }: TrainTrackIconProps) {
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
      className={`la-train-track${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-train-track__rail" pathLength={1} d="M2 17 17 2" />
      <path className="la-train-track__rail" pathLength={1} d="M7 22 22 7" />
      <path d="m2 14 8 8" />
      <path className="la-train-track__tie-1" d="m5 11 8 8" />
      <path className="la-train-track__tie-2" d="m8 8 8 8" />
      <path className="la-train-track__tie-3" d="m11 5 8 8" />
      <path className="la-train-track__tie-4" d="m14 2 8 8" />
    </svg>
  )
}

export default TrainTrackIcon
