import type { SVGProps } from 'react'

export interface BellMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Muffled: as the bell is yanked, the minus is squeezed short, pressed in like a damper, so the bell only gives one dull swing that dies at once, with a single soft knock and no shiver; then the minus springs back out.
const css = `
.la-bell-minus .la-bell-minus__swing, .la-bell-minus .la-bell-minus__shiver { transform-box: view-box; transform-origin: 12px 3px; }
.la-bell-minus .la-bell-minus__clapper { transform-box: view-box; transform-origin: 12px 5px; }
.la-bell-minus:hover .la-bell-minus__swing, .la-bell-minus.la-on .la-bell-minus__swing { animation: la-bell-minus-swing 1s both; }
.la-bell-minus:hover .la-bell-minus__shiver, .la-bell-minus.la-on .la-bell-minus__shiver { animation: la-bell-minus-shiver 1s linear both; }
.la-bell-minus:hover .la-bell-minus__clapper, .la-bell-minus.la-on .la-bell-minus__clapper { animation: la-bell-minus-clapper 1s linear both; }
.la-bell-minus .la-bell-minus__minus { transform-box: fill-box; transform-origin: center; }
.la-bell-minus:hover .la-bell-minus__minus, .la-bell-minus.la-on .la-bell-minus__minus { animation: la-bell-minus-minus 1s both; }
@keyframes la-bell-minus-minus {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16%, 56% { stroke-dasharray: .4 2; stroke-dashoffset: -.3; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleX(1.2); animation-timing-function: ease-in-out; }
  79% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: scaleX(.92); animation-timing-function: ease-in-out; }
  87%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-bell-minus-swing {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  19% { transform: rotate(-6deg); animation-timing-function: ease-in-out; }
  33% { transform: rotate(4.5deg); animation-timing-function: ease-in-out; }
  47% { transform: rotate(-1.6deg); animation-timing-function: ease-in-out; }
  58%, 100% { transform: none; }
}
@keyframes la-bell-minus-shiver {
  0% { transform: none; }
  33% { transform: none; }
  35.2% { transform: rotate(0.8deg); }
  37.4% { transform: rotate(-0.6deg); }
  39.6% { transform: rotate(0.4deg); }
  41.8% { transform: rotate(-0.24deg); }
  44% { transform: none; }
  100% { transform: none; }
}
@keyframes la-bell-minus-clapper {
  0% { transform: none; }
  3.5% { transform: rotate(0.86deg); }
  7% { transform: rotate(2.91deg); }
  10.5% { transform: rotate(5.02deg); }
  14% { transform: rotate(5.66deg); }
  17.5% { transform: rotate(4.81deg); }
  21% { transform: rotate(1.66deg); }
  24.5% { transform: rotate(-4.88deg); }
  28% { transform: rotate(-9.64deg); }
  31.5% { transform: rotate(-10.19deg); }
  35% { transform: rotate(-6.44deg); }
  38.5% { transform: rotate(1.35deg); }
  42% { transform: rotate(6.37deg); }
  45.5% { transform: rotate(6.87deg); }
  49% { transform: rotate(4.02deg); }
  52.5% { transform: rotate(-0.13deg); }
  56% { transform: rotate(-2.3deg); }
  59.5% { transform: rotate(-1.78deg); }
  63% { transform: rotate(-0.61deg); }
  66.5% { transform: none; }
  69%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bell-minus .la-bell-minus__swing, .la-bell-minus .la-bell-minus__shiver, .la-bell-minus .la-bell-minus__clapper, .la-bell-minus .la-bell-minus__minus { animation: none !important; } }
`

export function BellMinusIcon({ size = 24, animate, className, ...props }: BellMinusIconProps) {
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
      className={`la-bell-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bell-minus__swing">
        <g className="la-bell-minus__shiver">
          <path d="M16.243 3.757A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673A9.4 9.4 0 0 1 18.667 12" />
          <path className="la-bell-minus__minus" pathLength={1} d="M15 8h6" />
          <path className="la-bell-minus__clapper" d="M10.268 21a2 2 0 0 0 3.464 0" />
        </g>
      </g>
    </svg>
  )
}

export default BellMinusIcon
