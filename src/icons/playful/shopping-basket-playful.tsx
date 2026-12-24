import { type SVGProps, useId } from 'react'

export interface ShoppingBasketPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Doing the shopping: the two handles fold open, an apple and then a bottle drop in from above, each landing with
// a thump, and stand there looking over the rim; then they slip down inside and the handles close over them.
const css = `
.la-shopping-basket-playful { overflow: visible; }
.la-shopping-basket-playful .la-shopping-basket-playful__left { transform-box: view-box; transform-origin: 5px 11px; }
.la-shopping-basket-playful .la-shopping-basket-playful__right { transform-box: view-box; transform-origin: 19px 11px; }
.la-shopping-basket-playful .la-shopping-basket-playful__fx-apple, .la-shopping-basket-playful .la-shopping-basket-playful__fx-bottle { opacity: 0; }
.la-shopping-basket-playful:hover .la-shopping-basket-playful__basket, .la-shopping-basket-playful.la-on .la-shopping-basket-playful__basket { animation: la-shopping-basket-playful-basket 1.25s both; }
.la-shopping-basket-playful:hover .la-shopping-basket-playful__left, .la-shopping-basket-playful.la-on .la-shopping-basket-playful__left { animation: la-shopping-basket-playful-left 1.25s both; }
.la-shopping-basket-playful:hover .la-shopping-basket-playful__right, .la-shopping-basket-playful.la-on .la-shopping-basket-playful__right { animation: la-shopping-basket-playful-right 1.25s both; }
.la-shopping-basket-playful:hover .la-shopping-basket-playful__fx-apple, .la-shopping-basket-playful.la-on .la-shopping-basket-playful__fx-apple { animation: la-shopping-basket-playful-show-apple 1.25s both; }
.la-shopping-basket-playful:hover .la-shopping-basket-playful__fx-bottle, .la-shopping-basket-playful.la-on .la-shopping-basket-playful__fx-bottle { animation: la-shopping-basket-playful-show-bottle 1.25s both; }
@keyframes la-shopping-basket-playful-basket {
  0% { transform: none; animation-timing-function: linear; }
  25.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36% { transform: none; animation-timing-function: linear; }
  43.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.6% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.2%, 100% { transform: none; }
}
@keyframes la-shopping-basket-playful-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12% { transform: rotate(-34deg); animation-timing-function: linear; }
  71.2% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.4%, 100% { transform: none; }
}
@keyframes la-shopping-basket-playful-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12% { transform: rotate(34deg); animation-timing-function: linear; }
  71.2% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.4%, 100% { transform: none; }
}
@keyframes la-shopping-basket-playful-show-apple {
  0% { opacity: 0; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  10.4% { opacity: 1; transform: translateY(-14px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.6% { opacity: 1; transform: none; animation-timing-function: linear; }
  66.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.8% { opacity: 1; transform: translateY(9px); animation-timing-function: steps(1, end); }
  76.88%, 100% { opacity: 0; transform: none; }
}
@keyframes la-shopping-basket-playful-show-bottle {
  0% { opacity: 0; transform: translateY(-15px); animation-timing-function: steps(1, end); }
  27.2% { opacity: 1; transform: translateY(-15px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.2% { opacity: 1; transform: none; animation-timing-function: linear; }
  68.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: translateY(12px); animation-timing-function: steps(1, end); }
  80.08%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shopping-basket-playful .la-shopping-basket-playful__basket, .la-shopping-basket-playful .la-shopping-basket-playful__left, .la-shopping-basket-playful .la-shopping-basket-playful__right, .la-shopping-basket-playful .la-shopping-basket-playful__fx-apple, .la-shopping-basket-playful .la-shopping-basket-playful__fx-bottle { animation: none !important; } }
`

export function ShoppingBasketPlayfulIcon({ size = 24, animate, className, ...props }: ShoppingBasketPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-shopping-basket-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-shopping-basket-playful-rim-${uid}`}>
          <path d="M0-30h24v40.3H0z" />
        </clipPath>
      </defs>
      <g className="la-shopping-basket-playful__basket">
        <g clipPath={`url(#la-shopping-basket-playful-rim-${uid})`}>
          <path className="la-shopping-basket-playful__fx-apple" fill="currentColor" stroke="none" d="M8.9 5.2c.9-.6 2.9-.5 3 1.9.1 2.6-1.3 5.9-3 5.9s-3.3-3.3-3.1-5.9c.2-2.4 2.2-2.5 3.1-1.9zM8.8 4.4c-.2-1.6.8-2.7 2.3-2.7.1 1.6-.8 2.7-2.3 2.7z" />
          <path className="la-shopping-basket-playful__fx-bottle" fill="currentColor" stroke="none" d="M14.5.3h2v2.9c0 1 1.2 1.3 1.2 2.8V13h-4.4V6c0-1.5 1.2-1.8 1.2-2.8z" />
        </g>
        <path d="m15 11-1 9" />
        <path className="la-shopping-basket-playful__right" d="m19 11-4-7" />
        <path d="M2 11h20" />
        <path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4" />
        <path d="M4.5 15.5h15" />
        <path className="la-shopping-basket-playful__left" d="m5 11 4-7" />
        <path d="m9 11 1 9" />
      </g>
    </svg>
  )
}

export default ShoppingBasketPlayfulIcon
