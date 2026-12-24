import { type SVGProps, useId } from 'react'

export interface ShoppingCartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Added to the cart: two parcels drop in one after the other, the cart giving under each of them, the basket
// fills up solid from the bottom, stands there full for a beat, and the ink sinks out of it.
const css = `
.la-shopping-cart .la-shopping-cart__fx-one, .la-shopping-cart .la-shopping-cart__fx-two, .la-shopping-cart .la-shopping-cart__fx-full { opacity: 0; }
.la-shopping-cart { overflow: visible; }
.la-shopping-cart:hover .la-shopping-cart__load, .la-shopping-cart.la-on .la-shopping-cart__load { animation: la-shopping-cart-dip 1s both; }
.la-shopping-cart:hover .la-shopping-cart__fx-one, .la-shopping-cart.la-on .la-shopping-cart__fx-one { animation: la-shopping-cart-one 1s both; }
.la-shopping-cart:hover .la-shopping-cart__fx-two, .la-shopping-cart.la-on .la-shopping-cart__fx-two { animation: la-shopping-cart-two 1s both; }
.la-shopping-cart:hover .la-shopping-cart__fx-full, .la-shopping-cart.la-on .la-shopping-cart__fx-full { animation: la-shopping-cart-full 1s both; }
.la-shopping-cart:hover .la-shopping-cart__fx-full-up, .la-shopping-cart.la-on .la-shopping-cart__fx-full-up { animation: la-shopping-cart-up 1s both; }
@keyframes la-shopping-cart-dip {
  0%, 25% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.5% { transform: translate(0px, 0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.5% { transform: translate(0px, 0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62%, 100% { transform: none; }
}
@keyframes la-shopping-cart-one {
  0% { transform: translateY(-12px); opacity: 0; animation-timing-function: steps(1, end); }
  3% { transform: translateY(-12px); opacity: 1; animation-timing-function: cubic-bezier(.45, .1, .9, .7); }
  25% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  72%, 100% { transform: none; opacity: 0; }
}
@keyframes la-shopping-cart-two {
  0% { transform: translateY(-11px); opacity: 0; animation-timing-function: steps(1, end); }
  23% { transform: translateY(-11px); opacity: 1; animation-timing-function: cubic-bezier(.45, .1, .9, .7); }
  45% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  72%, 100% { transform: none; opacity: 0; }
}
@keyframes la-shopping-cart-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  46% { opacity: 1; animation-timing-function: steps(1, end); }
  96.5%, 100% { opacity: 0; }
}
@keyframes la-shopping-cart-up {
  0%, 47% { transform: translate(0px, 10px); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  63%, 78% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  96%, 100% { transform: translate(0px, 10px); }
}
@media (prefers-reduced-motion: reduce) { .la-shopping-cart .la-shopping-cart__load, .la-shopping-cart .la-shopping-cart__fx-one, .la-shopping-cart .la-shopping-cart__fx-two, .la-shopping-cart .la-shopping-cart__fx-full, .la-shopping-cart .la-shopping-cart__fx-full-up { animation: none !important; } }
`

export function ShoppingCartIcon({ size = 24, animate, className, ...props }: ShoppingCartIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const levelId = `la-shopping-cart-level-${uid}`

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
      className={`la-shopping-cart${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={levelId}>
          <path className="la-shopping-cart__fx-full-up" d="M0 3.9h24v11.2H0z" />
        </clipPath>
      </defs>
      <g className="la-shopping-cart__load">
        <path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" />
        <path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25" />
        <rect className="la-shopping-cart__fx-one" x="8.4" y="8.8" width="4.6" height="4.4" rx=".7" fill="currentColor" stroke="none" />
        <rect className="la-shopping-cart__fx-two" x="14.2" y="7.4" width="4.4" height="5.8" rx=".7" fill="currentColor" stroke="none" />
        <g className="la-shopping-cart__fx-full" clipPath={`url(#${levelId})`}>
          <path className="la-shopping-cart__fx-full-in" fill="currentColor" d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25" />
        </g>
        <circle cx="18" cy="20" r="2" />
        <circle cx="8" cy="20" r="2" />
      </g>
    </svg>
  )
}

export default ShoppingCartIcon
