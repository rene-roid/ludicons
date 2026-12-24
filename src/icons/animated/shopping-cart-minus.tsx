import type { SVGProps } from 'react'

export interface ShoppingCartMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Take that out again, and that: two parcels drop into the cart with a thump; the minus draws back and jabs, and
// one is kicked out over the rim, jabs again, and the other one goes too, and the cart, lighter each time, hops
// off the floor.
const css = `
.la-shopping-cart-minus { overflow: visible; }
.la-shopping-cart-minus .la-shopping-cart-minus__cart { transform-box: view-box; transform-origin: 8px 22px; }
.la-shopping-cart-minus .la-shopping-cart-minus__fx-one, .la-shopping-cart-minus .la-shopping-cart-minus__fx-two { opacity: 0; }
.la-shopping-cart-minus:hover .la-shopping-cart-minus__cart, .la-shopping-cart-minus.la-on .la-shopping-cart-minus__cart { animation: la-shopping-cart-minus-cart 1.25s both; }
.la-shopping-cart-minus:hover .la-shopping-cart-minus__minus, .la-shopping-cart-minus.la-on .la-shopping-cart-minus__minus { animation: la-shopping-cart-minus-minus 1.25s both; }
.la-shopping-cart-minus:hover .la-shopping-cart-minus__fx-one, .la-shopping-cart-minus.la-on .la-shopping-cart-minus__fx-one { animation: la-shopping-cart-minus-show-one 1.25s both; }
.la-shopping-cart-minus:hover .la-shopping-cart-minus__fx-two, .la-shopping-cart-minus.la-on .la-shopping-cart-minus__fx-two { animation: la-shopping-cart-minus-show-two 1.25s both; }
@keyframes la-shopping-cart-minus-cart {
  0% { transform: none; animation-timing-function: linear; }
  16% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.4% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.6% { transform: none; animation-timing-function: linear; }
  23.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.6% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.8% { transform: none; animation-timing-function: linear; }
  44.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55.2% { transform: translateY(.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.8% { transform: none; animation-timing-function: linear; }
  66.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.6% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.8% { transform: translateY(.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82.4%, 100% { transform: none; }
}
@keyframes la-shopping-cart-minus-minus {
  0% { transform: none; animation-timing-function: linear; }
  30.4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.6% { transform: translateX(1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.8% { transform: translate(-2.4px, 0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.6% { transform: translate(-2.4px, 0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.2% { transform: translateX(1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66.4% { transform: translate(-2.4px, 0); animation-timing-function: linear; }
  71.2% { transform: translate(-2.4px, 0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-shopping-cart-minus-show-one {
  0% { opacity: 0; transform: translateY(-16px); animation-timing-function: steps(1, end); }
  2.4% { opacity: 1; transform: translateY(-16px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16% { opacity: 1; transform: none; animation-timing-function: linear; }
  66.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .5, 1); }
  75.52% { opacity: 1; transform: translateY(-14.4px); animation-timing-function: linear; }
  81.6% { opacity: 0; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  81.68%, 100% { opacity: 0; transform: none; }
}
@keyframes la-shopping-cart-minus-show-two {
  0% { opacity: 0; transform: translateY(-16px); animation-timing-function: steps(1, end); }
  9.6% { opacity: 1; transform: translateY(-16px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.2% { opacity: 1; transform: none; animation-timing-function: linear; }
  44.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .5, 1); }
  53.92% { opacity: 1; transform: translateY(-14.4px); animation-timing-function: linear; }
  60% { opacity: 0; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  60.08%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shopping-cart-minus .la-shopping-cart-minus__cart, .la-shopping-cart-minus .la-shopping-cart-minus__minus, .la-shopping-cart-minus .la-shopping-cart-minus__fx-one, .la-shopping-cart-minus .la-shopping-cart-minus__fx-two { animation: none !important; } }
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
        <rect className="la-shopping-cart-minus__fx-one" x="7.9" y="7.9" width="4.6" height="4.6" rx=".5" fill="currentColor" stroke="none" />
        <rect className="la-shopping-cart-minus__fx-two" x="13.7" y="7.9" width="4.6" height="4.6" rx=".5" fill="currentColor" stroke="none" />
        <path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" />
        <path d="M4.564 5H12" />
        <path d="M6.25 14h12.712a2 2 0 0 0 1.991-1.57l.514-3.113" />
        <circle cx="18" cy="20" r="2" />
        <circle cx="8" cy="20" r="2" />
        <path className="la-shopping-cart-minus__minus" d="M16 5h6" />
      </g>
    </svg>
  )
}

export default ShoppingCartMinusIcon
