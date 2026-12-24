import { type SVGProps, useId } from 'react'

export interface CreditCardMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Card taken in: a slot opens under the card and the card goes part of the way down into it, its stripe still in
// view, while the minus stands out bold beside it; then the card comes back up.
const css = `
.la-credit-card-minus .la-credit-card-minus__fx-slot { opacity: 0; }
.la-credit-card-minus .la-credit-card-minus__fx-slot { transform-box: fill-box; transform-origin: center; }
.la-credit-card-minus:hover .la-credit-card-minus__fx-slot, .la-credit-card-minus.la-on .la-credit-card-minus__fx-slot { animation: la-credit-card-minus-slot 1s both; }
.la-credit-card-minus:hover .la-credit-card-minus__card, .la-credit-card-minus.la-on .la-credit-card-minus__card { animation: la-credit-card-minus-card 1s both; }
.la-credit-card-minus:hover .la-credit-card-minus__sign, .la-credit-card-minus.la-on .la-credit-card-minus__sign { animation: la-credit-card-minus-sign 1s both; }
@keyframes la-credit-card-minus-slot {
  0% { opacity: 0; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  1.11% { opacity: 1; transform: scaleX(.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.11%, 78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95.56% { opacity: 1; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  95.78%, 100% { opacity: 0; transform: scaleX(.05); }
}
@keyframes la-credit-card-minus-card {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30%, 50% { transform: translateY(5.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88.89%, 100% { transform: none; }
}
@keyframes la-credit-card-minus-sign {
  0%, 27.78% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.67%, 50% { stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-credit-card-minus .la-credit-card-minus__fx-slot, .la-credit-card-minus .la-credit-card-minus__card, .la-credit-card-minus .la-credit-card-minus__sign { animation: none !important; } }
`

export function CreditCardMinusIcon({ size = 24, animate, className, ...props }: CreditCardMinusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const gapId = `la-credit-card-minus-gap-${uid}`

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
      className={`la-credit-card-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={gapId}>
          <path d="M0 0h24v21H0z" fill="#fff" stroke="none" />
          <path d="M16 17h6" stroke="#000" strokeWidth={4.8} />
        </mask>
      </defs>
      <g mask={`url(#${gapId})`}>
        <g className="la-credit-card-minus__card">
          <path d="M22 13V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8.536" />
          <path d="M22 10H2" />
          <path d="M6 14h2" />
        </g>
      </g>
      <path className="la-credit-card-minus__sign" d="M16 17h6" />
      <path className="la-credit-card-minus__fx-slot" d="M2 22h20" />
    </svg>
  )
}

export default CreditCardMinusIcon
