import { useId, type SVGProps } from 'react'

export interface MonitorCloudIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Saved to the cloud: a file flies up out of each corner of the screen and into the cloud, which swells as it swallows
// it and fills up by half, then to the top; once it is all stored it clears again.
const css = `
.la-monitor-cloud .la-monitor-cloud__cloud { transform-box: view-box; transform-origin: 12px 10px; }
.la-monitor-cloud .la-monitor-cloud__fx-full, .la-monitor-cloud .la-monitor-cloud__fx-file-a, .la-monitor-cloud .la-monitor-cloud__fx-file-b { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-monitor-cloud:hover .la-monitor-cloud__cloud, .la-monitor-cloud.la-on .la-monitor-cloud__cloud { animation: la-monitor-cloud-swallow 1.2s both; }
.la-monitor-cloud:hover .la-monitor-cloud__fx-full, .la-monitor-cloud.la-on .la-monitor-cloud__fx-full { animation: la-monitor-cloud-full 1.2s both; }
.la-monitor-cloud:hover .la-monitor-cloud__level, .la-monitor-cloud.la-on .la-monitor-cloud__level { animation: la-monitor-cloud-fill 1.2s both; }
.la-monitor-cloud:hover .la-monitor-cloud__fx-file-a, .la-monitor-cloud.la-on .la-monitor-cloud__fx-file-a { animation: la-monitor-cloud-file-a 1.2s both; }
.la-monitor-cloud:hover .la-monitor-cloud__fx-file-b, .la-monitor-cloud.la-on .la-monitor-cloud__fx-file-b { animation: la-monitor-cloud-file-b 1.2s both; }
@keyframes la-monitor-cloud-swallow {
  0%, 23% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { transform: scale(1.14); animation-timing-function: ease-in-out; }
  41%, 50% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { transform: scale(1.18); animation-timing-function: ease-in-out; }
  70%, 100% { transform: none; }
}
@keyframes la-monitor-cloud-full {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; }
}
@keyframes la-monitor-cloud-fill {
  0%, 23% { transform: translateY(9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33%, 50% { transform: translateY(4.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61%, 76% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { transform: translateY(9px); animation-timing-function: steps(1, end); }
  98%, 100% { transform: none; }
}
@keyframes la-monitor-cloud-file-a {
  0%, 1% { opacity: 0; transform: translateY(1px) scale(.3); animation-timing-function: steps(1, end); }
  1.1% { opacity: 1; transform: translateY(1px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 13% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25% { opacity: 1; transform: translate(4.6px, -2.6px) scale(.5); animation-timing-function: steps(1, end); }
  25.1%, 100% { opacity: 0; transform: translate(4.6px, -2.6px) scale(.5); }
}
@keyframes la-monitor-cloud-file-b {
  0%, 28% { opacity: 0; transform: translateY(-1px) scale(.3); animation-timing-function: steps(1, end); }
  28.1% { opacity: 1; transform: translateY(-1px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37%, 40% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52% { opacity: 1; transform: translate(-4.4px, 3px) scale(.5); animation-timing-function: steps(1, end); }
  52.1%, 100% { opacity: 0; transform: translate(-4.4px, 3px) scale(.5); }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-cloud .la-monitor-cloud__cloud, .la-monitor-cloud .la-monitor-cloud__fx-full, .la-monitor-cloud .la-monitor-cloud__level, .la-monitor-cloud .la-monitor-cloud__fx-file-a, .la-monitor-cloud .la-monitor-cloud__fx-file-b { animation: none !important; } }
`

export function MonitorCloudIcon({ size = 24, animate, className, ...props }: MonitorCloudIconProps) {
  const id = `la-monitor-cloud-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <clipPath id={`${id}-level`}>
          <rect className="la-monitor-cloud__level" x="6" y="5.5" width="12" height="9" />
        </clipPath>
      </defs>
      <path className="la-monitor-cloud__fx-file-a" fill="currentColor" stroke="none" d="M4.6 11.6h1.6l1.2 1.2v1.9a.5.5 0 0 1-.5.5H4.6a.5.5 0 0 1-.5-.5v-2.6a.5.5 0 0 1 .5-.5z" />
      <path className="la-monitor-cloud__fx-file-b" fill="currentColor" stroke="none" d="M17.1 4.8h1.6L19.9 6v1.9a.5.5 0 0 1-.5.5h-2.3a.5.5 0 0 1-.5-.5V5.3a.5.5 0 0 1 .5-.5z" />
      <g className="la-monitor-cloud__cloud">
        <path d="M11 13a3 3 0 1 1 2.83-4H14a2 2 0 0 1 0 4z" />
        <g clipPath={`url(#${id}-level)`}>
          <path className="la-monitor-cloud__fx-full" fill="currentColor" d="M11 13a3 3 0 1 1 2.83-4H14a2 2 0 0 1 0 4z" />
        </g>
      </g>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
    </svg>
  )
}

export default MonitorCloudIcon
