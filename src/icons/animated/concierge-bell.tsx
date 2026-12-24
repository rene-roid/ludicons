import { type SVGProps, useId } from 'react'

export interface ConciergeBellIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ding: the plunger is pressed down into the dome and springs back up, and the sound rings out from both shoulders of
// the bell, a near wave and then a wider one, and dies away in the same order.
const css = `
.la-concierge-bell .la-concierge-bell__fx-near, .la-concierge-bell .la-concierge-bell__fx-far { opacity: 0; }
.la-concierge-bell:hover .la-concierge-bell__plunger, .la-concierge-bell.la-on .la-concierge-bell__plunger { animation: la-concierge-bell-plunger 0.9s both; }
.la-concierge-bell:hover .la-concierge-bell__fx-near, .la-concierge-bell.la-on .la-concierge-bell__fx-near { animation: la-concierge-bell-near 0.9s both; }
.la-concierge-bell:hover .la-concierge-bell__fx-far, .la-concierge-bell.la-on .la-concierge-bell__fx-far { animation: la-concierge-bell-far 0.9s both; }
@keyframes la-concierge-bell-plunger {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  16.67%, 21.11% { transform: translateY(2.6px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  53.33%, 100% { transform: none; }
}
@keyframes la-concierge-bell-near {
  0% { opacity: 0; stroke-dasharray: .02 2; stroke-dashoffset: -.49; animation-timing-function: steps(1, end); }
  18.89% { opacity: 1; stroke-dasharray: .02 2; stroke-dashoffset: -.49; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  35.56%, 46.67% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .025; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  67.78% { opacity: 1; stroke-dasharray: .02 2; stroke-dashoffset: -.49; animation-timing-function: steps(1, end); }
  68%, 100% { opacity: 0; stroke-dasharray: .02 2; stroke-dashoffset: -.49; }
}
@keyframes la-concierge-bell-far {
  0% { opacity: 0; stroke-dasharray: .02 2; stroke-dashoffset: -.49; animation-timing-function: steps(1, end); }
  30% { opacity: 1; stroke-dasharray: .02 2; stroke-dashoffset: -.49; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  46.67%, 57.78% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .025; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  78.89% { opacity: 1; stroke-dasharray: .02 2; stroke-dashoffset: -.49; animation-timing-function: steps(1, end); }
  79.11%, 100% { opacity: 0; stroke-dasharray: .02 2; stroke-dashoffset: -.49; }
}
@media (prefers-reduced-motion: reduce) { .la-concierge-bell .la-concierge-bell__plunger, .la-concierge-bell .la-concierge-bell__fx-near, .la-concierge-bell .la-concierge-bell__fx-far { animation: none !important; } }
`

export function ConciergeBellIcon({ size = 24, animate, className, ...props }: ConciergeBellIconProps) {
  const id = `la-concierge-bell-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-concierge-bell${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-dome`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="12" cy="16" r="7" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-dome)`}>
        <g className="la-concierge-bell__plunger">
          <path d="M12 4v4" />
          <path d="M10 4h4" />
        </g>
      </g>
      <path d="M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z" />
      <path d="M20 16a8 8 0 1 0-16 0" />
      <path className="la-concierge-bell__fx-near" pathLength={1} d="M2.38 9.51A11.6 11.6 0 0 1 5.68 6.27" />
      <path className="la-concierge-bell__fx-near" pathLength={1} d="M21.62 9.51A11.6 11.6 0 0 0 18.32 6.27" />
      <path className="la-concierge-bell__fx-far" pathLength={1} d="M1.53 5.53A14.8 14.8 0 0 1 4.6 3.18" />
      <path className="la-concierge-bell__fx-far" pathLength={1} d="M22.47 5.53A14.8 14.8 0 0 0 19.4 3.18" />
    </svg>
  )
}

export default ConciergeBellIcon
