import { type SVGProps, useId } from 'react'

export interface MonitorPcIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: the power button of the tower is pressed, its two drives start up one after the other, and the
// screen comes on from a line across the middle with a prompt on it, two lines of text in white; then it closes to
// a line again and goes out.
const css = `
.la-monitor-pc .la-monitor-pc__power { transform-box: view-box; transform-origin: 18px 17px; }
.la-monitor-pc .la-monitor-pc__fx-screen { transform-box: view-box; transform-origin: 7px 10px; }
.la-monitor-pc .la-monitor-pc__fx-screen, .la-monitor-pc .la-monitor-pc__fx-one, .la-monitor-pc .la-monitor-pc__fx-two { opacity: 0; }
.la-monitor-pc:hover .la-monitor-pc__power, .la-monitor-pc.la-on .la-monitor-pc__power { animation: la-monitor-pc-power 1.06s both; }
.la-monitor-pc:hover .la-monitor-pc__drive-a, .la-monitor-pc.la-on .la-monitor-pc__drive-a { animation: la-monitor-pc-drive-a 1.06s both; }
.la-monitor-pc:hover .la-monitor-pc__drive-b, .la-monitor-pc.la-on .la-monitor-pc__drive-b { animation: la-monitor-pc-drive-b 1.06s both; }
.la-monitor-pc:hover .la-monitor-pc__fx-screen, .la-monitor-pc.la-on .la-monitor-pc__fx-screen { animation: la-monitor-pc-screen 1.06s both; }
.la-monitor-pc:hover .la-monitor-pc__fx-one, .la-monitor-pc.la-on .la-monitor-pc__fx-one { animation: la-monitor-pc-one 1.06s both; }
.la-monitor-pc:hover .la-monitor-pc__fx-two, .la-monitor-pc.la-on .la-monitor-pc__fx-two { animation: la-monitor-pc-two 1.06s both; }
@keyframes la-monitor-pc-power {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.38% { transform: scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.53%, 100% { transform: none; }
}
@keyframes la-monitor-pc-drive-a {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  13.21% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.02%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-monitor-pc-drive-b {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  19.81% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.3% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.62%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-monitor-pc-screen {
  0% { opacity: 0; transform: scaleY(.02); animation-timing-function: steps(1, end); }
  28.3% { opacity: 1; transform: scaleY(.02); animation-timing-function: cubic-bezier(.3, .2, .2, 1); }
  42.45% { opacity: 1; transform: none; animation-timing-function: linear; }
  75.47% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  92.45% { opacity: 1; transform: scaleY(.02); animation-timing-function: steps(1, end); }
  92.55%, 100% { opacity: 0; transform: scaleY(.02); }
}
@keyframes la-monitor-pc-one {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  40.57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.83%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-monitor-pc-two {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  50.94% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.32%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-pc .la-monitor-pc__power, .la-monitor-pc .la-monitor-pc__drive-a, .la-monitor-pc .la-monitor-pc__drive-b, .la-monitor-pc .la-monitor-pc__fx-screen, .la-monitor-pc .la-monitor-pc__fx-one, .la-monitor-pc .la-monitor-pc__fx-two { animation: none !important; } }
`

export function MonitorPcIcon({ size = 24, animate, className, ...props }: MonitorPcIconProps) {
  const id = `la-monitor-pc-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-monitor-pc${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-text`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-monitor-pc__fx-one" pathLength={1} stroke="#000" strokeWidth={1.8} d="M5 8.4h4.6" />
          <path className="la-monitor-pc__fx-two" pathLength={1} stroke="#000" strokeWidth={1.8} d="M5 11.8h2.8" />
        </mask>
      </defs>
      <g className="la-monitor-pc__fx-screen">
        <g mask={`url(#${id}-text)`}>
          <path className="la-monitor-pc__fx-screen-glass" fill="currentColor" stroke="none" d="M4 5h7.4a.6.6 0 0 1 .6.6v8.8a.6.6 0 0 1-.6.6H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
        </g>
      </g>
      <path d="M10 15H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6" />
      <path d="M10 19H5" />
      <path className="la-monitor-pc__drive-a" pathLength={1} d="M14 11h8" />
      <path className="la-monitor-pc__drive-b" pathLength={1} d="M14 7h8" />
      <path className="la-monitor-pc__power" d="M18 17h.01" />
      <path d="M9 19v-4" />
      <rect x="14" y="3" width="8" height="18" rx="1" />
    </svg>
  )
}

export default MonitorPcIcon
