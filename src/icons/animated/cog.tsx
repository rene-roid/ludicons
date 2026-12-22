import type { SVGProps } from 'react'

export interface CogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cranked: the cog is wound back against its turn, then whirled clockwise through a turn and a third, accelerating
// and then braking smoothly to a stop. Its three long spokes make the turn visible (the twelve teeth alone look the
// same at every step), and the cog is 120-degree symmetric, so the final angle, 480 degrees, is identical to rest and
// steps back to none on the last frame. Slow enough to follow: the peak is about 25 degrees a frame.
const css = `
.la-cog .la-cog__wheel { transform-box: view-box; transform-origin: 12px 12px; }
.la-cog:hover .la-cog__wheel, .la-cog.la-on .la-cog__wheel { animation: la-cog-crank 1.2s both; }
@keyframes la-cog-crank {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: rotate(-30deg); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  86% { transform: rotate(480deg); animation-timing-function: steps(1, end); }
  86.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cog .la-cog__wheel { animation: none !important; } }
`

export function CogIcon({ size = 24, animate, className, ...props }: CogIconProps) {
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
      className={`la-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-cog__wheel">
        <path d="M11 10.27 7 3.34" />
        <path d="m11 13.73-4 6.93" />
        <path d="M12 22v-2" />
        <path d="M12 2v2" />
        <path d="M14 12h8" />
        <path d="m17 20.66-1-1.73" />
        <path d="m17 3.34-1 1.73" />
        <path d="M2 12h2" />
        <path d="m20.66 17-1.73-1" />
        <path d="m20.66 7-1.73 1" />
        <path d="m3.34 17 1.73-1" />
        <path d="m3.34 7 1.73 1" />
        <circle cx="12" cy="12" r="2" />
        <circle cx="12" cy="12" r="8" />
      </g>
    </svg>
  )
}

export default CogIcon
