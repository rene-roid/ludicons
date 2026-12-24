import { type SVGProps } from 'react'

export interface BaggageClaimIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Claimed: the suitcase is lifted off the trolley, right up to its handle, held there for a moment and set down again.
// The straps are part of the handle's line, so they run out at the same pace as the case comes up.
const css = `
.la-baggage-claim:hover .la-baggage-claim__straps, .la-baggage-claim.la-on .la-baggage-claim__straps { animation: la-baggage-claim-straps .95s both; }
.la-baggage-claim:hover .la-baggage-claim__case, .la-baggage-claim.la-on .la-baggage-claim__case { animation: la-baggage-claim-case .95s both; }
@keyframes la-baggage-claim-straps {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: .025; animation-timing-function: steps(1, end); }
  .1% { stroke-dasharray: 1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 48% { stroke-dasharray: .7 3; stroke-dashoffset: -.15; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  92% { stroke-dasharray: 1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  92.1%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-baggage-claim-case {
  0%, .1% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 48% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-baggage-claim .la-baggage-claim__straps, .la-baggage-claim .la-baggage-claim__case { animation: none !important; } }
`

export function BaggageClaimIcon({ size = 24, animate, className, ...props }: BaggageClaimIconProps) {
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
      className={`la-baggage-claim${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M22 18H6a2 2 0 0 1-2-2V7a2 2 0 0 0-2-2" />
      <path className="la-baggage-claim__straps" pathLength={1} d="M17 14V4a2 2 0 0 0-2-2h-1a2 2 0 0 0-2 2v10" />
      <rect className="la-baggage-claim__case" width="13" height="8" x="8" y="6" rx="1" />
      <circle cx="18" cy="20" r="2" />
      <circle cx="9" cy="20" r="2" />
    </svg>
  )
}

export default BaggageClaimIcon
