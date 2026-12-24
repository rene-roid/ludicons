import type { SVGProps } from 'react'

export interface ShoppingCartPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Add to cart, and again: the plus is pressed and a parcel drops into the cart, pressed again and there are two,
// each landing with a thump; the cart is shoved off so hard that it rears up on its back wheel, and when it slams
// down, both fly out again.
const css = `
.la-shopping-cart-plus { overflow: visible; }
.la-shopping-cart-plus .la-shopping-cart-plus__cart { transform-box: view-box; transform-origin: 8px 22px; }
.la-shopping-cart-plus .la-shopping-cart-plus__plus { transform-box: view-box; transform-origin: 19px 5px; }
.la-shopping-cart-plus .la-shopping-cart-plus__fx-one, .la-shopping-cart-plus .la-shopping-cart-plus__fx-two { opacity: 0; }
.la-shopping-cart-plus:hover .la-shopping-cart-plus__cart, .la-shopping-cart-plus.la-on .la-shopping-cart-plus__cart { animation: la-shopping-cart-plus-cart 1.32s both; }
.la-shopping-cart-plus:hover .la-shopping-cart-plus__plus, .la-shopping-cart-plus.la-on .la-shopping-cart-plus__plus { animation: la-shopping-cart-plus-plus 1.32s both; }
.la-shopping-cart-plus:hover .la-shopping-cart-plus__fx-one, .la-shopping-cart-plus.la-on .la-shopping-cart-plus__fx-one { animation: la-shopping-cart-plus-show-one 1.32s both; }
.la-shopping-cart-plus:hover .la-shopping-cart-plus__fx-two, .la-shopping-cart-plus.la-on .la-shopping-cart-plus__fx-two { animation: la-shopping-cart-plus-show-two 1.32s both; }
@keyframes la-shopping-cart-plus-cart {
  0% { transform: none; animation-timing-function: linear; }
  20.455% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.727% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.545% { transform: none; animation-timing-function: linear; }
  39.394% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.667% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.485% { transform: none; animation-timing-function: linear; }
  50% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.879% { transform: translate(2.6px, .2px) rotate(-12deg); animation-timing-function: ease-in-out; }
  68.182% { transform: translate(2.6px, .2px) rotate(-13deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.242% { transform: translate(1px, 0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76.515% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.879%, 100% { transform: none; }
}
@keyframes la-shopping-cart-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  3.788% { transform: scale(1.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.333% { transform: scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.182% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.727% { transform: scale(1.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27.273% { transform: scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.121%, 100% { transform: none; }
}
@keyframes la-shopping-cart-plus-show-one {
  0% { opacity: 0; transform: translateY(-16px); animation-timing-function: steps(1, end); }
  8.333% { opacity: 1; transform: translateY(-16px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20.455% { opacity: 1; transform: none; animation-timing-function: linear; }
  74.621% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .5, 1); }
  83.485% { opacity: 1; transform: translateY(-14.4px); animation-timing-function: linear; }
  89.394% { opacity: 0; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  89.47%, 100% { opacity: 0; transform: none; }
}
@keyframes la-shopping-cart-plus-show-two {
  0% { opacity: 0; transform: translateY(-16px); animation-timing-function: steps(1, end); }
  27.273% { opacity: 1; transform: translateY(-16px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39.394% { opacity: 1; transform: none; animation-timing-function: linear; }
  74.621% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .5, 1); }
  84.848% { opacity: 1; transform: translateY(-14.4px); animation-timing-function: linear; }
  91.667% { opacity: 0; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  91.742%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shopping-cart-plus .la-shopping-cart-plus__cart, .la-shopping-cart-plus .la-shopping-cart-plus__plus, .la-shopping-cart-plus .la-shopping-cart-plus__fx-one, .la-shopping-cart-plus .la-shopping-cart-plus__fx-two { animation: none !important; } }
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
        <rect className="la-shopping-cart-plus__fx-one" x="7.9" y="7.9" width="3.7" height="4.6" rx=".5" fill="currentColor" stroke="none" />
        <rect className="la-shopping-cart-plus__fx-two" x="12.7" y="7.9" width="3.7" height="4.6" rx=".5" fill="currentColor" stroke="none" />
        <path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" />
        <path d="M4.564 5H12" />
        <path d="M6.25 14h12.712a2 2 0 0 0 1.991-1.57l.172-1.041" />
        <circle cx="18" cy="20" r="2" />
        <circle cx="8" cy="20" r="2" />
        <g className="la-shopping-cart-plus__plus">
          <path d="M16 5h6" />
          <path d="M19 2v6" />
        </g>
      </g>
    </svg>
  )
}

export default ShoppingCartPlusIcon
