import { type SVGProps, useId } from 'react'

export interface ShoppingCartPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more: the plus is lifted and pressed, a parcel drops into the cart, which gives a little under it, and after
// a beat the parcel sinks out of sight into the basket.
const css = `
.la-shopping-cart-plus { overflow: visible; }
.la-shopping-cart-plus .la-shopping-cart-plus__fx-parcel { opacity: 0; }
.la-shopping-cart-plus:hover .la-shopping-cart-plus__plus, .la-shopping-cart-plus.la-on .la-shopping-cart-plus__plus { animation: la-shopping-cart-plus-plus 1s both; }
.la-shopping-cart-plus:hover .la-shopping-cart-plus__cart, .la-shopping-cart-plus.la-on .la-shopping-cart-plus__cart { animation: la-shopping-cart-plus-cart 1s both; }
.la-shopping-cart-plus:hover .la-shopping-cart-plus__fx-parcel, .la-shopping-cart-plus.la-on .la-shopping-cart-plus__fx-parcel { animation: la-shopping-cart-plus-fx-parcel 1s both; }
@keyframes la-shopping-cart-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13% { transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  21% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 100% { transform: none; }
}
@keyframes la-shopping-cart-plus-cart {
  0%, 44% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  50% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-shopping-cart-plus-fx-parcel {
  0% { opacity: 0; transform: translate(0px, -13px); animation-timing-function: steps(1, end); }
  15% { opacity: 1; transform: translate(0px, -13px); animation-timing-function: cubic-bezier(.45, .1, .9, .7); }
  45%, 69% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96% { opacity: 1; transform: translate(0px, 5.8px); animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; transform: translate(0px, 5.8px); }
}
@media (prefers-reduced-motion: reduce) { .la-shopping-cart-plus .la-shopping-cart-plus__plus, .la-shopping-cart-plus .la-shopping-cart-plus__cart, .la-shopping-cart-plus .la-shopping-cart-plus__fx-parcel { animation: none !important; } }
`

export function ShoppingCartPlusIcon({ size = 24, animate, className, ...props }: ShoppingCartPlusIconProps) {
  const id = `la-shopping-cart-plus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-shopping-cart-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-basket`}>
          <rect x="-4" y="-20" width="32" height="33.1" />
        </clipPath>
      </defs>
      <g className="la-shopping-cart-plus__cart">
        <path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" />
        <path d="M4.564 5H12" />
        <path d="M6.25 14h12.712a2 2 0 0 0 1.991-1.57l.172-1.041" />
        <circle cx="18" cy="20" r="2" />
        <circle cx="8" cy="20" r="2" />
        <g clipPath={`url(#${id}-basket)`}>
          <rect className="la-shopping-cart-plus__fx-parcel" x="10" y="7.6" width="5.4" height="5.4" rx=".7" fill="currentColor" stroke="none" />
        </g>
      </g>
      <g className="la-shopping-cart-plus__plus">
        <path d="M16 5h6" />
        <path d="M19 2v6" />
      </g>
    </svg>
  )
}

export default ShoppingCartPlusIcon
