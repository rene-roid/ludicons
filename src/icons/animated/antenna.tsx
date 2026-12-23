import type { SVGProps } from 'react'

export interface AntennaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Getting a signal: a wave sweeps through the elements one after the other, and as each one catches it the signal
// bars climb beside the mast, one, two, three, full reception.
const css = `
.la-antenna .la-antenna__r1 { transform-box: view-box; transform-origin: 4.5px 7px; }
.la-antenna .la-antenna__r2 { transform-box: view-box; transform-origin: 9.5px 7px; }
.la-antenna .la-antenna__r3 { transform-box: view-box; transform-origin: 14.5px 7px; }
.la-antenna .la-antenna__r4 { transform-box: view-box; transform-origin: 19.5px 7px; }
.la-antenna .la-antenna__fx-bar-1 { opacity: 0; }
.la-antenna .la-antenna__fx-bar-2 { opacity: 0; }
.la-antenna .la-antenna__fx-bar-3 { opacity: 0; }
.la-antenna:hover .la-antenna__r1, .la-antenna.la-on .la-antenna__r1 { animation: la-antenna-r1 1.2s both; }
.la-antenna:hover .la-antenna__r2, .la-antenna.la-on .la-antenna__r2 { animation: la-antenna-r2 1.2s both; }
.la-antenna:hover .la-antenna__r3, .la-antenna.la-on .la-antenna__r3 { animation: la-antenna-r3 1.2s both; }
.la-antenna:hover .la-antenna__r4, .la-antenna.la-on .la-antenna__r4 { animation: la-antenna-r4 1.2s both; }
.la-antenna:hover .la-antenna__fx-bar-1, .la-antenna.la-on .la-antenna__fx-bar-1 { animation: la-antenna-bar-1 1.2s both; }
.la-antenna:hover .la-antenna__fx-bar-2, .la-antenna.la-on .la-antenna__fx-bar-2 { animation: la-antenna-bar-2 1.2s both; }
.la-antenna:hover .la-antenna__fx-bar-3, .la-antenna.la-on .la-antenna__fx-bar-3 { animation: la-antenna-bar-3 1.2s both; }
@keyframes la-antenna-r1 {
  0%, 30% { transform: none; animation-timing-function: ease-in-out; }
  45% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-antenna-r2 {
  0%, 20% { transform: none; animation-timing-function: ease-in-out; }
  35% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  56%, 100% { transform: none; }
}
@keyframes la-antenna-r3 {
  0%, 10% { transform: none; animation-timing-function: ease-in-out; }
  25% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  46%, 100% { transform: none; }
}
@keyframes la-antenna-r4 {
  0%, 0.01% { transform: none; animation-timing-function: ease-in-out; }
  15% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  36%, 100% { transform: none; }
}
@keyframes la-antenna-bar-1 {
  0% { opacity: 0; stroke-dasharray: .02 2; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: .02 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  80% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  90% { opacity: 1; stroke-dasharray: .02 2; animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; stroke-dasharray: .02 2; }
}
@keyframes la-antenna-bar-2 {
  0% { opacity: 0; stroke-dasharray: .02 2; animation-timing-function: steps(1, end); }
  32% { opacity: 1; stroke-dasharray: .02 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  80% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  90% { opacity: 1; stroke-dasharray: .02 2; animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; stroke-dasharray: .02 2; }
}
@keyframes la-antenna-bar-3 {
  0% { opacity: 0; stroke-dasharray: .02 2; animation-timing-function: steps(1, end); }
  44% { opacity: 1; stroke-dasharray: .02 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  80% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  90% { opacity: 1; stroke-dasharray: .02 2; animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; stroke-dasharray: .02 2; }
}
@media (prefers-reduced-motion: reduce) { .la-antenna .la-antenna__r1, .la-antenna .la-antenna__r2, .la-antenna .la-antenna__r3, .la-antenna .la-antenna__r4, .la-antenna .la-antenna__fx-bar-1, .la-antenna .la-antenna__fx-bar-2, .la-antenna .la-antenna__fx-bar-3 { animation: none !important; } }
`

export function AntennaIcon({ size = 24, animate, className, ...props }: AntennaIconProps) {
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
      className={`la-antenna${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-antenna__r1" d="M2 12 7 2" />
      <path className="la-antenna__r2" d="m7 12 5-10" />
      <path className="la-antenna__r3" d="m12 12 5-10" />
      <path className="la-antenna__r4" d="m17 12 5-10" />
      <path d="M4.5 7h15" />
      <path d="M12 16v6" />
      <path className="la-antenna__fx-bar-1" pathLength={1} d="M15.6 22v-1.5" />
      <path className="la-antenna__fx-bar-2" pathLength={1} d="M18.8 22v-3.5" />
      <path className="la-antenna__fx-bar-3" pathLength={1} d="M22 22v-5.5" />
    </svg>
  )
}

export default AntennaIcon
