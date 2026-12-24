import type { SVGProps } from 'react'

export interface InfoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Here to help: the "i" ducks down, its dot sinking onto its stem, then stands up tall and bold with its dot held
// high, and settles.
const css = `
.la-info .la-info__fx-stem { opacity: 0; }
.la-info:hover .la-info__stem, .la-info.la-on .la-info__stem { animation: la-info-stem 0.82s both; }
.la-info:hover .la-info__fx-stem, .la-info.la-on .la-info__fx-stem { animation: la-info-fx-stem 0.82s both; }
.la-info:hover .la-info__dot, .la-info.la-on .la-info__dot { animation: la-info-dot 0.82s both; }
@keyframes la-info-stem {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-info-fx-stem {
  0%, 0.12% { opacity: 1; transform: none; stroke-width: 2px; stroke-dasharray: 0.714 3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.73%, 25.61% { opacity: 1; transform: translateY(0.4px); stroke-width: 2.6px; stroke-dasharray: 0.18 3; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  45.12%, 63.41% { opacity: 1; transform: translateY(0.7px); stroke-width: 3.2px; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95.12% { opacity: 1; transform: none; stroke-width: 2px; stroke-dasharray: 0.714 3; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; stroke-width: 2px; stroke-dasharray: 0.714 3; }
}
@keyframes la-info-dot {
  0%, 0.12% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.73%, 25.61% { transform: translateY(4px); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  45.12%, 63.41% { transform: translateY(-1.5px); stroke-width: 3.6px; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95.12% { transform: none; stroke-width: 2px; }
  100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-info .la-info__stem, .la-info .la-info__fx-stem, .la-info .la-info__dot { animation: none !important; } }
`

export function InfoIcon({ size = 24, animate, className, ...props }: InfoIconProps) {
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
      className={`la-info${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <path className="la-info__stem" d="M12 16v-4" />
      <path className="la-info__fx-stem" pathLength={1} d="M12 16v-5.6" />
      <path className="la-info__dot" d="M12 8h.01" />
    </svg>
  )
}

export default InfoIcon
