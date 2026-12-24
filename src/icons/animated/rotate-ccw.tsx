import type { SVGProps } from 'react'

export interface RotateCcwIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rewind and play again: the arrow winds back and races once round anticlockwise while the rewind sign is lit in
// the middle; as it brakes, the sign jumps to play, solid and big, and is pressed.
const css = `
.la-rotate-ccw .la-rotate-ccw__fx-rew, .la-rotate-ccw .la-rotate-ccw__fx-play { opacity: 0; }
.la-rotate-ccw .la-rotate-ccw__fit { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-ccw .la-rotate-ccw__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-ccw .la-rotate-ccw__fx-rew { transform-box: view-box; transform-origin: 12px 12px; }
.la-rotate-ccw .la-rotate-ccw__fx-play { transform-box: view-box; transform-origin: 11.5px 12px; }
.la-rotate-ccw:hover .la-rotate-ccw__fit, .la-rotate-ccw.la-on .la-rotate-ccw__fit { animation: la-rotate-ccw-fit 1.2s both; }
.la-rotate-ccw:hover .la-rotate-ccw__spin, .la-rotate-ccw.la-on .la-rotate-ccw__spin { animation: la-rotate-ccw-spin 1.2s both; }
.la-rotate-ccw:hover .la-rotate-ccw__fx-rew, .la-rotate-ccw.la-on .la-rotate-ccw__fx-rew { animation: la-rotate-ccw-rew 1.2s both; }
.la-rotate-ccw:hover .la-rotate-ccw__fx-play, .la-rotate-ccw.la-on .la-rotate-ccw__fx-play { animation: la-rotate-ccw-play 1.2s both; }
@keyframes la-rotate-ccw-fit {
  0% { transform: none; animation-timing-function: ease-in-out; }
  15%, 53.33% { transform: scale(.86); animation-timing-function: ease-in-out; }
  74.17%, 100% { transform: none; }
}
@keyframes la-rotate-ccw-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18.33% { transform: rotate(35deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  79.17% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  79.33%, 100% { transform: none; }
}
@keyframes la-rotate-ccw-rew {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  5.83% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.83%, 50% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  50.08%, 100% { opacity: 0; transform: none; }
}
@keyframes la-rotate-ccw-play {
  0% { opacity: 0; transform: scale(.7); animation-timing-function: steps(1, end); }
  50% { opacity: 1; transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.33% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  88.42% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rotate-ccw .la-rotate-ccw__fit, .la-rotate-ccw .la-rotate-ccw__spin, .la-rotate-ccw .la-rotate-ccw__fx-rew, .la-rotate-ccw .la-rotate-ccw__fx-play { animation: none !important; } }
`

export function RotateCcwIcon({ size = 24, animate, className, ...props }: RotateCcwIconProps) {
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
      className={`la-rotate-ccw${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-rotate-ccw__fit">
        <g className="la-rotate-ccw__spin">
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
        </g>
      </g>
      <path className="la-rotate-ccw__fx-rew" fill="currentColor" strokeWidth={1.2} d="M11.2 9.2v5.6L7 12zM16.4 9.2v5.6L12.2 12z" />
      <path className="la-rotate-ccw__fx-play" fill="currentColor" d="M9.8 8.8v6.4l5.2-3.2z" />
    </svg>
  )
}

export default RotateCcwIcon
