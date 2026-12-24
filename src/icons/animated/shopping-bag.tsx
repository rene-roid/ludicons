import { type SVGProps, useId } from 'react'

export interface ShoppingBagIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Into the bag: a parcel drops in through the open top, the bag gives under its weight and fills up solid from
// the bottom, its handle white, stands there full for a beat, and the ink sinks out of it.
const css = `
.la-shopping-bag .la-shopping-bag__fx-cut, .la-shopping-bag .la-shopping-bag__fx-parcel, .la-shopping-bag .la-shopping-bag__fx-full { opacity: 0; }
.la-shopping-bag { overflow: visible; }
.la-shopping-bag:hover .la-shopping-bag__bag, .la-shopping-bag.la-on .la-shopping-bag__bag { animation: la-shopping-bag-dip 0.95s both; }
.la-shopping-bag:hover .la-shopping-bag__fx-parcel, .la-shopping-bag.la-on .la-shopping-bag__fx-parcel { animation: la-shopping-bag-parcel 0.95s both; }
.la-shopping-bag:hover .la-shopping-bag__fx-cut, .la-shopping-bag.la-on .la-shopping-bag__fx-cut { animation: la-shopping-bag-full 0.95s both, la-shopping-bag-up 0.95s both; }
.la-shopping-bag:hover .la-shopping-bag__fx-full, .la-shopping-bag.la-on .la-shopping-bag__fx-full { animation: la-shopping-bag-full 0.95s both; }
.la-shopping-bag:hover .la-shopping-bag__fx-full-up, .la-shopping-bag.la-on .la-shopping-bag__fx-full-up { animation: la-shopping-bag-up 0.95s both; }
@keyframes la-shopping-bag-dip {
  0%, 34.74% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.47% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.63%, 100% { transform: none; }
}
@keyframes la-shopping-bag-parcel {
  0% { transform: translateY(-12.5px); opacity: 0; animation-timing-function: steps(1, end); }
  4.21% { transform: translateY(-12.5px); opacity: 1; animation-timing-function: cubic-bezier(.45, .1, .9, .7); }
  34.74% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  37.89%, 100% { transform: none; opacity: 0; }
}
@keyframes la-shopping-bag-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  34.21% { opacity: 1; animation-timing-function: steps(1, end); }
  95.26%, 100% { opacity: 0; }
}
@keyframes la-shopping-bag-up {
  0%, 34.74% { transform: translate(0px, 17px); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  52.63%, 74.74% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  94.74%, 100% { transform: translate(0px, 17px); }
}
@media (prefers-reduced-motion: reduce) { .la-shopping-bag .la-shopping-bag__bag, .la-shopping-bag .la-shopping-bag__fx-parcel, .la-shopping-bag .la-shopping-bag__fx-cut, .la-shopping-bag .la-shopping-bag__fx-full, .la-shopping-bag .la-shopping-bag__fx-full-up { animation: none !important; } }
`

export function ShoppingBagIcon({ size = 24, animate, className, ...props }: ShoppingBagIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const overId = `la-shopping-bag-over-${uid}`
  const levelId = `la-shopping-bag-level-${uid}`
  const cutId = `la-shopping-bag-cut-${uid}`
  const aboveId = `la-shopping-bag-above-${uid}`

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
      <defs>
        <clipPath id={overId}>
          <path d="M0-20h24V6H0z" />
        </clipPath>
        <clipPath id={levelId}>
          <path className="la-shopping-bag__fx-full-up" d="M0 6h24v17H0z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={cutId}>
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path d="M16 10a4 4 0 0 1-8 0" stroke="#000" />
        </mask>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={aboveId}>
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path className="la-shopping-bag__fx-cut" d="M0 6h24v17H0z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-shopping-bag__bag">
        <path mask={`url(#${aboveId})`} d="M16 10a4 4 0 0 1-8 0" />
        <path d="M3.103 6.034h17.794" />
        <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />
        <g clipPath={`url(#${overId})`}>
          <rect className="la-shopping-bag__fx-parcel" x="8" y="6.5" width="8" height="7.5" rx=".8" fill="currentColor" stroke="none" />
        </g>
        <g className="la-shopping-bag__fx-full" clipPath={`url(#${levelId})`}>
          <path className="la-shopping-bag__fx-full-in" mask={`url(#${cutId})`} fill="currentColor" stroke="none" d="M3 6h18v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </g>
      </g>
    </svg>
  )
}

export default ShoppingBagIcon
