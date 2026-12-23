import type { SVGProps } from 'react'

export interface ShieldExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Red alert: the stroke of the ! pounds down on its dot like a hammer, twice, and every blow sends an alarm wave out of
// both sides of the shield.
const css = `
.la-shield-exclamation-point { overflow: visible; }
.la-shield-exclamation-point .la-shield-exclamation-point__fx-left { opacity: 0; }
.la-shield-exclamation-point .la-shield-exclamation-point__fx-right { opacity: 0; }
.la-shield-exclamation-point:hover .la-shield-exclamation-point__stem, .la-shield-exclamation-point.la-on .la-shield-exclamation-point__stem { animation: la-shield-exclamation-point-stem 1.1s both; }
.la-shield-exclamation-point:hover .la-shield-exclamation-point__all, .la-shield-exclamation-point.la-on .la-shield-exclamation-point__all { animation: la-shield-exclamation-point-all 1.1s both; }
.la-shield-exclamation-point:hover .la-shield-exclamation-point__fx-left, .la-shield-exclamation-point.la-on .la-shield-exclamation-point__fx-left { animation: la-shield-exclamation-point-fx-left 1.1s both; }
.la-shield-exclamation-point:hover .la-shield-exclamation-point__fx-right, .la-shield-exclamation-point.la-on .la-shield-exclamation-point__fx-right { animation: la-shield-exclamation-point-fx-right 1.1s both; }
@keyframes la-shield-exclamation-point-stem {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  18%, 21% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30%, 36% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  49%, 51% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 68% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-shield-exclamation-point-all {
  0% { transform: none; animation-timing-function: steps(1, end); }
  30% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  46% { transform: none; animation-timing-function: steps(1, end); }
  60% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  78%, 100% { transform: none; }
}
@keyframes la-shield-exclamation-point-fx-left {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  30% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { opacity: 1; transform: translateX(-3.5px); animation-timing-function: steps(1, end); }
  48.1% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  60% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { opacity: 1; transform: translateX(-3.5px); animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; transform: translateX(-3.5px); }
}
@keyframes la-shield-exclamation-point-fx-right {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  30% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { opacity: 1; transform: translateX(3.5px); animation-timing-function: steps(1, end); }
  48.1% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  60% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { opacity: 1; transform: translateX(3.5px); animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; transform: translateX(3.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-shield-exclamation-point .la-shield-exclamation-point__stem, .la-shield-exclamation-point .la-shield-exclamation-point__all, .la-shield-exclamation-point .la-shield-exclamation-point__fx-left, .la-shield-exclamation-point .la-shield-exclamation-point__fx-right { animation: none !important; } }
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
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path className="la-shield-exclamation-point__stem" d="M12 8v4" />
        <path d="M12 16h.01" />
      </g>
      <path className="la-shield-exclamation-point__fx-left" d="M.6 6.5a9 9 0 0 0 0 9" />
      <path className="la-shield-exclamation-point__fx-right" d="M23.4 6.5a9 9 0 0 1 0 9" />
    </svg>
  )
}

export default ShieldExclamationPointIcon
