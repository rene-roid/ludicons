import type { SVGProps } from 'react'

export interface ShieldCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The cog drives the defences: the rim breaks into armour links that chase round the shield like a chain on the turning
// cog, then close up again.
const css = `
.la-shield-cog .la-shield-cog__cog { transform-box: view-box; transform-origin: 12.077px 11.695px; }
.la-shield-cog:hover .la-shield-cog__rim, .la-shield-cog.la-on .la-shield-cog__rim { animation: la-shield-cog-rim 1.15s both; }
.la-shield-cog:hover .la-shield-cog__cog, .la-shield-cog.la-on .la-shield-cog__cog { animation: la-shield-cog-cog 1.15s both; }
@keyframes la-shield-cog-rim {
  0% { stroke-dasharray: 10 0; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  14% { stroke-dasharray: 5.2 4.8; stroke-dashoffset: -2.4; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  80% { stroke-dasharray: 5.2 4.8; stroke-dashoffset: -22.4; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  93% { stroke-dasharray: 10 0; stroke-dashoffset: -20; animation-timing-function: steps(1, end); }
  93.1%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-shield-cog-cog {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  81% { transform: rotate(270deg); animation-timing-function: steps(1, end); }
  81.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-cog .la-shield-cog__rim, .la-shield-cog .la-shield-cog__cog { animation: none !important; } }
`

export function ShieldCogIcon({ size = 24, animate, className, ...props }: ShieldCogIconProps) {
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
      className={`la-shield-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-shield-cog__rim" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" pathLength={60} />
      <g className="la-shield-cog__cog">
        <path d="m10.929 14.467-.383.924" />
        <path d="M10.929 8.923 10.546 8" />
        <path d="M13.225 8.923 13.608 8" />
        <path d="m13.607 15.391-.382-.924" />
        <path d="m14.849 10.547.923-.383" />
        <path d="m14.849 12.843.923.383" />
        <path d="m9.305 10.547-.923-.383" />
        <path d="m9.305 12.843-.923.383" />
        <circle cx="12.077" cy="11.695" r="3" />
      </g>
    </svg>
  )
}

export default ShieldCogIcon
