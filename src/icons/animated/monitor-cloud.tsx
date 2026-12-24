import { type SVGProps, useId } from 'react'

export interface MonitorCloudIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The weather report, and it does not look good: the screen goes black, the cloud floats up in white, it starts to rain, and then lightning strikes out
// of it, once, twice, three times, and with every strike the whole picture flashes to its negative. Then it clears up again.
// Everything on the black screen is cut out of it with a mask; the flash draws the picture the other way round.
const css = `
.la-monitor-cloud .la-monitor-cloud__fx-dark { opacity: 0; transform-box: view-box; transform-origin: 12px 10px; }
.la-monitor-cloud .la-monitor-cloud__fx-cloud { transform-box: view-box; transform-origin: 0px 0px; opacity: 0; }
.la-monitor-cloud .la-monitor-cloud__fx-puff, .la-monitor-cloud .la-monitor-cloud__fx-rain-1, .la-monitor-cloud .la-monitor-cloud__fx-rain-2, .la-monitor-cloud .la-monitor-cloud__fx-bolt, .la-monitor-cloud .la-monitor-cloud__fx-flash { opacity: 0; }
.la-monitor-cloud:hover .la-monitor-cloud__fx-dark, .la-monitor-cloud.la-on .la-monitor-cloud__fx-dark { animation: la-monitor-cloud-dark 1.4s both; }
.la-monitor-cloud:hover .la-monitor-cloud__cloud, .la-monitor-cloud.la-on .la-monitor-cloud__cloud { animation: la-monitor-cloud-cloud 1.4s both; }
.la-monitor-cloud:hover .la-monitor-cloud__fx-cloud, .la-monitor-cloud.la-on .la-monitor-cloud__fx-cloud { animation: la-monitor-cloud-fx-cloud 1.4s both; }
.la-monitor-cloud:hover .la-monitor-cloud__fx-puff, .la-monitor-cloud.la-on .la-monitor-cloud__fx-puff { animation: la-monitor-cloud-puff 1.4s both; }
.la-monitor-cloud:hover .la-monitor-cloud__fx-rain-1, .la-monitor-cloud.la-on .la-monitor-cloud__fx-rain-1 { animation: la-monitor-cloud-rain-1 1.4s both; }
.la-monitor-cloud:hover .la-monitor-cloud__fx-rain-2, .la-monitor-cloud.la-on .la-monitor-cloud__fx-rain-2 { animation: la-monitor-cloud-rain-2 1.4s both; }
.la-monitor-cloud:hover .la-monitor-cloud__fx-bolt, .la-monitor-cloud.la-on .la-monitor-cloud__fx-bolt { animation: la-monitor-cloud-bolt 1.4s both; }
.la-monitor-cloud:hover .la-monitor-cloud__fx-flash, .la-monitor-cloud.la-on .la-monitor-cloud__fx-flash { animation: la-monitor-cloud-flash 1.4s both; }
.la-monitor-cloud:hover .la-monitor-cloud__knock, .la-monitor-cloud.la-on .la-monitor-cloud__knock { animation: la-monitor-cloud-knock 1.4s both; }
@keyframes la-monitor-cloud-dark {
  0% { opacity: 0; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  2.14% { opacity: 1; transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 88.57% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95.71% { opacity: 1; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  95.79%, 100% { opacity: 0; transform: scaleY(.1); }
}
@keyframes la-monitor-cloud-cloud {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.36% { opacity: 0; animation-timing-function: steps(1, end); }
  89.29%, 100% { opacity: 1; }
}
@keyframes la-monitor-cloud-fx-cloud {
  0%, 7.14% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 77.14% { opacity: 1; transform: translate(12px, 7.5px) scale(.78) translate(-12px, -10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.86%, 100% { opacity: 1; transform: none; }
}
@keyframes la-monitor-cloud-puff {
  0% { opacity: 1; fill: transparent; animation-timing-function: steps(1, end); }
  10% { opacity: 1; fill: black; animation-timing-function: steps(1, end); }
  87.86%, 100% { opacity: 1; fill: transparent; }
}
@keyframes la-monitor-cloud-rain-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  13.57% { opacity: 1; transform: translate(-.00px, 0px); animation-timing-function: linear; }
  23.57% { opacity: 1; transform: translate(-1.75px, 5px); animation-timing-function: steps(1, end); }
  23.64% { opacity: 0; transform: translate(-.00px, 0px); animation-timing-function: steps(1, end); }
  24.29% { opacity: 1; transform: translate(-.00px, 0px); animation-timing-function: linear; }
  34.29% { opacity: 1; transform: translate(-1.75px, 5px); animation-timing-function: steps(1, end); }
  34.36% { opacity: 0; transform: translate(-.00px, 0px); animation-timing-function: steps(1, end); }
  35% { opacity: 1; transform: translate(-.00px, 0px); animation-timing-function: linear; }
  45% { opacity: 1; transform: translate(-1.75px, 5px); animation-timing-function: steps(1, end); }
  45.07%, 100% { opacity: 0; transform: translate(-.00px, 0px); }
}
@keyframes la-monitor-cloud-rain-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  18.93% { opacity: 1; transform: translate(-.00px, 0px); animation-timing-function: linear; }
  28.93% { opacity: 1; transform: translate(-1.75px, 5px); animation-timing-function: steps(1, end); }
  29% { opacity: 0; transform: translate(-.00px, 0px); animation-timing-function: steps(1, end); }
  29.64% { opacity: 1; transform: translate(-.00px, 0px); animation-timing-function: linear; }
  39.64% { opacity: 1; transform: translate(-1.75px, 5px); animation-timing-function: steps(1, end); }
  39.71% { opacity: 0; transform: translate(-.00px, 0px); animation-timing-function: steps(1, end); }
  40.36% { opacity: 1; transform: translate(-.00px, 0px); animation-timing-function: linear; }
  50.36% { opacity: 1; transform: translate(-1.75px, 5px); animation-timing-function: steps(1, end); }
  50.43%, 100% { opacity: 0; transform: translate(-.00px, 0px); }
}
@keyframes la-monitor-cloud-bolt {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  44.29% { opacity: 1; animation-timing-function: steps(1, end); }
  74.29%, 100% { opacity: 0; }
}
@keyframes la-monitor-cloud-flash {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  44.29% { opacity: 1; animation-timing-function: steps(1, end); }
  49.29% { opacity: 0; animation-timing-function: steps(1, end); }
  54.29% { opacity: 1; animation-timing-function: steps(1, end); }
  59.29% { opacity: 0; animation-timing-function: steps(1, end); }
  64.29% { opacity: 1; animation-timing-function: steps(1, end); }
  68.57%, 100% { opacity: 0; }
}
@keyframes la-monitor-cloud-knock {
  0%, 44.21% { transform: none; animation-timing-function: steps(1, end); }
  44.29% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55%, 64.21% { transform: none; animation-timing-function: steps(1, end); }
  64.29% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-cloud .la-monitor-cloud__fx-dark, .la-monitor-cloud .la-monitor-cloud__cloud, .la-monitor-cloud .la-monitor-cloud__fx-cloud, .la-monitor-cloud .la-monitor-cloud__fx-puff, .la-monitor-cloud .la-monitor-cloud__fx-rain-1, .la-monitor-cloud .la-monitor-cloud__fx-rain-2, .la-monitor-cloud .la-monitor-cloud__fx-bolt, .la-monitor-cloud .la-monitor-cloud__fx-flash, .la-monitor-cloud .la-monitor-cloud__knock { animation: none !important; } }
`

export function MonitorCloudIcon({ size = 24, animate, className, ...props }: MonitorCloudIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const screenId = `la-monitor-cloud-screen-${uid}`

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
        <mask id={screenId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g stroke="black">
            <g className="la-monitor-cloud__fx-cloud">
              <path className="la-monitor-cloud__fx-puff" d="M11 13a3 3 0 1 1 2.83-4H14a2 2 0 0 1 0 4z" />
            </g>
            <path className="la-monitor-cloud__fx-rain-1" strokeWidth={1.5} d="M8.8 11.4l-.6 1.7M15.6 11.4l-.6 1.7" />
            <path className="la-monitor-cloud__fx-rain-2" strokeWidth={1.5} d="M12.2 11.4l-.6 1.7" />
            <path className="la-monitor-cloud__fx-bolt" fill="black" stroke="none" d="M12.9 10.9 9.9 13.6h1.8l-.9 2.5 3.4-3.3h-1.9l1.3-1.9z" />
          </g>
          <g className="la-monitor-cloud__fx-flash">
            <rect x="3.6" y="4.6" width="16.8" height="10.8" rx="1" fill="black" stroke="none" />
            <path className="la-monitor-cloud__fx-cloud" fill="white" stroke="white" d="M11 13a3 3 0 1 1 2.83-4H14a2 2 0 0 1 0 4z" />
            <path fill="white" stroke="white" strokeWidth={.5} d="M12.9 10.9 9.9 13.6h1.8l-.9 2.5 3.4-3.3h-1.9l1.3-1.9z" />
          </g>
        </mask>
      </defs>
      <g className="la-monitor-cloud__knock">
        <path className="la-monitor-cloud__cloud" d="M11 13a3 3 0 1 1 2.83-4H14a2 2 0 0 1 0 4z" />
        <g mask={`url(#${screenId})`}>
          <rect className="la-monitor-cloud__fx-dark" x="2" y="3" width="20" height="14" rx="2" fill="currentColor" stroke="none" />
        </g>
        <path d="M12 17v4" />
        <path d="M8 21h8" />
        <rect x="2" y="3" width="20" height="14" rx="2" />
      </g>
    </svg>
  )
}

export default MonitorCloudIcon
