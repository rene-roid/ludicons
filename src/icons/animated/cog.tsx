import { type SVGProps } from 'react'

export interface CogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Adjusting a setting: the cog winds back a little and then ratchets round in four hard clicks, one tooth at a
// time. Four teeth make a third of a turn, where it looks just as it did.
const css = `
.la-cog .la-cog__cog { transform-box: view-box; transform-origin: 12px 12px; }
.la-cog:hover .la-cog__cog, .la-cog.la-on .la-cog__cog { animation: la-cog-turn 0.86s both; }
@keyframes la-cog-turn {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.47% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  29.07% { transform: rotate(30deg); animation-timing-function: linear; }
  33.72% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  48.84% { transform: rotate(60deg); animation-timing-function: linear; }
  53.49% { transform: rotate(60deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  68.6% { transform: rotate(90deg); animation-timing-function: linear; }
  73.26% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  95.35% { transform: rotate(120deg); animation-timing-function: steps(1, end); }
  95.93%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cog .la-cog__cog { animation: none !important; } }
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
      <g className="la-cog__cog">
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
