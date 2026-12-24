import type { SVGProps } from 'react'

export interface NavigationIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turn by turn: the map zooms out, the arrow shrinks to a solid marker and drives the route, right, round the corner
// up, round the corner right, drawing the road behind it; then the map zooms back in on it (shared by navigation-*).
const css = `
.la-navigation .la-navigation__arrow { transform-box: view-box; transform-origin: 12.5px 11.5px; }
.la-navigation .la-navigation__fx-trail, .la-navigation .la-navigation__fx-solid { opacity: 0; }
.la-navigation:hover .la-navigation__fx-solid, .la-navigation.la-on .la-navigation__fx-solid { animation: la-navigation-solid 1.16s both; }
.la-navigation:hover .la-navigation__arrow, .la-navigation.la-on .la-navigation__arrow { animation: la-navigation-drive 1.16s both; }
.la-navigation:hover .la-navigation__fx-trail, .la-navigation.la-on .la-navigation__fx-trail { animation: la-navigation-trail 1.16s both; }
@keyframes la-navigation-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.34% { opacity: 1; animation-timing-function: steps(1, end); }
  81.03% { opacity: 1; animation-timing-function: linear; }
  90.52%, 100% { opacity: 0; }
}
@keyframes la-navigation-drive {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  16.38% { transform: translate(-7px, 7px) rotate(45deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  20.61% { transform: translate(-3.91px, 7px) rotate(44.3deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  24.84% { transform: translate(-1.18px, 5.92px) rotate(-8.1deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  29.08% { transform: translate(-0.5px, 3.11px) rotate(-44.55deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  33.31% { transform: translate(-0.5px, 0.32px) rotate(-45deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  37.54% { transform: translate(-0.48px, -2.25px) rotate(-41.2deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  41.77% { transform: translate(0.07px, -4.5px) rotate(-16.79deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  46% { transform: translate(1.56px, -5.78px) rotate(25.37deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  50.24% { transform: translate(3.19px, -6px) rotate(45deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  54.47% { transform: translate(4.44px, -6px) rotate(45deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  58.7% { transform: translate(5.23px, -6px) rotate(45deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: linear; }
  62.93% { transform: translate(5.5px, -6px) rotate(45deg) scale(0.4); stroke-width: 3.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.03%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-navigation-trail {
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
@media (prefers-reduced-motion: reduce) { .la-navigation .la-navigation__fx-solid, .la-navigation .la-navigation__arrow, .la-navigation .la-navigation__fx-trail { animation: none !important; } }
`

export function NavigationIcon({ size = 24, animate, className, ...props }: NavigationIconProps) {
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
      className={`la-navigation${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-navigation__fx-trail" pathLength={1} d="M5.5 18.5H8.5C11.3 18.5 12 17 12 14.5V10C12 7 13 5.5 15.5 5.5H18" />
      <g className="la-navigation__arrow">
        <path className="la-navigation__fx-solid" fill="currentColor" stroke="none" d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />
        <path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />
      </g>
    </svg>
  )
}

export default NavigationIcon
