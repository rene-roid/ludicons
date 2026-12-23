import type { SVGProps } from 'react'

export interface ShieldHouseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A ball flies at the house: the house cowers as the shield leans back, then the shield swings over it, bats the
// ball away and the house stands tall again.
const css = `
.la-shield-house { overflow: visible; }
.la-shield-house .la-shield-house__guard { transform-box: view-box; transform-origin: 12px 22px; }
.la-shield-house .la-shield-house__house { transform-box: view-box; transform-origin: 14px 23px; }
.la-shield-house .la-shield-house__fx-ball { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-shield-house:hover .la-shield-house__guard, .la-shield-house.la-on .la-shield-house__guard { animation: la-shield-house-guard 1s both; }
.la-shield-house:hover .la-shield-house__house, .la-shield-house.la-on .la-shield-house__house { animation: la-shield-house-cower 1s both; }
.la-shield-house:hover .la-shield-house__fx-ball, .la-shield-house.la-on .la-shield-house__fx-ball { animation: la-shield-house-parry 1s both; }
@keyframes la-shield-house-guard {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 58% { transform: rotate(3deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-shield-house-cower {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30%, 46% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-shield-house-parry {
  0%, 11.9% { opacity: 0; transform: translate(31px, -5px) scale(.6); animation-timing-function: cubic-bezier(.4, .3, .9, .8); }
  12% { opacity: 1; transform: translate(31px, -5px) scale(.6); animation-timing-function: cubic-bezier(.4, .3, .9, .8); }
  46% { opacity: 1; transform: translate(24.2px, 8px); animation-timing-function: cubic-bezier(.2, .6, .5, 1); }
  68% { opacity: 1; transform: translate(33px, 1px) scale(.6); }
  68.1%, 100% { opacity: 0; transform: translate(33px, 1px) scale(.6); }
}
@media (prefers-reduced-motion: reduce) { .la-shield-house .la-shield-house__guard, .la-shield-house .la-shield-house__house, .la-shield-house .la-shield-house__fx-ball { animation: none !important; } }
`

export function ShieldHouseIcon({ size = 24, animate, className, ...props }: ShieldHouseIconProps) {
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
      className={`la-shield-house${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-shield-house__guard" d="M20 10.418V6a1 1 0 0 0-1-1c-2 0-4.49-1.19-6.24-2.72a1.17 1.17 0 0 0-1.52 0C9.5 3.8 7 5 5 5a1 1 0 0 0-1 1v7c0 4.602 2.67 7.1 6.037 8.603" />
      <g className="la-shield-house__house">
        <path d="M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z" />
        <path d="M18 22v-3" />
      </g>
      <circle className="la-shield-house__fx-ball" r="2.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default ShieldHouseIcon
