import { type SVGProps, useId } from 'react'

export interface CreditCardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Paid: the card hops up and dives into the slot of a card machine, the receipt is printed out of it in three jerks
// and torn off, and the card comes back.
const css = `
.la-credit-card { overflow: visible; }
.la-credit-card__fx-slot { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-credit-card__fx-receipt { opacity: 0; }
.la-credit-card:hover .la-credit-card__card, .la-credit-card.la-on .la-credit-card__card { animation: la-credit-card-card 1.3s both; }
.la-credit-card:hover .la-credit-card__fx-slot, .la-credit-card.la-on .la-credit-card__fx-slot { animation: la-credit-card-slot 1.3s both; }
.la-credit-card:hover .la-credit-card__fx-receipt, .la-credit-card.la-on .la-credit-card__fx-receipt { animation: la-credit-card-receipt 1.3s both; }
@keyframes la-credit-card-card {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22% { transform: translateY(17px); }
  74% { transform: translateY(17px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  93% { transform: none; }
  100% { transform: none; }
}
@keyframes la-credit-card-slot {
  0% { opacity: 0; transform: scaleX(.3); animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: scaleX(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { opacity: 1; transform: none; }
  90% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  97% { opacity: 1; transform: scaleX(.3); animation-timing-function: steps(1, end); }
  97.1% { opacity: 0; transform: scaleX(.3); }
  100% { opacity: 0; transform: scaleX(.3); }
}
@keyframes la-credit-card-receipt {
  0% { opacity: 0; transform: translateY(19px); animation-timing-function: steps(1, end); }
  26% { opacity: 1; transform: translateY(19px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32% { opacity: 1; transform: translateY(13.5px); }
  35% { opacity: 1; transform: translateY(13.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41% { opacity: 1; transform: translateY(7px); }
  44% { opacity: 1; transform: translateY(7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { opacity: 1; transform: translateY(0px); }
  62% { opacity: 1; transform: translateY(0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  69% { opacity: 1; transform: translateY(-7px); }
  74% { opacity: 0; transform: translateY(-14px); }
  100% { opacity: 0; transform: translateY(-14px); }
}
@media (prefers-reduced-motion: reduce) { .la-credit-card .la-credit-card__card, .la-credit-card .la-credit-card__fx-slot, .la-credit-card .la-credit-card__fx-receipt { animation: none !important; } }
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
        <clipPath id={`${id}-above`}><rect x="-12" y="-24" width="48" height="45" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-above)`}>
        <g className="la-credit-card__card">
          <rect width="20" height="14" x="2" y="5" rx="2" />
          <line x1="2" x2="22" y1="10" y2="10" />
          <path d="M6 14h2" />
        </g>
        <path className="la-credit-card__fx-receipt" d="M7 3l1.7 1.6L10.3 3 12 4.6 13.7 3l1.6 1.6L17 3V22l-1.7-1.6L13.7 22 12 20.4 10.3 22l-1.6-1.6L7 22zM10.5 9h3M10.5 13h3" />
      </g>
      <path className="la-credit-card__fx-slot" d="M2 22h20" />
    </svg>
  )
}

export default CreditCardIcon
