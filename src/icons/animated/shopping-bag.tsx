import type { SVGProps } from 'react'

export interface ShoppingBagIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Carried home: a hand pulls the handle up and the full bag swings from it, forward, back and forward
// again, while the handle stays level.
const css = `
.la-shopping-bag .la-shopping-bag__bag { transform-box: view-box; transform-origin: 12px 10px; }
.la-shopping-bag:hover .la-shopping-bag__grip, .la-shopping-bag.la-on .la-shopping-bag__grip { animation: la-shopping-bag-grip 1.2s both; }
.la-shopping-bag:hover .la-shopping-bag__bag, .la-shopping-bag.la-on .la-shopping-bag__bag { animation: la-shopping-bag-bag 1.2s both; }
@keyframes la-shopping-bag-grip {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12%, 74% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@keyframes la-shopping-bag-bag {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: rotate(9deg); animation-timing-function: ease-in-out; }
  43% { transform: rotate(-9deg); animation-timing-function: ease-in-out; }
  65% { transform: rotate(7deg); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shopping-bag .la-shopping-bag__grip, .la-shopping-bag .la-shopping-bag__bag { animation: none !important; } }
`

export function ShoppingBagIcon({ size = 24, animate, className, ...props }: ShoppingBagIconProps) {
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
      className={`la-shopping-bag${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-shopping-bag__grip" d="M16 10a4 4 0 0 1-8 0" />
      <g className="la-shopping-bag__bag">
        <path d="M3.103 6.034h17.794" />
        <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />
      </g>
    </svg>
  )
}

export default ShoppingBagIcon
