import { type SVGProps, useId } from 'react'

export interface SwordIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A thrust: the sword is drawn back and driven forward along its own line, and the light runs up the blade from the
// guard to the point and off it as the sword eases home.
const css = `
.la-sword .la-sword__fx-light { opacity: 0; }
.la-sword:hover .la-sword__sword, .la-sword.la-on .la-sword__sword { animation: la-sword-sword 0.95s both; }
.la-sword:hover .la-sword__fx-light, .la-sword.la-on .la-sword__fx-light { animation: la-sword-fx-light 0.95s both; }
@keyframes la-sword-sword {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  24.21%, 29.47% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  47.37%, 56.84% { transform: translate(1.2px, -1.2px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  95.79%, 100% { transform: none; }
}
@keyframes la-sword-fx-light {
  0% { opacity: 0; stroke-dasharray: 0 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  24.21% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  49.47%, 56.84% { opacity: 1; stroke-dasharray: 1.001 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  89.47% { opacity: 1; stroke-dasharray: 0 2; stroke-dashoffset: -1.001; animation-timing-function: steps(1, end); }
  89.58%, 100% { opacity: 0; stroke-dasharray: 0 2; stroke-dashoffset: -1.001; }
}
@media (prefers-reduced-motion: reduce) { .la-sword .la-sword__sword, .la-sword .la-sword__fx-light { animation: none !important; } }
`

export function SwordIcon({ size = 24, animate, className, ...props }: SwordIconProps) {
  const id = `la-sword-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-sword${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-blade`}>
          <path d="M9.5 17.5 20.414 6.586A2 2 0 0 0 21 5.172V3h-2.172a2 2 0 0 0-1.414.586L6.5 14.5z" />
        </clipPath>
      </defs>
      <g className="la-sword__sword">
        <path d="m11 19-6-6" />
        <path d="m5 21-2-2" />
        <path d="m8 16-4 4" />
        <g clipPath={`url(#${id}-blade)`}>
          <path className="la-sword__fx-light" pathLength={1} strokeWidth={8} strokeLinecap="butt" d="M7 17 21.5 2.5" />
        </g>
        <path d="M9.5 17.5 20.414 6.586A2 2 0 0 0 21 5.172V3h-2.172a2 2 0 0 0-1.414.586L6.5 14.5" />
      </g>
    </svg>
  )
}

export default SwordIcon
