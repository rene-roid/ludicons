import { type SVGProps, useId } from 'react'

export interface MonitorPcIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: the power button is pressed, the two drives of the tower chatter, and the screen comes on black and
// says HI in big white letters; then it is switched off again.
const css = `
.la-monitor-pc .la-monitor-pc__power { transform-box: view-box; transform-origin: 18px 17px; }
.la-monitor-pc .la-monitor-pc__drive-a, .la-monitor-pc .la-monitor-pc__drive-b { transform-box: view-box; transform-origin: 14px 9px; }
.la-monitor-pc .la-monitor-pc__fx-on { opacity: 0; transform-box: view-box; transform-origin: 7px 10px; }
.la-monitor-pc .la-monitor-pc__fx-h { opacity: 0; }
.la-monitor-pc .la-monitor-pc__fx-i { opacity: 0; }
.la-monitor-pc:hover .la-monitor-pc__power, .la-monitor-pc.la-on .la-monitor-pc__power { animation: la-monitor-pc-press 1.25s both; }
.la-monitor-pc:hover .la-monitor-pc__drive-a, .la-monitor-pc.la-on .la-monitor-pc__drive-a { animation: la-monitor-pc-read-a 1.25s both; }
.la-monitor-pc:hover .la-monitor-pc__drive-b, .la-monitor-pc.la-on .la-monitor-pc__drive-b { animation: la-monitor-pc-read-b 1.25s both; }
.la-monitor-pc:hover .la-monitor-pc__fx-on, .la-monitor-pc.la-on .la-monitor-pc__fx-on { animation: la-monitor-pc-screen 1.25s both; }
.la-monitor-pc:hover .la-monitor-pc__fx-h, .la-monitor-pc.la-on .la-monitor-pc__fx-h { animation: la-monitor-pc-h-show 1.25s both; }
.la-monitor-pc:hover .la-monitor-pc__fx-i, .la-monitor-pc.la-on .la-monitor-pc__fx-i { animation: la-monitor-pc-i-show 1.25s both; }
@keyframes la-monitor-pc-press {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8.8% { transform: scale(1.7); animation-timing-function: linear; }
  15.2% { transform: scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.4%, 100% { transform: none; }
}
@keyframes la-monitor-pc-read-a {
  0% { stroke-dasharray: 8.2 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12% { stroke-dasharray: 8.2 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.2% { stroke-dasharray: 3 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.4% { stroke-dasharray: 8.2 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.6% { stroke-dasharray: 3 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.8%, 100% { stroke-dasharray: 8.2 9; stroke-dashoffset: 0; }
}
@keyframes la-monitor-pc-read-b {
  0% { stroke-dasharray: 8.2 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16% { stroke-dasharray: 8.2 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.2% { stroke-dasharray: 3 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.4% { stroke-dasharray: 8.2 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.6% { stroke-dasharray: 3 9; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.8%, 100% { stroke-dasharray: 8.2 9; stroke-dashoffset: 0; }
}
@keyframes la-monitor-pc-screen {
  0% { opacity: 0; transform: scaleY(.12); animation-timing-function: steps(1, end); }
  32% { opacity: 1; transform: scaleY(.12); animation-timing-function: cubic-bezier(.3, .2, .2, 1); }
  40% { opacity: 1; transform: none; animation-timing-function: linear; }
  86.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  93.6% { opacity: 1; transform: scaleY(.12); animation-timing-function: steps(1, end); }
  95.2%, 100% { opacity: 0; transform: scaleY(.12); }
}
@keyframes la-monitor-pc-h-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  43.2% { opacity: 1; animation-timing-function: steps(1, end); }
  86.4%, 100% { opacity: 0; }
}
@keyframes la-monitor-pc-i-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  54.4% { opacity: 1; animation-timing-function: steps(1, end); }
  86.4%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-pc .la-monitor-pc__power, .la-monitor-pc .la-monitor-pc__drive-a, .la-monitor-pc .la-monitor-pc__drive-b, .la-monitor-pc .la-monitor-pc__fx-on, .la-monitor-pc .la-monitor-pc__fx-h, .la-monitor-pc .la-monitor-pc__fx-i { animation: none !important; } }
`

export function MonitorPcIcon({ size = 24, animate, className, ...props }: MonitorPcIconProps) {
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
      className={`la-monitor-pc${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-monitor-pc-hi-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path className="la-monitor-pc__fx-h" stroke="#000" strokeWidth="1.7" d="M4.5 7.6v4.8M7.5 7.6v4.8M4.5 10h3" />
          <path className="la-monitor-pc__fx-i" stroke="#000" strokeWidth="1.7" d="M10.2 10v2.4M10.2 7.6v.01" />
        </mask>
      </defs>
      <g mask={`url(#la-monitor-pc-hi-${uid})`}>
        <path className="la-monitor-pc__fx-on" fill="currentColor" stroke="none" d="M4 5h7.4a.6.6 0 0 1 .6.6v8.8a.6.6 0 0 1-.6.6H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
      </g>
      <path d="M10 15H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6" />
      <path d="M10 19H5" />
      <path className="la-monitor-pc__drive-a" d="M14 11h8" />
      <path className="la-monitor-pc__drive-b" d="M14 7h8" />
      <path className="la-monitor-pc__power" d="M18 17h.01" />
      <path d="M9 19v-4" />
      <rect x="14" y="3" width="8" height="18" rx="1" />
    </svg>
  )
}

export default MonitorPcIcon
