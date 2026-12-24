import { type SVGProps, useId } from 'react'

export interface CloudCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Saved: the tick is drawn back like a pen and flicked out hard, and with that the whole cloud fills up solid with
// everything that is now safely in it; it stays full for a moment, then the ink clears out over the top. The tick
// keeps a clear gap round it.
const css = `
.la-cloud-check .la-cloud-check__tick { transform-box: view-box; transform-origin: 11.5px 20.5px; }
.la-cloud-check .la-cloud-check__fx-ink { opacity: 0; }
.la-cloud-check:hover .la-cloud-check__tick, .la-cloud-check.la-on .la-cloud-check__tick { animation: la-cloud-check-tick 1.15s both; }
.la-cloud-check:hover .la-cloud-check__mark, .la-cloud-check.la-on .la-cloud-check__mark { animation: la-cloud-check-flick 1.15s both; }
.la-cloud-check:hover .la-cloud-check__fx-ink, .la-cloud-check.la-on .la-cloud-check__fx-ink { animation: la-cloud-check-fill 1.15s both, la-cloud-check-ink-show 1.15s both; }
@keyframes la-cloud-check-tick {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.26% { transform: translate(-0.4px, 1px) rotate(7deg); animation-timing-function: linear; }
  23.48% { transform: translate(-0.4px, 1px) rotate(7deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.04% { transform: translate(0.8px, -1.2px) rotate(-4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.65%, 100% { transform: none; }
}
@keyframes la-cloud-check-flick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.26% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.45; animation-timing-function: linear; }
  23.48% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.45; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.17%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-check-fill {
  0% { transform: translate(0px, 17px); animation-timing-function: linear; }
  26.09% { transform: translate(0px, 17px); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  45.22% { transform: none; animation-timing-function: linear; }
  69.57% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  90.43%, 100% { transform: translate(0px, -17px); }
}
@keyframes la-cloud-check-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25.65% { opacity: 1; animation-timing-function: steps(1, end); }
  90.87%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-check .la-cloud-check__tick, .la-cloud-check .la-cloud-check__mark, .la-cloud-check .la-cloud-check__fx-ink { animation: none !important; } }
`

export function CloudCheckIcon({ size = 24, animate, className, ...props }: CloudCheckIconProps) {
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
      className={`la-cloud-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-cloud-check-cloud-${uid}`}>
          <path d="M17.5 17H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z" />
        </clipPath>
        <mask id={`la-cloud-check-gap-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g className="la-cloud-check__tick" stroke="#000" strokeWidth={5.4}>
            <path className="la-cloud-check__mark" pathLength={1} d="m17 15-5.5 5.5L9 18" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-cloud-check-gap-${uid})`}>
        <g clipPath={`url(#la-cloud-check-cloud-${uid})`}>
          <path className="la-cloud-check__fx-ink" fill="currentColor" stroke="none" d="M0 2h24v16H0z" />
        </g>
      </g>
      <path d="M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327" />
      <g className="la-cloud-check__tick">
        <path className="la-cloud-check__mark" pathLength={1} d="m17 15-5.5 5.5L9 18" />
      </g>
    </svg>
  )
}

export default CloudCheckIcon
