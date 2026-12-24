import { type SVGProps } from 'react'

export interface BaggageClaimIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded up: the suitcase is heaved high off the trolley and set down hard on it, and the whole trolley gives
// under the weight. The case leaves the frame at the top on purpose.
const css = `
.la-baggage-claim .la-baggage-claim, .la-baggage-claim { overflow: visible; }
.la-baggage-claim:hover .la-baggage-claim__load, .la-baggage-claim.la-on .la-baggage-claim__load { animation: la-baggage-claim-load 0.85s both; }
.la-baggage-claim:hover .la-baggage-claim__case, .la-baggage-claim.la-on .la-baggage-claim__case { animation: la-baggage-claim-case 0.85s both; }
@keyframes la-baggage-claim-load {
  0%, 51.76% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.71%, 100% { transform: none; }
}
@keyframes la-baggage-claim-case {
  0%, 2.35% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.76%, 38.82% { transform: translate(0px, -7.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52.94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-baggage-claim .la-baggage-claim__load, .la-baggage-claim .la-baggage-claim__case { animation: none !important; } }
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
      <g className="la-baggage-claim__load">
        <path d="M22 18H6a2 2 0 0 1-2-2V7a2 2 0 0 0-2-2" />
        <g className="la-baggage-claim__case">
          <path d="M17 14V4a2 2 0 0 0-2-2h-1a2 2 0 0 0-2 2v10" />
          <rect width="13" height="8" x="8" y="6" rx="1" />
        </g>
        <circle cx="18" cy="20" r="2" />
        <circle cx="9" cy="20" r="2" />
      </g>
    </svg>
  )
}

export default BaggageClaimIcon
