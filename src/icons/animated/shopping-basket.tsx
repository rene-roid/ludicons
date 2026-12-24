import { type SVGProps, useId } from 'react'

export interface ShoppingBasketIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Doing the shopping: the two handles fold open, an apple and then a bottle drop in from above, each landing with
// a thump, and stand there looking over the rim; then they slip down inside and the handles close over them.
const css = `
.la-shopping-basket { overflow: visible; }
.la-shopping-basket .la-shopping-basket__left { transform-box: view-box; transform-origin: 5px 11px; }
.la-shopping-basket .la-shopping-basket__right { transform-box: view-box; transform-origin: 19px 11px; }
.la-shopping-basket .la-shopping-basket__fx-apple, .la-shopping-basket .la-shopping-basket__fx-bottle { opacity: 0; }
.la-shopping-basket:hover .la-shopping-basket__basket, .la-shopping-basket.la-on .la-shopping-basket__basket { animation: la-shopping-basket-basket 1.25s both; }
.la-shopping-basket:hover .la-shopping-basket__left, .la-shopping-basket.la-on .la-shopping-basket__left { animation: la-shopping-basket-left 1.25s both; }
.la-shopping-basket:hover .la-shopping-basket__right, .la-shopping-basket.la-on .la-shopping-basket__right { animation: la-shopping-basket-right 1.25s both; }
.la-shopping-basket:hover .la-shopping-basket__fx-apple, .la-shopping-basket.la-on .la-shopping-basket__fx-apple { animation: la-shopping-basket-show-apple 1.25s both; }
.la-shopping-basket:hover .la-shopping-basket__fx-bottle, .la-shopping-basket.la-on .la-shopping-basket__fx-bottle { animation: la-shopping-basket-show-bottle 1.25s both; }
@keyframes la-shopping-basket-basket {
  0% { transform: none; animation-timing-function: linear; }
  25.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36% { transform: none; animation-timing-function: linear; }
  43.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.6% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.2%, 100% { transform: none; }
}
@keyframes la-shopping-basket-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12% { transform: rotate(-34deg); animation-timing-function: linear; }
  71.2% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.4%, 100% { transform: none; }
}
@keyframes la-shopping-basket-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12% { transform: rotate(34deg); animation-timing-function: linear; }
  71.2% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.4%, 100% { transform: none; }
}
@keyframes la-shopping-basket-show-apple {
  0% { opacity: 0; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  10.4% { opacity: 1; transform: translateY(-14px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.6% { opacity: 1; transform: none; animation-timing-function: linear; }
  66.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.8% { opacity: 1; transform: translateY(9px); animation-timing-function: steps(1, end); }
  76.88%, 100% { opacity: 0; transform: none; }
}
@keyframes la-shopping-basket-show-bottle {
  0% { opacity: 0; transform: translateY(-15px); animation-timing-function: steps(1, end); }
  27.2% { opacity: 1; transform: translateY(-15px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.2% { opacity: 1; transform: none; animation-timing-function: linear; }
  68.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: translateY(12px); animation-timing-function: steps(1, end); }
  80.08%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shopping-basket .la-shopping-basket__basket, .la-shopping-basket .la-shopping-basket__left, .la-shopping-basket .la-shopping-basket__right, .la-shopping-basket .la-shopping-basket__fx-apple, .la-shopping-basket .la-shopping-basket__fx-bottle { animation: none !important; } }
`

export function ShoppingBasketIcon({ size = 24, animate, className, ...props }: ShoppingBasketIconProps) {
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
      className={`la-shopping-basket${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-shopping-basket-rim-${uid}`}>
          <path d="M0-30h24v40.3H0z" />
        </clipPath>
      </defs>
      <g className="la-shopping-basket__basket">
        <g clipPath={`url(#la-shopping-basket-rim-${uid})`}>
          <path className="la-shopping-basket__fx-apple" fill="currentColor" stroke="none" d="M8.9 5.2c.9-.6 2.9-.5 3 1.9.1 2.6-1.3 5.9-3 5.9s-3.3-3.3-3.1-5.9c.2-2.4 2.2-2.5 3.1-1.9zM8.8 4.4c-.2-1.6.8-2.7 2.3-2.7.1 1.6-.8 2.7-2.3 2.7z" />
          <path className="la-shopping-basket__fx-bottle" fill="currentColor" stroke="none" d="M14.5.3h2v2.9c0 1 1.2 1.3 1.2 2.8V13h-4.4V6c0-1.5 1.2-1.8 1.2-2.8z" />
        </g>
        <path d="m15 11-1 9" />
        <path className="la-shopping-basket__right" d="m19 11-4-7" />
        <path d="M2 11h20" />
        <path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4" />
        <path d="M4.5 15.5h15" />
        <path className="la-shopping-basket__left" d="m5 11 4-7" />
        <path d="m9 11 1 9" />
      </g>
    </svg>
  )
}

export default ShoppingBasketIcon
