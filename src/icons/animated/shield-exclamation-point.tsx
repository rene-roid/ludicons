import { type SVGProps } from 'react'

export interface ShieldExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Alert: the stroke of the ! is raised and struck down on its dot, and under the blow the rim of the shield firms up, then
// softens to its normal weight again.
const css = `
.la-shield-exclamation-point:hover .la-shield-exclamation-point__stem, .la-shield-exclamation-point.la-on .la-shield-exclamation-point__stem { animation: la-shield-exclamation-point-stem 0.95s both; }
.la-shield-exclamation-point:hover .la-shield-exclamation-point__all, .la-shield-exclamation-point.la-on .la-shield-exclamation-point__all { animation: la-shield-exclamation-point-all 0.95s both; }
.la-shield-exclamation-point:hover .la-shield-exclamation-point__rim, .la-shield-exclamation-point.la-on .la-shield-exclamation-point__rim { animation: la-shield-exclamation-point-rim 0.95s both; }
@keyframes la-shield-exclamation-point-stem {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  24%, 28% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  38%, 48% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-shield-exclamation-point-all {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  42% { transform: translateY(.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-shield-exclamation-point-rim {
  0%, 35% { stroke-width: 2; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  46%, 58% { stroke-width: 3; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96%, 100% { stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-exclamation-point .la-shield-exclamation-point__stem, .la-shield-exclamation-point .la-shield-exclamation-point__all, .la-shield-exclamation-point .la-shield-exclamation-point__rim { animation: none !important; } }
`

export function ShieldExclamationPointIcon({ size = 24, animate, className, ...props }: ShieldExclamationPointIconProps) {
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
      className={`la-shield-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-shield-exclamation-point__all">
        <path className="la-shield-exclamation-point__rim" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path className="la-shield-exclamation-point__stem" d="M12 8v4" />
        <path d="M12 16h.01" />
      </g>
    </svg>
  )
}

export default ShieldExclamationPointIcon
