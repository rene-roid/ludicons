import type { SVGProps } from 'react'

export interface ShoppingBasketIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Its two handles clap down flat on the rim, are snatched back up, and the basket is hoisted off the floor
// by them and set down again with a thud.
const css = `
.la-shopping-basket .la-shopping-basket__basket { transform-box: view-box; transform-origin: 12px 12px; }
.la-shopping-basket .la-shopping-basket__left { transform-box: view-box; transform-origin: 5px 11px; }
.la-shopping-basket .la-shopping-basket__right { transform-box: view-box; transform-origin: 19px 11px; }
.la-shopping-basket:hover .la-shopping-basket__basket, .la-shopping-basket.la-on .la-shopping-basket__basket { animation: la-shopping-basket-basket 1.1s both; }
.la-shopping-basket:hover .la-shopping-basket__left, .la-shopping-basket.la-on .la-shopping-basket__left { animation: la-shopping-basket-left 1.1s both; }
.la-shopping-basket:hover .la-shopping-basket__right, .la-shopping-basket.la-on .la-shopping-basket__right { animation: la-shopping-basket-right 1.1s both; }
@keyframes la-shopping-basket-basket {
  0% { transform: none; animation-timing-function: step-end; }
  14% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26%, 34% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 56% { transform: translateY(-2px) rotate(-6deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66%, 72% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-shopping-basket-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14%, 28% { transform: rotate(60.3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36%, 100% { transform: none; }
}
@keyframes la-shopping-basket-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14%, 28% { transform: rotate(-60.3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shopping-basket .la-shopping-basket__basket, .la-shopping-basket .la-shopping-basket__left, .la-shopping-basket .la-shopping-basket__right { animation: none !important; } }
`

export function ShoppingBasketIcon({ size = 24, animate, className, ...props }: ShoppingBasketIconProps) {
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
      <g className="la-shopping-basket__basket">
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
