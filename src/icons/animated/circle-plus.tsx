import type { SVGProps } from 'react'

export interface CirclePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Press the sign in place, then let it spring back inside the ring.
const css = `
.la-circle-plus .la-circle-plus__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-plus:hover .la-circle-plus__sign, .la-circle-plus.la-on .la-circle-plus__sign { animation: la-circle-plus-press .56s ease-in-out both; }
@keyframes la-circle-plus-press {
  0%, 100% { transform: none; }
  30% { transform: scale(.64); }
  58% { transform: scale(1.34); }
}
@media (prefers-reduced-motion: reduce) { .la-circle-plus .la-circle-plus__sign { animation: none !important; } }
`

export function CirclePlusIcon({ size = 24, animate, className, ...props }: CirclePlusIconProps) {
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
      className={`la-circle-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <path className="la-circle-plus__sign" d="M8 12h8" />
      <path className="la-circle-plus__sign" d="M12 8v8" />
    </svg>
  )
}

export default CirclePlusIcon
