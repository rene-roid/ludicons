import type { SVGProps } from 'react'

export interface Disc3IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The disc is flicked and spins: its two shine marks wind back, whirl round twice and glide to a stop where they started.
const css = `
.la-disc-3 .la-disc-3__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-disc-3:hover .la-disc-3__spin, .la-disc-3.la-on .la-disc-3__spin { animation: la-disc-3-whirl 1.15s both; }
@keyframes la-disc-3-whirl {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20%, 23% { transform: rotate(-50deg); animation-timing-function: cubic-bezier(.4,0,.25,1); }
  99.9% { transform: rotate(720deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-disc-3 .la-disc-3__spin { animation: none !important; } }
`

export function Disc3Icon({ size = 24, animate, className, ...props }: Disc3IconProps) {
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
      className={`la-disc-3${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="2" />
      <g className="la-disc-3__spin">
        <path d="M6 12c0-1.7.7-3.2 1.8-4.2" />
        <path d="M18 12c0 1.7-.7 3.2-1.8 4.2" />
      </g>
    </svg>
  )
}

export default Disc3Icon
