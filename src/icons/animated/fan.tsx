import { type SVGProps } from 'react'

export interface FanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: the blades draw back a touch, whirl up to speed through one full turn and run down again.
const css = `
.la-fan .la-fan__blades { transform-box: view-box; transform-origin: 12px 12px; }
.la-fan:hover .la-fan__blades, .la-fan.la-on .la-fan__blades { animation: la-fan-blades 1.15s both; }
@keyframes la-fan-blades {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.3% { transform: rotate(-18deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  98.26%, 99.91% { transform: rotate(360deg); animation-timing-function: steps(1, start); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-fan .la-fan__blades { animation: none !important; } }
`

export function FanIcon({ size = 24, animate, className, ...props }: FanIconProps) {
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
      className={`la-fan${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-fan__blades" d="M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618z" />
      <path d="M12 12v.01" />
    </svg>
  )
}

export default FanIcon
