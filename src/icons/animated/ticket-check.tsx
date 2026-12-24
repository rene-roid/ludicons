import { type SVGProps, useId } from 'react'

export interface TicketCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scanned at the door: the tick makes way for a barcode, a scan line passes down over it, and the ticket lights up
// solid with its tick: valid, come in.
const css = `
.la-ticket-check .la-ticket-check__fx-bars { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-ticket-check .la-ticket-check__fx-beam { opacity: 0; }
.la-ticket-check .la-ticket-check__gap { transform: scale(0); transform-box: view-box; transform-origin: 12px 0; }
.la-ticket-check .la-ticket-check__fx-valid { opacity: 0; }
.la-ticket-check:hover .la-ticket-check__mark, .la-ticket-check.la-on .la-ticket-check__mark { animation: la-ticket-check-hide-mark 1.15s steps(1, end) both; }
.la-ticket-check:hover .la-ticket-check__outline, .la-ticket-check.la-on .la-ticket-check__outline { animation: la-ticket-check-outline 1.15s both; }
.la-ticket-check:hover .la-ticket-check__fx-bars, .la-ticket-check.la-on .la-ticket-check__fx-bars { animation: la-ticket-check-bars 1.15s both, la-ticket-check-show-bars 1.15s steps(1, end) both; }
.la-ticket-check:hover .la-ticket-check__fx-beam, .la-ticket-check.la-on .la-ticket-check__fx-beam { animation: la-ticket-check-beam 1.15s both, la-ticket-check-show-beam 1.15s steps(1, end) both; }
.la-ticket-check:hover .la-ticket-check__gap, .la-ticket-check.la-on .la-ticket-check__gap { animation: la-ticket-check-gap 1.15s both; }
.la-ticket-check:hover .la-ticket-check__fx-valid, .la-ticket-check.la-on .la-ticket-check__fx-valid { animation: la-ticket-check-show-valid 1.15s steps(1, end) both; }
.la-ticket-check:hover .la-ticket-check__tick, .la-ticket-check.la-on .la-ticket-check__tick { animation: la-ticket-check-tick 1.15s both; }
@keyframes la-ticket-check-hide-mark {
  0% { opacity: 1; }
  8.7% { opacity: 0; }
  78.26% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-ticket-check-outline {
  0%, 45.22% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.43%, 56.52% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.3%, 100% { transform: none; }
}
@keyframes la-ticket-check-bars {
  0%, 8.7% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.39%, 100% { transform: none; }
}
@keyframes la-ticket-check-show-bars {
  0% { opacity: 0; }
  8.7% { opacity: 1; }
  46.96% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-ticket-check-beam {
  0%, 17.39% { transform: translateY(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.96%, 100% { transform: translateY(22px); }
}
@keyframes la-ticket-check-show-beam {
  0% { opacity: 0; }
  17.39% { opacity: 1; }
  46.96% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-ticket-check-gap {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  17.39% { transform: translateY(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.96% { transform: translateY(22px); animation-timing-function: steps(1, end); }
  47.04%, 100% { transform: scale(0); }
}
@keyframes la-ticket-check-show-valid {
  0% { opacity: 0; }
  46.96% { opacity: 1; }
  78.26% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-ticket-check-tick {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: .7; animation-timing-function: steps(1, end); }
  46.96% { stroke-dasharray: 1.05 2; stroke-dashoffset: .7; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.13%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-ticket-check .la-ticket-check__mark, .la-ticket-check .la-ticket-check__outline, .la-ticket-check .la-ticket-check__fx-bars, .la-ticket-check .la-ticket-check__fx-beam, .la-ticket-check .la-ticket-check__gap, .la-ticket-check .la-ticket-check__fx-valid, .la-ticket-check .la-ticket-check__tick { animation: none !important; } }
`

export function TicketCheckIcon({ size = 24, animate, className, ...props }: TicketCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const gapId = `la-ticket-check-gap-${uid}`
  const holeId = `la-ticket-check-hole-${uid}`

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
      className={`la-ticket-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={gapId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="white" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-ticket-check__gap" stroke="black" strokeWidth={4.4} d="M-2 0h28" />
        </mask>
        <mask id={holeId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="white" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-ticket-check__tick" pathLength={1} stroke="black" strokeWidth={2.4} d="m8.4 12.2 2.4 2.4 5-5" />
        </mask>
      </defs>
      <g mask={`url(#${gapId})`}>
        <g className="la-ticket-check__outline">
          <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
          <path className="la-ticket-check__mark" d="m9 12 2 2 4-4" />
          <path className="la-ticket-check__fx-bars" fill="currentColor" stroke="none" d="M7.2 8.5h1.8v7H7.2zM10.2 8.5h1v7h-1zM12.4 8.5h2v7h-2zM15.6 8.5h1.2v7h-1.2z" />
          <g mask={`url(#${holeId})`}>
            <path className="la-ticket-check__fx-valid" fill="currentColor" d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
          </g>
        </g>
      </g>
      <path className="la-ticket-check__fx-beam" d="M1 0h22" />
    </svg>
  )
}

export default TicketCheckIcon
