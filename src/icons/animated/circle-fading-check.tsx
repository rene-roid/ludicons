import { type SVGProps, useId } from 'react'

export interface CircleFadingCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded, then done: the progress ring winds back and whirls a full turn the way its tail trails; as it slows the
// tick is drawn back like a pen, and the moment the ring stops it is flicked out hard and the whole badge bursts
// into solid ink with the tick shining white on it (circle-check). Then the ink opens up from the middle and clears.
const css = `
.la-circle-fading-check .la-circle-fading-check__ring { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-fading-check .la-circle-fading-check__tick { transform-box: view-box; transform-origin: 10.5px 14.5px; }
.la-circle-fading-check .la-circle-fading-check__fx-ink, .la-circle-fading-check .la-circle-fading-check__fx-hole { transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-circle-fading-check:hover .la-circle-fading-check__ring, .la-circle-fading-check.la-on .la-circle-fading-check__ring { animation: la-circle-fading-check-spin 1.4s both; }
.la-circle-fading-check:hover .la-circle-fading-check__tick, .la-circle-fading-check.la-on .la-circle-fading-check__tick { animation: la-circle-fading-check-tick 1.4s both; }
.la-circle-fading-check:hover .la-circle-fading-check__mark, .la-circle-fading-check.la-on .la-circle-fading-check__mark { animation: la-circle-fading-check-flick 1.4s both; }
.la-circle-fading-check:hover .la-circle-fading-check__fx-ink, .la-circle-fading-check.la-on .la-circle-fading-check__fx-ink { animation: la-circle-fading-check-burst 1.4s both; }
.la-circle-fading-check:hover .la-circle-fading-check__fx-hole, .la-circle-fading-check.la-on .la-circle-fading-check__fx-hole { animation: la-circle-fading-check-clear 1.4s both; }
@keyframes la-circle-fading-check-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  9.29% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  50% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  50.07%, 100% { transform: none; }
}
@keyframes la-circle-fading-check-tick {
  0% { transform: none; animation-timing-function: linear; }
  30.71% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.14% { transform: translate(-0.4px, 1.4px) rotate(8deg); animation-timing-function: linear; }
  50.71% { transform: translate(-0.4px, 1.4px) rotate(8deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { transform: scale(1.12); animation-timing-function: linear; }
  77.14% { transform: scale(1.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.14%, 100% { transform: none; }
}
@keyframes la-circle-fading-check-flick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  30.71% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.14% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.42; animation-timing-function: linear; }
  50.71% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.42; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.29%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-circle-fading-check-burst {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  53.57% { transform: scale(0.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.29% { transform: none; animation-timing-function: steps(1, end); }
  95.36%, 100% { transform: scale(0); }
}
@keyframes la-circle-fading-check-clear {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  77.14% { transform: scale(0.05); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { transform: none; animation-timing-function: steps(1, end); }
  95.36%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-circle-fading-check .la-circle-fading-check__ring, .la-circle-fading-check .la-circle-fading-check__tick, .la-circle-fading-check .la-circle-fading-check__mark, .la-circle-fading-check .la-circle-fading-check__fx-ink, .la-circle-fading-check .la-circle-fading-check__fx-hole { animation: none !important; } }
`

export function CircleFadingCheckIcon({ size = 24, animate, className, ...props }: CircleFadingCheckIconProps) {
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
      className={`la-circle-fading-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-circle-fading-check-outside-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <circle className="la-circle-fading-check__fx-ink" cx="12" cy="12" r="11" fill="#000" stroke="none" />
          <circle className="la-circle-fading-check__fx-hole" cx="12" cy="12" r="11" fill="#fff" stroke="none" />
        </mask>
        <mask id={`la-circle-fading-check-cutout-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <circle className="la-circle-fading-check__fx-hole" cx="12" cy="12" r="11" fill="#000" stroke="none" />
          <g stroke="#000">
            <g className="la-circle-fading-check__tick">
              <path className="la-circle-fading-check__mark" pathLength={1} d="m16 9-5.5 5.5L8 12" />
            </g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-circle-fading-check-outside-${uid})`}>
        <g className="la-circle-fading-check__tick">
          <path className="la-circle-fading-check__mark" pathLength={1} d="m16 9-5.5 5.5L8 12" />
        </g>
      </g>
      <g mask={`url(#la-circle-fading-check-cutout-${uid})`}>
        <circle className="la-circle-fading-check__fx-ink" cx="12" cy="12" r="11" fill="currentColor" stroke="none" />
      </g>
      <g className="la-circle-fading-check__ring">
        <path d="M12 2a10 10 0 0 1 7.38 16.75" />
        <path d="M2.5 8.875a10 10 0 0 0-.5 3" />
        <path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
        <path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
        <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
      </g>
    </svg>
  )
}

export default CircleFadingCheckIcon
