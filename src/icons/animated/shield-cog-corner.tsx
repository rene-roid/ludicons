import type { SVGProps } from 'react'

export interface ShieldCogCornerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The cog is the shield's winch: it turns and reels the rim in over the top, then spins back and pays it out again all
// the way round.
const css = `
.la-shield-cog-corner .la-shield-cog-corner__cog { transform-box: view-box; transform-origin: 17.695px 17.695px; }
.la-shield-cog-corner:hover .la-shield-cog-corner__rim, .la-shield-cog-corner.la-on .la-shield-cog-corner__rim { animation: la-shield-cog-corner-rim 1.1s both; }
.la-shield-cog-corner:hover .la-shield-cog-corner__cog, .la-shield-cog-corner.la-on .la-shield-cog-corner__cog { animation: la-shield-cog-corner-cog 1.1s both; }
@keyframes la-shield-cog-corner-rim {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  42%, 48% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.74; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  80%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-shield-cog-corner-cog {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  42%, 48% { transform: rotate(200deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-cog-corner .la-shield-cog-corner__rim, .la-shield-cog-corner .la-shield-cog-corner__cog { animation: none !important; } }
`

export function ShieldCogCornerIcon({ size = 24, animate, className, ...props }: ShieldCogCornerIconProps) {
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
      className={`la-shield-cog-corner${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-shield-cog-corner__rim" d="M11 22c-3.806-1.45-7-3.966-7-9V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v4" pathLength={1} />
      <g className="la-shield-cog-corner__cog">
        <path d="M14.923 16.547 14 16.164" />
        <path d="m14.923 18.843-.923.383" />
        <path d="M16.547 14.923 16.164 14" />
        <path d="m16.547 20.467-.383.924" />
        <path d="m18.843 14.923.383-.923" />
        <path d="m19.225 21.391-.382-.924" />
        <path d="m20.467 16.547.923-.383" />
        <path d="m20.467 18.843.923.383" />
        <circle cx="17.695" cy="17.695" r="3" />
      </g>
    </svg>
  )
}

export default ShieldCogCornerIcon
