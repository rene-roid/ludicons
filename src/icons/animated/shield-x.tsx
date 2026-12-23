import type { SVGProps } from 'react'

export interface ShieldXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The shield leans back and the X lifts off it, tilted; as the shield bashes forward the X is stamped back on.
const css = `
.la-shield-x .la-shield-x__guard { transform-box: view-box; transform-origin: 12px 22px; }
.la-shield-x .la-shield-x__x { transform-box: fill-box; transform-origin: center; }
.la-shield-x:hover .la-shield-x__guard, .la-shield-x.la-on .la-shield-x__guard { animation: la-shield-x-guard 1s both; }
.la-shield-x:hover .la-shield-x__x, .la-shield-x.la-on .la-shield-x__x { animation: la-shield-x-stamp 1s both; }
@keyframes la-shield-x-guard {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 58% { transform: translateX(1.5px) rotate(3deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-shield-x-stamp {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: translateY(-3px) rotate(28deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-x .la-shield-x__guard, .la-shield-x .la-shield-x__x { animation: none !important; } }
`

export function ShieldXIcon({ size = 24, animate, className, ...props }: ShieldXIconProps) {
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
      className={`la-shield-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-shield-x__guard">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <g className="la-shield-x__x">
          <path d="m14.5 9.5-5 5" />
          <path d="m9.5 9.5 5 5" />
        </g>
      </g>
    </svg>
  )
}

export default ShieldXIcon
