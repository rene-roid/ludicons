import { type SVGProps, useId } from 'react'

export interface LogsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tailing the log: the lines scroll up one by one as new ones are typed in at the bottom, and one of them is an error, a
// solid bar with an x that rides up through the log and out at the top until all is quiet again.
const css = `
.la-logs .la-logs__fx-error { opacity: 0; }
.la-logs .la-logs__fx-t2 { opacity: 0; }
.la-logs .la-logs__fx-l2 { opacity: 0; }
.la-logs .la-logs__fx-t3 { opacity: 0; }
.la-logs .la-logs__fx-l3 { opacity: 0; }
.la-logs .la-logs__fx-t4 { opacity: 0; }
.la-logs .la-logs__fx-l4 { opacity: 0; }
.la-logs:hover .la-logs__scroll, .la-logs.la-on .la-logs__scroll { animation: la-logs-scroll 1.13s both; }
.la-logs:hover .la-logs__r1, .la-logs.la-on .la-logs__r1 { animation: la-logs-r1 1.13s both; }
.la-logs:hover .la-logs__r2, .la-logs.la-on .la-logs__r2 { animation: la-logs-r2 1.13s both; }
.la-logs:hover .la-logs__r3, .la-logs.la-on .la-logs__r3 { animation: la-logs-r3 1.13s both; }
.la-logs:hover .la-logs__fx-error, .la-logs.la-on .la-logs__fx-error { animation: la-logs-error 1.13s both; }
.la-logs:hover .la-logs__fx-t2, .la-logs.la-on .la-logs__fx-t2 { animation: la-logs-t2 1.13s both; }
.la-logs:hover .la-logs__fx-l2, .la-logs.la-on .la-logs__fx-l2 { animation: la-logs-l2 1.13s both; }
.la-logs:hover .la-logs__fx-t3, .la-logs.la-on .la-logs__fx-t3 { animation: la-logs-t3 1.13s both; }
.la-logs:hover .la-logs__fx-l3, .la-logs.la-on .la-logs__fx-l3 { animation: la-logs-l3 1.13s both; }
.la-logs:hover .la-logs__fx-t4, .la-logs.la-on .la-logs__fx-t4 { animation: la-logs-t4 1.13s both; }
.la-logs:hover .la-logs__fx-l4, .la-logs.la-on .la-logs__fx-l4 { animation: la-logs-l4 1.13s both; }
@keyframes la-logs-scroll {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.62% { transform: translateY(-7px); animation-timing-function: linear; }
  23.89% { transform: translateY(-7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.51% { transform: translateY(-14px); animation-timing-function: linear; }
  47.79% { transform: translateY(-14px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.41% { transform: translateY(-21px); animation-timing-function: linear; }
  71.68% { transform: translateY(-21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.3% { transform: translateY(-28px); animation-timing-function: steps(1, end); }
  99.91% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-logs-r1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4.42% { opacity: 0; animation-timing-function: steps(1, end); }
  99.91% { opacity: 1; animation-timing-function: linear; }
  100% { opacity: 1; }
}
@keyframes la-logs-r2 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  28.32% { opacity: 0; animation-timing-function: steps(1, end); }
  99.91% { opacity: 1; animation-timing-function: linear; }
  100% { opacity: 1; }
}
@keyframes la-logs-r3 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  52.21% { opacity: 0; animation-timing-function: steps(1, end); }
  99.91% { opacity: 1; animation-timing-function: linear; }
  100% { opacity: 1; }
}
@keyframes la-logs-error {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  10.62% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.35% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  74.34% { opacity: 0; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2; }
}
@keyframes la-logs-t2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  29.2% { opacity: 1; animation-timing-function: steps(1, end); }
  99.91% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-logs-l2 {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  34.51% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.25% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  99.91% { opacity: 0; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2; }
}
@keyframes la-logs-t3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  53.1% { opacity: 1; animation-timing-function: steps(1, end); }
  99.91% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-logs-l3 {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  58.41% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.14% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  99.91% { opacity: 0; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2; }
}
@keyframes la-logs-t4 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  76.99% { opacity: 1; animation-timing-function: steps(1, end); }
  99.91% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-logs-l4 {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  82.3% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92.04% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  99.91% { opacity: 0; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2; }
}
@media (prefers-reduced-motion: reduce) { .la-logs .la-logs__scroll, .la-logs .la-logs__r1, .la-logs .la-logs__r2, .la-logs .la-logs__r3, .la-logs .la-logs__fx-error, .la-logs .la-logs__fx-t2, .la-logs .la-logs__fx-l2, .la-logs .la-logs__fx-t3, .la-logs .la-logs__fx-l3, .la-logs .la-logs__fx-t4, .la-logs .la-logs__fx-l4 { animation: none !important; } }
`

export function LogsIcon({ size = 24, animate, className, ...props }: LogsIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const textId = `la-logs-text-${uid}`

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
      className={`la-logs${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={textId} maskUnits="userSpaceOnUse" x="0" y="20" width="24" height="12">
          <rect width="24" height="12" y="20" fill="white" stroke="none" />
          <path stroke="black" strokeWidth={1.5} d="m4.3 24.7 2.6 2.6m0-2.6-2.6 2.6M11 26h8" />
        </mask>
      </defs>
      <g className="la-logs__scroll">
      <g className="la-logs__r1">
        <path d="M3 5h1" />
        <path d="M8 5h1" />
        <path d="M13 5h8" />
      </g>
      <g className="la-logs__r2">
        <path d="M3 12h1" />
        <path d="M8 12h1" />
        <path d="M13 12h8" />
      </g>
      <g className="la-logs__r3">
        <path d="M3 19h1" />
        <path d="M8 19h1" />
        <path d="M13 19h8" />
      </g>
      <g mask={`url(#${textId})`}>
        <path className="la-logs__fx-error" pathLength={1} strokeWidth={6} d="M4.5 26h15" />
      </g>
      <path className="la-logs__fx-t2" d="M3 33h1M8 33h1" />
      <path className="la-logs__fx-l2" pathLength={1} d="M13 33h8" />
      <path className="la-logs__fx-t3" d="M3 40h1M8 40h1" />
      <path className="la-logs__fx-l3" pathLength={1} d="M13 40h8" />
      <path className="la-logs__fx-t4" d="M3 47h1M8 47h1" />
      <path className="la-logs__fx-l4" pathLength={1} d="M13 47h8" />
      </g>
    </svg>
  )
}

export default LogsIcon
