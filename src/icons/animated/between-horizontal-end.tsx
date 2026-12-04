import type { SVGProps } from 'react'

export interface BetweenHorizontalEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A wedge: the chevron winds back, is rammed into the gap between the rows and pries them apart, then pulls
// back out and the rows clack shut on the empty gap.
const css = `
.la-between-horizontal-end .la-between-horizontal-end__wedge { transform-box: fill-box; transform-origin: 0% 50%; }
.la-between-horizontal-end .la-between-horizontal-end__top, .la-between-horizontal-end .la-between-horizontal-end__bottom { transform-box: fill-box; transform-origin: 0% 50%; }
.la-between-horizontal-end:hover .la-between-horizontal-end__wedge, .la-between-horizontal-end.la-on .la-between-horizontal-end__wedge { animation: la-between-horizontal-end-ram 1s both; }
.la-between-horizontal-end:hover .la-between-horizontal-end__top, .la-between-horizontal-end.la-on .la-between-horizontal-end__top { animation: la-between-horizontal-end-pry-top 1s both; }
.la-between-horizontal-end:hover .la-between-horizontal-end__bottom, .la-between-horizontal-end.la-on .la-between-horizontal-end__bottom { animation: la-between-horizontal-end-pry-bottom 1s both; }
@keyframes la-between-horizontal-end-ram {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: translateX(.6px) scaleX(.8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28% { transform: translateX(-3.6px) scaleX(1.15); animation-timing-function: ease-out; }
  34% { transform: translateX(-3.2px); animation-timing-function: ease-in-out; }
  40%, 50% { transform: translateX(-3.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64% { transform: translateX(.5px); animation-timing-function: ease-in-out; }
  76% { transform: translateX(-.3px); }
  88%, 100% { transform: none; }
}
@keyframes la-between-horizontal-end-pry-top {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: translateY(-1.5px) rotate(-2.4deg); animation-timing-function: ease-in-out; }
  34% { transform: translateY(-1.2px) rotate(-1.8deg); animation-timing-function: ease-in-out; }
  40%, 52% { transform: translateY(-1.45px) rotate(-2.3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { transform: translateY(0.5px); animation-timing-function: ease-out; }
  68% { transform: translateY(-0.4px); animation-timing-function: ease-in-out; }
  78% { transform: translateY(0.15px); }
  88%, 100% { transform: none; }
}
@keyframes la-between-horizontal-end-pry-bottom {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: translateY(1.5px) rotate(2.4deg); animation-timing-function: ease-in-out; }
  34% { transform: translateY(1.2px) rotate(1.8deg); animation-timing-function: ease-in-out; }
  40%, 52% { transform: translateY(1.45px) rotate(2.3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { transform: translateY(-0.5px); animation-timing-function: ease-out; }
  68% { transform: translateY(0.4px); animation-timing-function: ease-in-out; }
  78% { transform: translateY(-0.15px); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-between-horizontal-end .la-between-horizontal-end__wedge, .la-between-horizontal-end .la-between-horizontal-end__top, .la-between-horizontal-end .la-between-horizontal-end__bottom { animation: none !important; } }
`

export function BetweenHorizontalEndIcon({ size = 24, animate, className, ...props }: BetweenHorizontalEndIconProps) {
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
      className={`la-between-horizontal-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-between-horizontal-end__top" width="13" height="7" x="3" y="3" rx="1" />
      <path className="la-between-horizontal-end__wedge" d="m22 15-3-3 3-3" />
      <rect className="la-between-horizontal-end__bottom" width="13" height="7" x="3" y="14" rx="1" />
    </svg>
  )
}

export default BetweenHorizontalEndIcon
