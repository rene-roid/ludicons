import type { SVGProps } from 'react'

export interface BetweenVerticalEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A wedge, turned upright: the chevron winds back down, is rammed up into the gap between the columns and pries
// them apart (they spread and tip open at its end), then pulls back out and the columns clack shut on the empty gap.
const css = `
.la-between-vertical-end .la-between-vertical-end__wedge { transform-box: fill-box; transform-origin: 50% 0%; }
.la-between-vertical-end .la-between-vertical-end__left, .la-between-vertical-end .la-between-vertical-end__right { transform-box: fill-box; transform-origin: 50% 0%; }
.la-between-vertical-end:hover .la-between-vertical-end__wedge, .la-between-vertical-end.la-on .la-between-vertical-end__wedge { animation: la-between-vertical-end-ram 1s both; }
.la-between-vertical-end:hover .la-between-vertical-end__left, .la-between-vertical-end.la-on .la-between-vertical-end__left { animation: la-between-vertical-end-pry-left 1s both; }
.la-between-vertical-end:hover .la-between-vertical-end__right, .la-between-vertical-end.la-on .la-between-vertical-end__right { animation: la-between-vertical-end-pry-right 1s both; }
@keyframes la-between-vertical-end-ram {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: translateY(.6px) scaleY(.8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28% { transform: translateY(-3.6px) scaleY(1.15); animation-timing-function: ease-out; }
  34% { transform: translateY(-3.2px); animation-timing-function: ease-in-out; }
  40%, 50% { transform: translateY(-3.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64% { transform: translateY(.5px); animation-timing-function: ease-in-out; }
  76% { transform: translateY(-.3px); }
  88%, 100% { transform: none; }
}
@keyframes la-between-vertical-end-pry-left {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: translateX(-1.5px) rotate(2.4deg); animation-timing-function: ease-in-out; }
  34% { transform: translateX(-1.2px) rotate(1.8deg); animation-timing-function: ease-in-out; }
  40%, 52% { transform: translateX(-1.45px) rotate(2.3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { transform: translateX(.5px); animation-timing-function: ease-out; }
  68% { transform: translateX(-.4px); animation-timing-function: ease-in-out; }
  78% { transform: translateX(.15px); }
  88%, 100% { transform: none; }
}
@keyframes la-between-vertical-end-pry-right {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: translateX(1.5px) rotate(-2.4deg); animation-timing-function: ease-in-out; }
  34% { transform: translateX(1.2px) rotate(-1.8deg); animation-timing-function: ease-in-out; }
  40%, 52% { transform: translateX(1.45px) rotate(-2.3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { transform: translateX(-.5px); animation-timing-function: ease-out; }
  68% { transform: translateX(.4px); animation-timing-function: ease-in-out; }
  78% { transform: translateX(-.15px); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-between-vertical-end .la-between-vertical-end__wedge, .la-between-vertical-end .la-between-vertical-end__left, .la-between-vertical-end .la-between-vertical-end__right { animation: none !important; } }
`

export function BetweenVerticalEndIcon({ size = 24, animate, className, ...props }: BetweenVerticalEndIconProps) {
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
      className={`la-between-vertical-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-between-vertical-end__left" width="7" height="13" x="3" y="3" rx="1" />
      <path className="la-between-vertical-end__wedge" d="m9 22 3-3 3 3" />
      <rect className="la-between-vertical-end__right" width="7" height="13" x="14" y="3" rx="1" />
    </svg>
  )
}

export default BetweenVerticalEndIcon
