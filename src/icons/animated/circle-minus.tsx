import type { SVGProps } from 'react'

export interface CircleMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Press the sign in place, then let it spring back inside the ring.
const css = `
.la-circle-minus .la-circle-minus__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-minus:hover .la-circle-minus__sign, .la-circle-minus.la-on .la-circle-minus__sign { animation: la-circle-minus-press .56s ease-in-out both; }
@keyframes la-circle-minus-press {
  0%, 100% { transform: none; }
  30% { transform: scaleX(.64); }
  58% { transform: scaleX(1.34); }
}
@media (prefers-reduced-motion: reduce) { .la-circle-minus .la-circle-minus__sign { animation: none !important; } }
`

export function CircleMinusIcon({ size = 24, animate, className, ...props }: CircleMinusIconProps) {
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
      className={`la-circle-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <path className="la-circle-minus__sign" d="M8 12h8" />
    </svg>
  )
}

export default CircleMinusIcon
