import type { SVGProps } from 'react'

export interface ShieldCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A loose wheel: as the shield leans back the cog rolls downhill against the low wall, then the bash sends it rolling
// across and it bangs into the far wall, driving the shield forward.
const css = `
.la-shield-cog .la-shield-cog__guard { transform-box: view-box; transform-origin: 12px 22px; }
.la-shield-cog .la-shield-cog__cog { transform-box: view-box; transform-origin: 12.077px 11.695px; }
.la-shield-cog:hover .la-shield-cog__guard, .la-shield-cog.la-on .la-shield-cog__guard { animation: la-shield-cog-guard 1s both; }
.la-shield-cog:hover .la-shield-cog__cog, .la-shield-cog.la-on .la-shield-cog__cog { animation: la-shield-cog-roll 1s both; }
@keyframes la-shield-cog-guard {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 58% { transform: translateX(1.5px) rotate(3deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-shield-cog-roll {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: translateX(-1.7px) rotate(-90deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 58% { transform: translateX(1.6px) rotate(80deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-cog .la-shield-cog__guard, .la-shield-cog .la-shield-cog__cog { animation: none !important; } }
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
      <g className="la-shield-cog__guard">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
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
      </g>
    </svg>
  )
}

export default ShieldCogIcon
