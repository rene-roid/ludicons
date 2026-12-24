import { type SVGProps } from 'react'

export interface TrendingUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The arrow draws back down the line, bold ink runs along the line from the left, up, dip and up again, and as
// it reaches the arrow it drives it into the top corner.
const css = `
.la-trending-up .la-trending-up__fx-ink { opacity: 0; }
.la-trending-up:hover .la-trending-up__line, .la-trending-up.la-on .la-trending-up__line { animation: la-trending-up-line 0.9s both; }
.la-trending-up:hover .la-trending-up__fx-ink, .la-trending-up.la-on .la-trending-up__fx-ink { animation: la-trending-up-ink 0.9s both; }
.la-trending-up:hover .la-trending-up__head, .la-trending-up.la-on .la-trending-up__head { animation: la-trending-up-head 0.9s both; }
@keyframes la-trending-up-line {
  0% { stroke-dasharray: 1.1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  21.11%, 51.11% { stroke-dasharray: 1.1 3; stroke-dashoffset: -0.17; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  68.89%, 100% { stroke-dasharray: 1.1 3; stroke-dashoffset: 0; }
}
@keyframes la-trending-up-ink {
  0% { opacity: 0; stroke-width: 3.4px; stroke-dasharray: 1.1 3; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  12.22% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.1 3; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.5, .1, .6, .8); }
  51.11% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.1 3; stroke-dashoffset: -0.17; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  68.89% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  81.11% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  97.89%, 100% { opacity: 0; stroke-width: 2px; stroke-dasharray: 1.1 3; stroke-dashoffset: 0; }
}
@keyframes la-trending-up-head {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  21.11%, 42.11% { transform: translate(-3.4px, 3.4px); stroke-width: 2px; animation-timing-function: linear; }
  51.11% { transform: translate(-3.4px, 3.4px); stroke-width: 3.4px; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  68.89%, 81.11% { transform: none; stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-trending-up .la-trending-up__line, .la-trending-up .la-trending-up__fx-ink, .la-trending-up .la-trending-up__head { animation: none !important; } }
`

export function TrendingUpIcon({ size = 24, animate, className, ...props }: TrendingUpIconProps) {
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
      className={`la-trending-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-trending-up__head" d="M16 7h6v6" />
      <path className="la-trending-up__line" pathLength={1} d="m22 7-8.5 8.5-5-5L2 17" />
      <path className="la-trending-up__fx-ink" pathLength={1} d="m22 7-8.5 8.5-5-5L2 17" />
    </svg>
  )
}

export default TrendingUpIcon
