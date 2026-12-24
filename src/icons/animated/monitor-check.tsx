import { type SVGProps, useId } from 'react'

export interface MonitorCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Installing: the screen goes black and a white progress bar runs across it, fast, then slower, and gets stuck just before the end, as they always
// do; one last push, and it snaps into a big white tick that is flicked across the screen, with rays flying off it: done. Then the lights come on.
// Everything on the black screen is cut out of it with a mask.
const css = `
.la-monitor-check .la-monitor-check__fx-dark { opacity: 0; transform-box: view-box; transform-origin: 12px 10px; }
.la-monitor-check .la-monitor-check__fx-track, .la-monitor-check .la-monitor-check__fx-bar, .la-monitor-check .la-monitor-check__fx-tick, .la-monitor-check .la-monitor-check__fx-ray { opacity: 0; }
.la-monitor-check:hover .la-monitor-check__fx-dark, .la-monitor-check.la-on .la-monitor-check__fx-dark { animation: la-monitor-check-dark 1.45s both; }
.la-monitor-check:hover .la-monitor-check__tick, .la-monitor-check.la-on .la-monitor-check__tick { animation: la-monitor-check-tick 1.45s both; }
.la-monitor-check:hover .la-monitor-check__knock, .la-monitor-check.la-on .la-monitor-check__knock { animation: la-monitor-check-knock 1.45s both; }
.la-monitor-check:hover .la-monitor-check__fx-track, .la-monitor-check.la-on .la-monitor-check__fx-track { animation: la-monitor-check-track 1.45s both; }
.la-monitor-check:hover .la-monitor-check__fx-bar, .la-monitor-check.la-on .la-monitor-check__fx-bar { animation: la-monitor-check-bar 1.45s both; }
.la-monitor-check:hover .la-monitor-check__fx-tick, .la-monitor-check.la-on .la-monitor-check__fx-tick { animation: la-monitor-check-fx-tick 1.45s both; }
.la-monitor-check:hover .la-monitor-check__fx-ray, .la-monitor-check.la-on .la-monitor-check__fx-ray { animation: la-monitor-check-ray 1.45s both; }
@keyframes la-monitor-check-dark {
  0% { opacity: 0; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  2.07% { opacity: 1; transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.66%, 88.97% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95.86% { opacity: 1; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  95.93%, 100% { opacity: 0; transform: scaleY(.1); }
}
@keyframes la-monitor-check-tick {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10% { opacity: 0; animation-timing-function: steps(1, end); }
  89.66%, 100% { opacity: 1; }
}
@keyframes la-monitor-check-knock {
  0%, 60.62% { transform: none; animation-timing-function: steps(1, end); }
  60.69% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.03%, 100% { transform: none; }
}
@keyframes la-monitor-check-track {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.34% { opacity: 1; animation-timing-function: steps(1, end); }
  57.93%, 100% { opacity: 0; }
}
@keyframes la-monitor-check-bar {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  11.72% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.55; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.97% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.62%, 52.41% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.13; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.55% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  57.93%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-monitor-check-fx-tick {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  57.93% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.72; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  66.21%, 95.93% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-monitor-check-ray {
  0% { opacity: 0; stroke-dasharray: 0.5 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63.45% { opacity: 1; stroke-dasharray: 0.5 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.17% { opacity: 1; stroke-dasharray: 0.5 3; stroke-dashoffset: -0.5; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.31% { opacity: 1; stroke-dasharray: .2 3; stroke-dashoffset: -.8; animation-timing-function: steps(1, end); }
  79.38%, 100% { opacity: 0; stroke-dasharray: .2 3; stroke-dashoffset: -.8; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-check .la-monitor-check__fx-dark, .la-monitor-check .la-monitor-check__tick, .la-monitor-check .la-monitor-check__knock, .la-monitor-check .la-monitor-check__fx-track, .la-monitor-check .la-monitor-check__fx-bar, .la-monitor-check .la-monitor-check__fx-tick, .la-monitor-check .la-monitor-check__fx-ray { animation: none !important; } }
`

export function MonitorCheckIcon({ size = 24, animate, className, ...props }: MonitorCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const screenId = `la-monitor-check-screen-${uid}`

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
      className={`la-monitor-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={screenId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g stroke="black">
            <path className="la-monitor-check__fx-track" strokeWidth={1} d="M5.5 10h13" />
            <path className="la-monitor-check__fx-bar" pathLength={1} strokeWidth={3.4} d="M5.5 10h13" />
            <path className="la-monitor-check__fx-tick" pathLength={1} strokeWidth={2.4} d="m8 10.4 2.9 2.9 5.6-5.8" />
            <path className="la-monitor-check__fx-ray" pathLength={1} strokeWidth={1.5} d="M5.8 10 3.6 10" />
            <path className="la-monitor-check__fx-ray" pathLength={1} strokeWidth={1.5} d="M19 10 20.6 10" />
            <path className="la-monitor-check__fx-ray" pathLength={1} strokeWidth={1.5} d="M7.58 6.9 5.77 5.64" />
            <path className="la-monitor-check__fx-ray" pathLength={1} strokeWidth={1.5} d="M17.9 5.87 19.37 4.84" />
            <path className="la-monitor-check__fx-ray" pathLength={1} strokeWidth={1.5} d="M7.58 13.1 5.77 14.36" />
            <path className="la-monitor-check__fx-ray" pathLength={1} strokeWidth={1.5} d="M16.59 13.21 18.39 14.47" />
          </g>
        </mask>
      </defs>
      <g className="la-monitor-check__knock">
        <path className="la-monitor-check__tick" d="m9 10 2 2 4-4" />
        <g mask={`url(#${screenId})`}>
          <rect className="la-monitor-check__fx-dark" x="2" y="3" width="20" height="14" rx="2" fill="currentColor" stroke="none" />
        </g>
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <path d="M12 17v4" />
        <path d="M8 21h8" />
      </g>
    </svg>
  )
}

export default MonitorCheckIcon
