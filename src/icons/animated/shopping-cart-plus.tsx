import type { SVGProps } from 'react'

export interface ShoppingCartPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Into the cart: the plus drops into the open basket with a thud, and as the cart rears up in a wheelie and
// slams back down, it is tossed out to its place again.
const css = `
.la-shopping-cart-plus .la-shopping-cart-plus__cart { transform-box: view-box; transform-origin: 8px 20px; }
.la-shopping-cart-plus:hover .la-shopping-cart-plus__cart, .la-shopping-cart-plus.la-on .la-shopping-cart-plus__cart { animation: la-shopping-cart-plus-cart 1.2s both; }
.la-shopping-cart-plus:hover .la-shopping-cart-plus__plus, .la-shopping-cart-plus.la-on .la-shopping-cart-plus__plus { animation: la-shopping-cart-plus-plus 1.2s both; }
@keyframes la-shopping-cart-plus-cart {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22%, 26% { transform: translateY(1px); animation-timing-function: ease-in-out; }
  44%, 52% { transform: translateX(3px) rotate(-11deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61%, 66% { transform: translate(1px, 1px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-shopping-cart-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18%, 61% { transform: translate(-5px, 4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shopping-cart-plus .la-shopping-cart-plus__cart, .la-shopping-cart-plus .la-shopping-cart-plus__plus { animation: none !important; } }
`

export function ShoppingCartPlusIcon({ size = 24, animate, className, ...props }: ShoppingCartPlusIconProps) {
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
      <g className="la-shopping-cart-plus__cart">
        <g className="la-shopping-cart-plus__plus">
          <path d="M16 5h6" />
          <path d="M19 2v6" />
        </g>
        <path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" />
        <path d="M4.564 5H12" />
        <path d="M6.25 14h12.712a2 2 0 0 0 1.991-1.57l.172-1.041" />
        <circle cx="18" cy="20" r="2" />
        <circle cx="8" cy="20" r="2" />
      </g>
    </svg>
  )
}

export default ShoppingCartPlusIcon
