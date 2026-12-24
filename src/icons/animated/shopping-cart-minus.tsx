import { type SVGProps, useId } from 'react'

export interface ShoppingCartMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One less: a parcel comes up in the basket, the minus draws back and jabs, and the parcel is lifted straight out
// of the cart, which rises a little without it.
const css = `
.la-shopping-cart-minus { overflow: visible; }
.la-shopping-cart-minus .la-shopping-cart-minus__fx-parcel { opacity: 0; }
.la-shopping-cart-minus:hover .la-shopping-cart-minus__minus, .la-shopping-cart-minus.la-on .la-shopping-cart-minus__minus { animation: la-shopping-cart-minus-minus 1s both; }
.la-shopping-cart-minus:hover .la-shopping-cart-minus__cart, .la-shopping-cart-minus.la-on .la-shopping-cart-minus__cart { animation: la-shopping-cart-minus-cart 1s both; }
.la-shopping-cart-minus:hover .la-shopping-cart-minus__fx-parcel, .la-shopping-cart-minus.la-on .la-shopping-cart-minus__fx-parcel { animation: la-shopping-cart-minus-fx-parcel 1s both; }
@keyframes la-shopping-cart-minus-minus {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33% { transform: translate(1px, 0px); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  42% { transform: translate(-1.6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68%, 100% { transform: none; }
}
@keyframes la-shopping-cart-minus-cart {
  0%, 41% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  48% { transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76%, 100% { transform: none; }
}
@keyframes la-shopping-cart-minus-fx-parcel {
  0% { opacity: 0; transform: translate(0px, 5.6px); animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: translate(0px, 5.6px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  23%, 41% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  66% { opacity: 1; transform: translate(0px, -11.5px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  80%, 100% { opacity: 0; transform: translate(0px, -13.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-shopping-cart-minus .la-shopping-cart-minus__minus, .la-shopping-cart-minus .la-shopping-cart-minus__cart, .la-shopping-cart-minus .la-shopping-cart-minus__fx-parcel { animation: none !important; } }
`

export function ShoppingCartMinusIcon({ size = 24, animate, className, ...props }: ShoppingCartMinusIconProps) {
  const id = `la-shopping-cart-minus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-shopping-cart-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-basket`}>
          <rect x="-4" y="-20" width="32" height="33.1" />
        </clipPath>
      </defs>
      <g className="la-shopping-cart-minus__cart">
        <path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" />
        <path d="M4.564 5H12" />
        <path d="M6.25 14h12.712a2 2 0 0 0 1.991-1.57l.514-3.113" />
        <circle cx="18" cy="20" r="2" />
        <circle cx="8" cy="20" r="2" />
        <g clipPath={`url(#${id}-basket)`}>
          <rect className="la-shopping-cart-minus__fx-parcel" x="10" y="7.6" width="5.4" height="5.4" rx=".7" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path className="la-shopping-cart-minus__minus" d="M16 5h6" />
    </svg>
  )
}

export default ShoppingCartMinusIcon
