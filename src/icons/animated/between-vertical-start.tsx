import type { SVGProps } from 'react'

export interface BetweenVerticalStartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A wedge, turned upright: the chevron winds back up, is rammed down into the gap between the columns and pries
// them apart (they spread and tip open at its end), then pulls back out and the columns clack shut on the empty gap.
const css = `
.la-between-vertical-start .la-between-vertical-start__wedge { transform-box: fill-box; transform-origin: 50% 100%; }
.la-between-vertical-start .la-between-vertical-start__left, .la-between-vertical-start .la-between-vertical-start__right { transform-box: fill-box; transform-origin: 50% 100%; }
.la-between-vertical-start:hover .la-between-vertical-start__wedge, .la-between-vertical-start.la-on .la-between-vertical-start__wedge { animation: la-between-vertical-start-ram 1s both; }
.la-between-vertical-start:hover .la-between-vertical-start__left, .la-between-vertical-start.la-on .la-between-vertical-start__left { animation: la-between-vertical-start-pry-left 1s both; }
.la-between-vertical-start:hover .la-between-vertical-start__right, .la-between-vertical-start.la-on .la-between-vertical-start__right { animation: la-between-vertical-start-pry-right 1s both; }
@keyframes la-between-vertical-start-ram {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: translateY(-.6px) scaleY(.8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28% { transform: translateY(3.6px) scaleY(1.15); animation-timing-function: ease-out; }
  34% { transform: translateY(3.2px); animation-timing-function: ease-in-out; }
  40%, 50% { transform: translateY(3.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64% { transform: translateY(-.5px); animation-timing-function: ease-in-out; }
  76% { transform: translateY(.3px); }
  88%, 100% { transform: none; }
}
@keyframes la-between-vertical-start-pry-left {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: translateX(-1.5px) rotate(-2.4deg); animation-timing-function: ease-in-out; }
  34% { transform: translateX(-1.2px) rotate(-1.8deg); animation-timing-function: ease-in-out; }
  40%, 52% { transform: translateX(-1.45px) rotate(-2.3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { transform: translateX(.5px); animation-timing-function: ease-out; }
  68% { transform: translateX(-.4px); animation-timing-function: ease-in-out; }
  78% { transform: translateX(.15px); }
  88%, 100% { transform: none; }
}
@keyframes la-between-vertical-start-pry-right {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: translateX(1.5px) rotate(2.4deg); animation-timing-function: ease-in-out; }
  34% { transform: translateX(1.2px) rotate(1.8deg); animation-timing-function: ease-in-out; }
  40%, 52% { transform: translateX(1.45px) rotate(2.3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { transform: translateX(-.5px); animation-timing-function: ease-out; }
  68% { transform: translateX(.4px); animation-timing-function: ease-in-out; }
  78% { transform: translateX(-.15px); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-between-vertical-start .la-between-vertical-start__wedge, .la-between-vertical-start .la-between-vertical-start__left, .la-between-vertical-start .la-between-vertical-start__right { animation: none !important; } }
`

export function BetweenVerticalStartIcon({ size = 24, animate, className, ...props }: BetweenVerticalStartIconProps) {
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
      className={`la-between-vertical-start${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-between-vertical-start__left" width="7" height="13" x="3" y="8" rx="1" />
      <path className="la-between-vertical-start__wedge" d="m15 2-3 3-3-3" />
      <rect className="la-between-vertical-start__right" width="7" height="13" x="14" y="8" rx="1" />
    </svg>
  )
}

export default BetweenVerticalStartIcon
