import type { SVGProps } from 'react'

export interface ShieldIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Parry: the shield leans back as a ball flies in, then bashes forward and knocks the ball right back out.
const css = `
.la-shield { overflow: visible; }
.la-shield .la-shield__guard { transform-box: view-box; transform-origin: 12px 22px; }
.la-shield .la-shield__fx-ball { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-shield:hover .la-shield__guard, .la-shield.la-on .la-shield__guard { animation: la-shield-guard 1s both; }
.la-shield:hover .la-shield__fx-ball, .la-shield.la-on .la-shield__fx-ball { animation: la-shield-parry 1s both; }
@keyframes la-shield-guard {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 58% { transform: translateX(1.5px) rotate(3deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-shield-parry {
  0%, 11.9% { opacity: 0; transform: translate(31px, -5px) scale(.6); animation-timing-function: cubic-bezier(.4, .3, .9, .8); }
  12% { opacity: 1; transform: translate(31px, -5px) scale(.6); animation-timing-function: cubic-bezier(.4, .3, .9, .8); }
  46% { opacity: 1; transform: translate(24.2px, 8px); animation-timing-function: cubic-bezier(.2, .6, .5, 1); }
  68% { opacity: 1; transform: translate(33px, 1px) scale(.6); }
  68.1%, 100% { opacity: 0; transform: translate(33px, 1px) scale(.6); }
}
@media (prefers-reduced-motion: reduce) { .la-shield .la-shield__guard, .la-shield .la-shield__fx-ball { animation: none !important; } }
`

export function ShieldIcon({ size = 24, animate, className, ...props }: ShieldIconProps) {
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
      className={`la-shield${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-shield__guard" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <circle className="la-shield__fx-ball" r="2.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default ShieldIcon
