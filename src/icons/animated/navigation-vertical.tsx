import type { SVGProps } from 'react'

export interface NavigationVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turn by turn: the map zooms out, the arrow shrinks to a solid marker and drives the route, up, round the corner
// across, round the corner up again, drawing the road behind it; then the map zooms back in on it (shared by
// navigation-*).
const css = `
.la-navigation-vertical .la-navigation-vertical__arrow { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-navigation-vertical .la-navigation-vertical__fx-trail, .la-navigation-vertical .la-navigation-vertical__fx-solid { opacity: 0; }
.la-navigation-vertical:hover .la-navigation-vertical__fx-solid, .la-navigation-vertical.la-on .la-navigation-vertical__fx-solid { animation: la-navigation-vertical-solid 1.16s both; }
.la-navigation-vertical:hover .la-navigation-vertical__arrow, .la-navigation-vertical.la-on .la-navigation-vertical__arrow { animation: la-navigation-vertical-drive 1.16s both; }
.la-navigation-vertical:hover .la-navigation-vertical__fx-trail, .la-navigation-vertical.la-on .la-navigation-vertical__fx-trail { animation: la-navigation-vertical-trail 1.16s both; }
@keyframes la-navigation-vertical-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.34% { opacity: 1; animation-timing-function: steps(1, end); }
  81.03% { opacity: 1; animation-timing-function: linear; }
  90.52%, 100% { opacity: 0; }
}
@keyframes la-navigation-vertical-drive {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.38% { transform: translate(-6.5px, 6px) rotate(0deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  20.61% { transform: translate(-6.5px, 2.91px) rotate(0.7deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  24.84% { transform: translate(-5.42px, 0.18px) rotate(53.1deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  29.08% { transform: translate(-2.61px, -0.5px) rotate(89.55deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  33.31% { transform: translate(0.18px, -0.5px) rotate(90deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  37.54% { transform: translate(2.75px, -0.52px) rotate(86.2deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  41.77% { transform: translate(5px, -1.07px) rotate(61.79deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  46% { transform: translate(6.28px, -2.56px) rotate(19.63deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  50.24% { transform: translate(6.5px, -4.19px) rotate(0deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  54.47% { transform: translate(6.5px, -5.44px) rotate(0deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  58.7% { transform: translate(6.5px, -6.23px) rotate(0deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  62.93% { transform: translate(6.5px, -6.5px) rotate(0deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.03%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-navigation-vertical-trail {
  0% { opacity: 0; stroke-dasharray: 0.01 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  16.38% { opacity: 1; stroke-dasharray: 0.01 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  20.61% { opacity: 1; stroke-dasharray: 0.14 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  24.84% { opacity: 1; stroke-dasharray: 0.27 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  29.08% { opacity: 1; stroke-dasharray: 0.4 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  33.31% { opacity: 1; stroke-dasharray: 0.52 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  37.54% { opacity: 1; stroke-dasharray: 0.63 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  41.77% { opacity: 1; stroke-dasharray: 0.74 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  46% { opacity: 1; stroke-dasharray: 0.83 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  50.24% { opacity: 1; stroke-dasharray: 0.9 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  54.47% { opacity: 1; stroke-dasharray: 0.95 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  58.7% { opacity: 1; stroke-dasharray: 0.99 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  62.93% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  75.86% { opacity: 1; stroke-dasharray: 0.09 2.1; stroke-dashoffset: -0.96; animation-timing-function: steps(1, end); }
  75.95%, 100% { opacity: 0; stroke-dasharray: 0.09 2.1; stroke-dashoffset: -0.96; }
}
@media (prefers-reduced-motion: reduce) { .la-navigation-vertical .la-navigation-vertical__fx-solid, .la-navigation-vertical .la-navigation-vertical__arrow, .la-navigation-vertical .la-navigation-vertical__fx-trail { animation: none !important; } }
`

export function NavigationVerticalIcon({ size = 24, animate, className, ...props }: NavigationVerticalIconProps) {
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
      className={`la-navigation-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-navigation-vertical__fx-trail" pathLength={1} d="M5.5 18.5V15.5C5.5 12.7 7 12 9.5 12H14C17 12 18.5 11 18.5 8.5V6" />
      <g className="la-navigation-vertical__arrow">
        <path className="la-navigation-vertical__fx-solid" fill="currentColor" stroke="none" d="M5.43 20.9a1 1 0 0 1-1.36-1.28l7-17a1 1 0 0 1 1.85 0l7 17a1 1 0 0 1-1.35 1.28l-5.28-2.5a3 3 0 0 0-2.58 0z" />
        <path d="M5.43 20.9a1 1 0 0 1-1.36-1.28l7-17a1 1 0 0 1 1.85 0l7 17a1 1 0 0 1-1.35 1.28l-5.28-2.5a3 3 0 0 0-2.58 0z" />
      </g>
    </svg>
  )
}

export default NavigationVerticalIcon
