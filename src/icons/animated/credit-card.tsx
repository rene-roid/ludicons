import { useId } from 'react'
import type { SVGProps } from 'react'

export interface CreditCardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tap to pay: a terminal slides in under the card, the card is lifted and tapped on it, and at the touch ink rises
// through the card, leaving its stripe and number bare; then it drains and the terminal goes.
const css = `
.la-credit-card .la-credit-card__fx-terminal { opacity: 0; }
.la-credit-card .la-credit-card__fx-ink { opacity: 0; }
.la-credit-card:hover .la-credit-card__card, .la-credit-card.la-on .la-credit-card__card { animation: la-credit-card-card 1s both; }
.la-credit-card:hover .la-credit-card__fx-terminal, .la-credit-card.la-on .la-credit-card__fx-terminal { animation: la-credit-card-fx-terminal 1s both; }
.la-credit-card:hover .la-credit-card__fx-ink, .la-credit-card.la-on .la-credit-card__fx-ink { animation: la-credit-card-fx-ink 1s both; }
@keyframes la-credit-card-card {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19%, 22% { transform: translate(0px, -3px); animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  34%, 58% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-credit-card-fx-terminal {
  0% { opacity: 0; stroke-dasharray: .01 3; stroke-dashoffset: -.495; animation-timing-function: steps(1, end); }
  6% { opacity: 1; stroke-dasharray: .01 3; stroke-dashoffset: -.495; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22%, 60% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .025; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84% { opacity: 1; stroke-dasharray: .01 3; stroke-dashoffset: -.495; animation-timing-function: steps(1, end); }
  84.1% { opacity: 0; stroke-dasharray: .01 3; stroke-dashoffset: -.495; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: .01 3; stroke-dashoffset: -.495; }
}
@keyframes la-credit-card-fx-ink {
  0%, 33.5% { opacity: 1; transform: translate(0px, 16px); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  52%, 66% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { opacity: 1; transform: translate(0px, 16px); }
}
@media (prefers-reduced-motion: reduce) { .la-credit-card .la-credit-card__card, .la-credit-card .la-credit-card__fx-terminal, .la-credit-card .la-credit-card__fx-ink { animation: none !important; } }
`

export function CreditCardIcon({ size = 24, animate, className, ...props }: CreditCardIconProps) {
  const id = `la-credit-card-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-credit-card${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="2" y="5" width="20" height="14" rx="2" fill="#fff" stroke="none" />
          <path d="M2 10h20M6 14h2" stroke="#000" />
        </mask>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-credit-card__fx-ink" fill="#000" stroke="none" d="M3 4h18v16H3z" />
        </mask>
      </defs>
      <path className="la-credit-card__fx-terminal" pathLength={1} d="M4 22h16" />
      <g className="la-credit-card__card">
        <rect width="20" height="14" x="2" y="5" rx="2" />
        <g mask={`url(#${id}-dry)`}>
          <line x1="2" x2="22" y1="10" y2="10" />
          <path d="M6 14h2" />
        </g>
        <g mask={`url(#${id}-bare)`}>
          <path className="la-credit-card__fx-ink" fill="currentColor" stroke="none" d="M2 4h20v16H2z" />
        </g>
      </g>
    </svg>
  )
}

export default CreditCardIcon
