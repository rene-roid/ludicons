import type { SVGProps } from 'react'

export interface ShoppingCartMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taken out again: the minus dips into the basket and is yanked out so hard that the cart rears up in a
// wheelie on its back wheel and slams down.
const css = `
.la-shopping-cart-minus .la-shopping-cart-minus__cart { transform-box: view-box; transform-origin: 8px 20px; }
.la-shopping-cart-minus:hover .la-shopping-cart-minus__cart, .la-shopping-cart-minus.la-on .la-shopping-cart-minus__cart { animation: la-shopping-cart-minus-cart 1.2s both; }
.la-shopping-cart-minus:hover .la-shopping-cart-minus__minus, .la-shopping-cart-minus.la-on .la-shopping-cart-minus__minus { animation: la-shopping-cart-minus-minus 1.2s both; }
@keyframes la-shopping-cart-minus-cart {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 52% { transform: translateX(3px) rotate(-11deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  61%, 66% { transform: translate(1px, 1px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-shopping-cart-minus-minus {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 30% { transform: translate(-5px, 4.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shopping-cart-minus .la-shopping-cart-minus__cart, .la-shopping-cart-minus .la-shopping-cart-minus__minus { animation: none !important; } }
`

export function ShoppingCartMinusIcon({ size = 24, animate, className, ...props }: ShoppingCartMinusIconProps) {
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
      <g className="la-shopping-cart-minus__cart">
        <path className="la-shopping-cart-minus__minus" d="M16 5h6" />
        <path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" />
        <path d="M4.564 5H12" />
        <path d="M6.25 14h12.712a2 2 0 0 0 1.991-1.57l.514-3.113" />
        <circle cx="18" cy="20" r="2" />
        <circle cx="8" cy="20" r="2" />
      </g>
    </svg>
  )
}

export default ShoppingCartMinusIcon
