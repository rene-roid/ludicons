import { useId, type SVGProps } from 'react'

export interface ShoppingBagPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The shopping goes in: the top of the bag opens, an orange and then a loaf of bread drop in from above, each landing
// with a thump, the loaf sticking out for a moment before it slips down and the bag closes over it.
const css = `
.la-shopping-bag-playful { overflow: visible; }
.la-shopping-bag-playful .la-shopping-bag-playful__fx-front, .la-shopping-bag-playful .la-shopping-bag-playful__fx-top, .la-shopping-bag-playful .la-shopping-bag-playful__fx-orange, .la-shopping-bag-playful .la-shopping-bag-playful__fx-loaf { opacity: 0; }
.la-shopping-bag-playful .la-shopping-bag-playful__fx-top { transform-box: view-box; transform-origin: 12px 6.03px; }
.la-shopping-bag-playful:hover .la-shopping-bag-playful__bag, .la-shopping-bag-playful.la-on .la-shopping-bag-playful__bag { animation: la-shopping-bag-playful-thump 1.2s both; }
.la-shopping-bag-playful:hover .la-shopping-bag-playful__body, .la-shopping-bag-playful.la-on .la-shopping-bag-playful__body { animation: la-shopping-bag-playful-hide 1.2s both; }
.la-shopping-bag-playful:hover .la-shopping-bag-playful__fx-front, .la-shopping-bag-playful.la-on .la-shopping-bag-playful__fx-front { animation: la-shopping-bag-playful-show 1.2s both; }
.la-shopping-bag-playful:hover .la-shopping-bag-playful__fx-top, .la-shopping-bag-playful.la-on .la-shopping-bag-playful__fx-top { animation: la-shopping-bag-playful-open 1.2s both; }
.la-shopping-bag-playful:hover .la-shopping-bag-playful__fx-orange, .la-shopping-bag-playful.la-on .la-shopping-bag-playful__fx-orange { animation: la-shopping-bag-playful-orange 1.2s both; }
.la-shopping-bag-playful:hover .la-shopping-bag-playful__fx-loaf, .la-shopping-bag-playful.la-on .la-shopping-bag-playful__fx-loaf { animation: la-shopping-bag-playful-loaf 1.2s both; }
@keyframes la-shopping-bag-playful-thump {
  0%, 28% { transform: none; animation-timing-function: ease-out; }
  32% { transform: translateY(1px); animation-timing-function: ease-in-out; }
  42%, 50% { transform: none; animation-timing-function: ease-out; }
  54% { transform: translateY(1px); animation-timing-function: ease-in-out; }
  66%, 100% { transform: none; }
}
@keyframes la-shopping-bag-playful-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3% { opacity: 0; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 1; }
}
@keyframes la-shopping-bag-playful-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3% { opacity: 1; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; }
}
@keyframes la-shopping-bag-playful-open {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12% { opacity: 1; transform: scaleY(.15); animation-timing-function: steps(1, end); }
  12.1% { opacity: 0; transform: scaleY(.15); animation-timing-function: steps(1, end); }
  84% { opacity: 1; transform: scaleY(.15); animation-timing-function: ease-out; }
  95% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; transform: none; }
}
@keyframes la-shopping-bag-playful-orange {
  0%, 7% { opacity: 0; transform: translateY(-7px); animation-timing-function: ease-out; }
  12% { opacity: 1; transform: translateY(-6.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30% { opacity: 1; transform: translateY(6px); animation-timing-function: steps(1, end); }
  31%, 100% { opacity: 0; transform: translateY(6px); }
}
@keyframes la-shopping-bag-playful-loaf {
  0%, 28% { opacity: 0; transform: translate(3.2px, -11px); animation-timing-function: ease-out; }
  33% { opacity: 1; transform: translate(3px, -10.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51%, 68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83% { opacity: 1; transform: translate(-2.6px, 9px); animation-timing-function: steps(1, end); }
  83.1%, 100% { opacity: 0; transform: translate(-2.6px, 9px); }
}
@media (prefers-reduced-motion: reduce) { .la-shopping-bag-playful .la-shopping-bag-playful__bag, .la-shopping-bag-playful .la-shopping-bag-playful__body, .la-shopping-bag-playful .la-shopping-bag-playful__fx-front, .la-shopping-bag-playful .la-shopping-bag-playful__fx-top, .la-shopping-bag-playful .la-shopping-bag-playful__fx-orange, .la-shopping-bag-playful .la-shopping-bag-playful__fx-loaf { animation: none !important; } }
`

export function ShoppingBagPlayfulIcon({ size = 24, animate, className, ...props }: ShoppingBagPlayfulIconProps) {
  const id = `la-shopping-bag-playful-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-shopping-bag-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the shopping disappears behind the front of the bag */}
        <clipPath id={`${id}-mouth`}>
          <path d="M-6-24h36V5.6H-6z" />
        </clipPath>
        <mask id={`${id}-cuts`} maskUnits="userSpaceOnUse" x="8" y="-6" width="16" height="24">
          <rect x="8" y="-6" width="16" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth={1} d="m14.9 1 2.6-1.4M14.1 3.8l2.6-1.4" />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-mouth)`}>
        <circle className="la-shopping-bag-playful__fx-orange" cx="8" cy="3" r="2.6" fill="currentColor" stroke="none" />
        <path className="la-shopping-bag-playful__fx-loaf" mask={`url(#${id}-cuts)`} strokeWidth={5} d="m13.6 10 3-10.4" />
      </g>
      <g className="la-shopping-bag-playful__bag">
        <path d="M16 10a4 4 0 0 1-8 0" />
        <path d="M3.103 6.034h17.794" />
        <path className="la-shopping-bag-playful__body" d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />
        <path className="la-shopping-bag-playful__fx-front" d="M3.103 6.034A2 2 0 0 0 3 6.667V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.103-.633" />
        <path className="la-shopping-bag-playful__fx-top" d="M3.103 6.034A2 2 0 0 1 3.4 5.467l2-2.667A2 2 0 0 1 7 2h10a2 2 0 0 1 1.6.8l2 2.667a2 2 0 0 1 .297.567" />
      </g>
    </svg>
  )
}

export default ShoppingBagPlayfulIcon
