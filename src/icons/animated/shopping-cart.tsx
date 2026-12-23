import type { SVGProps } from 'react'

export interface ShoppingCartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shoved off down the aisle: the cart rears up in a wheelie on its back wheel, hangs there, slams its front
// wheel down and rolls back.
const css = `
.la-shopping-cart .la-shopping-cart__cart { transform-box: view-box; transform-origin: 8px 20px; }
.la-shopping-cart:hover .la-shopping-cart__cart, .la-shopping-cart.la-on .la-shopping-cart__cart { animation: la-shopping-cart-cart 1.1s both; }
@keyframes la-shopping-cart-cart {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28%, 41% { transform: translateX(3px) rotate(-11deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52%, 58% { transform: translate(1px, 1px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shopping-cart .la-shopping-cart__cart { animation: none !important; } }
`

export function ShoppingCartIcon({ size = 24, animate, className, ...props }: ShoppingCartIconProps) {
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
      <g className="la-shopping-cart__cart">
        <path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" />
        <path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25" />
        <circle cx="18" cy="20" r="2" />
        <circle cx="8" cy="20" r="2" />
      </g>
    </svg>
  )
}

export default ShoppingCartIcon
