import { type SVGProps, useId } from 'react'

export interface ShoppingBasketIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Into the basket: its handles fold open, two parcels drop in one after the other, the basket giving under each
// of them, and as the handles close it fills up solid, stands there full for a beat, and the ink sinks out of
// it.
const css = `
.la-shopping-basket .la-shopping-basket__fx-one, .la-shopping-basket .la-shopping-basket__fx-two, .la-shopping-basket .la-shopping-basket__fx-full { opacity: 0; }
.la-shopping-basket { overflow: visible; }
.la-shopping-basket .la-shopping-basket__left { transform-box: view-box; transform-origin: 5px 11px; }
.la-shopping-basket .la-shopping-basket__right { transform-box: view-box; transform-origin: 19px 11px; }
.la-shopping-basket:hover .la-shopping-basket__basket, .la-shopping-basket.la-on .la-shopping-basket__basket { animation: la-shopping-basket-dip 1.05s both; }
.la-shopping-basket:hover .la-shopping-basket__left, .la-shopping-basket.la-on .la-shopping-basket__left { animation: la-shopping-basket-left 1.05s both; }
.la-shopping-basket:hover .la-shopping-basket__right, .la-shopping-basket.la-on .la-shopping-basket__right { animation: la-shopping-basket-right 1.05s both; }
.la-shopping-basket:hover .la-shopping-basket__fx-one, .la-shopping-basket.la-on .la-shopping-basket__fx-one { animation: la-shopping-basket-one 1.05s both; }
.la-shopping-basket:hover .la-shopping-basket__fx-two, .la-shopping-basket.la-on .la-shopping-basket__fx-two { animation: la-shopping-basket-two 1.05s both; }
.la-shopping-basket:hover .la-shopping-basket__fx-full, .la-shopping-basket.la-on .la-shopping-basket__fx-full { animation: la-shopping-basket-full 1.05s both; }
.la-shopping-basket:hover .la-shopping-basket__fx-full-up, .la-shopping-basket.la-on .la-shopping-basket__fx-full-up { animation: la-shopping-basket-up 1.05s both; }
@keyframes la-shopping-basket-dip {
  0%, 30.48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.76% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.9%, 42.86% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.14% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.14%, 100% { transform: none; }
}
@keyframes la-shopping-basket-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.19%, 45.71% { transform: rotate(-44deg); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  59.05%, 100% { transform: none; }
}
@keyframes la-shopping-basket-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.19%, 45.71% { transform: rotate(44deg); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  59.05%, 100% { transform: none; }
}
@keyframes la-shopping-basket-one {
  0% { transform: translateY(-15px); opacity: 0; animation-timing-function: steps(1, end); }
  8.57% { transform: translateY(-15px); opacity: 1; animation-timing-function: cubic-bezier(.45, .1, .9, .7); }
  30.48% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  32.38%, 100% { transform: none; opacity: 0; }
}
@keyframes la-shopping-basket-two {
  0% { transform: translateY(-15px); opacity: 0; animation-timing-function: steps(1, end); }
  20.95% { transform: translateY(-15px); opacity: 1; animation-timing-function: cubic-bezier(.45, .1, .9, .7); }
  42.86% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  44.76%, 100% { transform: none; opacity: 0; }
}
@keyframes la-shopping-basket-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  44.76% { opacity: 1; animation-timing-function: steps(1, end); }
  95.71%, 100% { opacity: 0; }
}
@keyframes la-shopping-basket-up {
  0%, 44.76% { transform: translate(0px, 11px); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  60.95%, 78.1% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  95.24%, 100% { transform: translate(0px, 11px); }
}
@media (prefers-reduced-motion: reduce) { .la-shopping-basket .la-shopping-basket__basket, .la-shopping-basket .la-shopping-basket__left, .la-shopping-basket .la-shopping-basket__right, .la-shopping-basket .la-shopping-basket__fx-one, .la-shopping-basket .la-shopping-basket__fx-two, .la-shopping-basket .la-shopping-basket__fx-full, .la-shopping-basket .la-shopping-basket__fx-full-up { animation: none !important; } }
`

export function ShoppingBasketIcon({ size = 24, animate, className, ...props }: ShoppingBasketIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const overId = `la-shopping-basket-over-${uid}`
  const levelId = `la-shopping-basket-level-${uid}`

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
        <clipPath id={overId}>
          <path d="M0-20h24v31H0z" />
        </clipPath>
        <clipPath id={levelId}>
          <path className="la-shopping-basket__fx-full-up" d="M0 10.5h24V21H0z" />
        </clipPath>
      </defs>
      <g className="la-shopping-basket__basket">
        <path d="m15 11-1 9" />
        <path className="la-shopping-basket__right" d="m19 11-4-7" />
        <path d="M2 11h20" />
        <path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4" />
        <path d="M4.5 15.5h15" />
        <path className="la-shopping-basket__left" d="m5 11 4-7" />
        <path d="m9 11 1 9" />
        <g clipPath={`url(#${overId})`}>
          <rect className="la-shopping-basket__fx-one" x="6.4" y="11.5" width="5" height="5" rx=".7" fill="currentColor" stroke="none" />
          <rect className="la-shopping-basket__fx-two" x="12.4" y="11.5" width="5" height="6.4" rx=".7" fill="currentColor" stroke="none" />
        </g>
        <g className="la-shopping-basket__fx-full" clipPath={`url(#${levelId})`}>
          <path className="la-shopping-basket__fx-full-in" fill="currentColor" d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4z" />
        </g>
      </g>
    </svg>
  )
}

export default ShoppingBasketIcon
