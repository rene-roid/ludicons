import { type SVGProps } from 'react'

export interface TicketSlashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cancelled: the slash runs out both ways into a cut from edge to edge, the ticket comes apart in two halves, and
// they are fitted back together.
const css = `
.la-ticket-slash .la-ticket-slash__fx-cut { opacity: 0; }
.la-ticket-slash .la-ticket-slash__fx-a { opacity: 0; transform-box: view-box; transform-origin: 6px 8px; }
.la-ticket-slash .la-ticket-slash__fx-b { opacity: 0; transform-box: view-box; transform-origin: 18px 16px; }
.la-ticket-slash:hover .la-ticket-slash__whole, .la-ticket-slash.la-on .la-ticket-slash__whole { animation: la-ticket-slash-hide-whole 1.1s steps(1, end) both; }
.la-ticket-slash:hover .la-ticket-slash__mark, .la-ticket-slash.la-on .la-ticket-slash__mark { animation: la-ticket-slash-hide-mark 1.1s steps(1, end) both; }
.la-ticket-slash:hover .la-ticket-slash__fx-cut, .la-ticket-slash.la-on .la-ticket-slash__fx-cut { animation: la-ticket-slash-cut 1.1s both, la-ticket-slash-show-cut 1.1s steps(1, end) both; }
.la-ticket-slash:hover .la-ticket-slash__fx-a, .la-ticket-slash.la-on .la-ticket-slash__fx-a { animation: la-ticket-slash-a 1.1s both, la-ticket-slash-show-a 1.1s steps(1, end) both; }
.la-ticket-slash:hover .la-ticket-slash__fx-b, .la-ticket-slash.la-on .la-ticket-slash__fx-b { animation: la-ticket-slash-b 1.1s both, la-ticket-slash-show-b 1.1s steps(1, end) both; }
.la-ticket-slash:hover .la-ticket-slash__line, .la-ticket-slash.la-on .la-ticket-slash__line { animation: la-ticket-slash-hide-line 1.1s steps(1, end) both; }
@keyframes la-ticket-slash-hide-whole {
  0% { opacity: 1; }
  29.09% { opacity: 0; }
  89.09% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-ticket-slash-hide-mark {
  0% { opacity: 1; }
  5.45% { opacity: 0; }
  92.73% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-ticket-slash-cut {
  0%, 5.45% { stroke-dasharray: .357 2; stroke-dashoffset: -.3215; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.73%, 81.82% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.73%, 100% { stroke-dasharray: .357 2; stroke-dashoffset: -.3215; }
}
@keyframes la-ticket-slash-show-cut {
  0% { opacity: 0; }
  5.45% { opacity: 1; }
  92.73% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-ticket-slash-a {
  0%, 29.09% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.73%, 61.82% { transform: translateY(-2.4px) rotate(-4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.64%, 100% { transform: none; }
}
@keyframes la-ticket-slash-show-a {
  0% { opacity: 0; }
  29.09% { opacity: 1; }
  89.09% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-ticket-slash-b {
  0%, 29.09% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.73%, 61.82% { transform: translateY(2.4px) rotate(-4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.64%, 100% { transform: none; }
}
@keyframes la-ticket-slash-show-b {
  0% { opacity: 0; }
  29.09% { opacity: 1; }
  89.09% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-ticket-slash-hide-line {
  0% { opacity: 1; }
  29.09% { opacity: 0; }
  83.64% { opacity: 1; }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-ticket-slash .la-ticket-slash__whole, .la-ticket-slash .la-ticket-slash__mark, .la-ticket-slash .la-ticket-slash__fx-cut, .la-ticket-slash .la-ticket-slash__fx-a, .la-ticket-slash .la-ticket-slash__fx-b, .la-ticket-slash .la-ticket-slash__line { animation: none !important; } }
`

export function TicketSlashIcon({ size = 24, animate, className, ...props }: TicketSlashIconProps) {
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
      className={`la-ticket-slash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-ticket-slash__whole" d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <path className="la-ticket-slash__mark" d="m9.5 14.5 5-5" />
      <g className="la-ticket-slash__line">
        <path className="la-ticket-slash__fx-cut" pathLength={1} d="m5 19 14-14" />
      </g>
      <path className="la-ticket-slash__fx-a" d="M5 19H4a2 2 0 0 1-2-2v-2a3 3 0 0 0 0-6V7a2 2 0 0 1 2-2h15z" />
      <path className="la-ticket-slash__fx-b" d="M19 5h1a2 2 0 0 1 2 2v2a3 3 0 0 0 0 6v2a2 2 0 0 1-2 2H5z" />
    </svg>
  )
}

export default TicketSlashIcon
