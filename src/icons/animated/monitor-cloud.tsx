import { useId, type SVGProps } from 'react'

export interface MonitorCloudIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A desktop from the cloud: the cloud turns solid and spreads out over the whole screen until it is lit, the
// cloud white in the middle of it; then the ink draws back into the cloud.
const css = `
.la-monitor-cloud .la-monitor-cloud__fx-ink, .la-monitor-cloud .la-monitor-cloud__fx-white { opacity: 0; }
.la-monitor-cloud .la-monitor-cloud__fx-ink, .la-monitor-cloud .la-monitor-cloud__hole { transform-box: view-box; transform-origin: 12px 10.4px; }
.la-monitor-cloud .la-monitor-cloud__hole { transform: scale(0); }
.la-monitor-cloud:hover .la-monitor-cloud__cloud, .la-monitor-cloud.la-on .la-monitor-cloud__cloud { animation: la-monitor-cloud-cloud 1.05s both; }
.la-monitor-cloud:hover .la-monitor-cloud__fx-ink, .la-monitor-cloud.la-on .la-monitor-cloud__fx-ink { animation: la-monitor-cloud-spread 1.05s both; }
.la-monitor-cloud:hover .la-monitor-cloud__fx-white, .la-monitor-cloud.la-on .la-monitor-cloud__fx-white { animation: la-monitor-cloud-white 1.05s both; }
.la-monitor-cloud:hover .la-monitor-cloud__hole, .la-monitor-cloud.la-on .la-monitor-cloud__hole { animation: la-monitor-cloud-clear 1.05s both; }
@keyframes la-monitor-cloud-cloud {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.48% { opacity: 0; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 1; }
}
@keyframes la-monitor-cloud-spread {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  3.81% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.19%, 20% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.95%, 61.9% { opacity: 1; transform: scale(3.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  99.9%, 100% { opacity: 0; transform: none; }
}
@keyframes la-monitor-cloud-white {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30.48% { opacity: 1; animation-timing-function: steps(1, end); }
  67.62%, 100% { opacity: 0; }
}
@keyframes la-monitor-cloud-clear {
  0% { transform: scale(0); animation-timing-function: linear; }
  80.95% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  99.9% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-cloud .la-monitor-cloud__cloud, .la-monitor-cloud .la-monitor-cloud__fx-ink, .la-monitor-cloud .la-monitor-cloud__fx-white, .la-monitor-cloud .la-monitor-cloud__hole { animation: none !important; } }
`

export function MonitorCloudIcon({ size = 24, animate, className, ...props }: MonitorCloudIconProps) {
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
      className={`la-monitor-cloud${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-monitor-cloud-glass-${uid}`}>
          <path d="M2 4h20v12H2z" />
        </clipPath>
        <mask id={`la-monitor-cloud-cut-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-monitor-cloud__fx-white" fill="#000" stroke="#000" d="M11 13a3 3 0 1 1 2.83-4H14a2 2 0 0 1 0 4z" />
          <path className="la-monitor-cloud__hole" fill="#000" stroke="none" d="M11 13a3 3 0 1 1 2.83-4H14a2 2 0 0 1 0 4z" />
        </mask>
      </defs>
      <path className="la-monitor-cloud__cloud" d="M11 13a3 3 0 1 1 2.83-4H14a2 2 0 0 1 0 4z" />
      <g clipPath={`url(#la-monitor-cloud-glass-${uid})`}>
        <g mask={`url(#la-monitor-cloud-cut-${uid})`}>
          <path className="la-monitor-cloud__fx-ink" fill="currentColor" d="M11 13a3 3 0 1 1 2.83-4H14a2 2 0 0 1 0 4z" />
        </g>
      </g>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
    </svg>
  )
}

export default MonitorCloudIcon
