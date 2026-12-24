import type { SVGProps } from 'react'

export interface ShoppingCartPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The big shop: a melon, a bottle and a box drop into the cart one after another, each landing with a thump, until
// it is full; it is shoved off so hard that it rears up on its back wheel, and when it slams down, everything
// flies out again.
const css = `
.la-shopping-cart-playful { overflow: visible; }
.la-shopping-cart-playful .la-shopping-cart-playful__cart { transform-box: view-box; transform-origin: 8px 22px; }
.la-shopping-cart-playful .la-shopping-cart-playful__fx-melon, .la-shopping-cart-playful .la-shopping-cart-playful__fx-bottle, .la-shopping-cart-playful .la-shopping-cart-playful__fx-box { opacity: 0; }
.la-shopping-cart-playful:hover .la-shopping-cart-playful__cart, .la-shopping-cart-playful.la-on .la-shopping-cart-playful__cart { animation: la-shopping-cart-playful-cart 1.3s both; }
.la-shopping-cart-playful:hover .la-shopping-cart-playful__fx-melon, .la-shopping-cart-playful.la-on .la-shopping-cart-playful__fx-melon { animation: la-shopping-cart-playful-show-melon 1.3s both; }
.la-shopping-cart-playful:hover .la-shopping-cart-playful__fx-bottle, .la-shopping-cart-playful.la-on .la-shopping-cart-playful__fx-bottle { animation: la-shopping-cart-playful-show-bottle 1.3s both; }
.la-shopping-cart-playful:hover .la-shopping-cart-playful__fx-box, .la-shopping-cart-playful.la-on .la-shopping-cart-playful__fx-box { animation: la-shopping-cart-playful-show-box 1.3s both; }
@keyframes la-shopping-cart-playful-cart {
  0% { transform: none; animation-timing-function: linear; }
  13.077% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.385% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.308% { transform: none; animation-timing-function: linear; }
  25.385% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.692% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.615% { transform: none; animation-timing-function: linear; }
  37.692% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.923% { transform: none; animation-timing-function: linear; }
  49.231% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.308% { transform: translate(2.6px, .2px) rotate(-12deg); animation-timing-function: ease-in-out; }
  67.692% { transform: translate(2.6px, .2px) rotate(-13deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.846% { transform: translate(1px, 0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76.154% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.692%, 100% { transform: none; }
}
@keyframes la-shopping-cart-playful-show-melon {
  0% { opacity: 0; transform: translateY(-16px); animation-timing-function: steps(1, end); }
  1.538% { opacity: 1; transform: translateY(-16px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.077% { opacity: 1; transform: none; animation-timing-function: linear; }
  74.231% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .5, 1); }
  83.231% { opacity: 1; transform: translateY(-14.4px); animation-timing-function: linear; }
  89.231% { opacity: 0; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  89.308%, 100% { opacity: 0; transform: none; }
}
@keyframes la-shopping-cart-playful-show-bottle {
  0% { opacity: 0; transform: translateY(-18px); animation-timing-function: steps(1, end); }
  13.846% { opacity: 1; transform: translateY(-18px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.385% { opacity: 1; transform: none; animation-timing-function: linear; }
  74.231% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .5, 1); }
  82.308% { opacity: 1; transform: translateY(-16.1px); animation-timing-function: linear; }
  87.692% { opacity: 0; transform: translateY(-19px); animation-timing-function: steps(1, end); }
  87.769%, 100% { opacity: 0; transform: none; }
}
@keyframes la-shopping-cart-playful-show-box {
  0% { opacity: 0; transform: translateY(-16px); animation-timing-function: steps(1, end); }
  26.154% { opacity: 1; transform: translateY(-16px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.692% { opacity: 1; transform: none; animation-timing-function: linear; }
  74.231% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .5, 1); }
  84.615% { opacity: 1; transform: translateY(-14.4px); animation-timing-function: linear; }
  91.538% { opacity: 0; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  91.615%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shopping-cart-playful .la-shopping-cart-playful__cart, .la-shopping-cart-playful .la-shopping-cart-playful__fx-melon, .la-shopping-cart-playful .la-shopping-cart-playful__fx-bottle, .la-shopping-cart-playful .la-shopping-cart-playful__fx-box { animation: none !important; } }
`

export function ShoppingCartPlayfulIcon({ size = 24, animate, className, ...props }: ShoppingCartPlayfulIconProps) {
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
      className={`la-shopping-cart-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-shopping-cart-playful__cart">
        <circle className="la-shopping-cart-playful__fx-melon" cx="9.9" cy="10" r="2.5" fill="currentColor" stroke="none" />
        <path className="la-shopping-cart-playful__fx-bottle" fill="currentColor" stroke="none" d="M13.9 1.2h1.5v3.6c0 1 .7 1.2.7 2.4v5.3h-2.9V7.2c0-1.2.7-1.4.7-2.4z" />
        <rect className="la-shopping-cart-playful__fx-box" x="16.9" y="7.9" width="2.9" height="4.6" rx=".5" fill="currentColor" stroke="none" />
        <path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" />
        <path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25" />
        <circle cx="18" cy="20" r="2" />
        <circle cx="8" cy="20" r="2" />
      </g>
    </svg>
  )
}

export default ShoppingCartPlayfulIcon
