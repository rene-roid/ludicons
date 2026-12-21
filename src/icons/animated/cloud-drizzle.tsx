import type { SVGProps } from 'react'

export interface CloudDrizzleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It drizzles: the drops stream down two places, the shower picking up and easing off quickly, all three columns together so
// the middle column stays staggered against the outer ones (staggering the columns in time lined them up into a
// grid of dots). Each
// column is drawn as one dashed __fx line from just under the cloud's outline to the foot of the column, its 1u
// dashes 5u apart lined up exactly on Lucide's drops, so at rest it is identical; the dashes run down the line, a new
// drop growing out of its top end and the lowest shrinking away into its bottom end. Nothing fades: half-grey drops
// read as smudges at 24px, and stretched streaks lined the columns up into rain bars.
const css = `
.la-cloud-drizzle .la-cloud-drizzle__fx-col-l, .la-cloud-drizzle .la-cloud-drizzle__fx-col-m, .la-cloud-drizzle .la-cloud-drizzle__fx-col-r { opacity: 0; }
.la-cloud-drizzle:hover .la-cloud-drizzle__drops-l, .la-cloud-drizzle.la-on .la-cloud-drizzle__drops-l { animation: la-cloud-drizzle-hide .8s steps(1, end) both; }
.la-cloud-drizzle:hover .la-cloud-drizzle__fx-col-l, .la-cloud-drizzle.la-on .la-cloud-drizzle__fx-col-l { animation: la-cloud-drizzle-fall-l .8s cubic-bezier(.4, 0, .7, 1) both; }
.la-cloud-drizzle:hover .la-cloud-drizzle__drops-m, .la-cloud-drizzle.la-on .la-cloud-drizzle__drops-m { animation: la-cloud-drizzle-hide .8s steps(1, end) both; }
.la-cloud-drizzle:hover .la-cloud-drizzle__fx-col-m, .la-cloud-drizzle.la-on .la-cloud-drizzle__fx-col-m { animation: la-cloud-drizzle-fall-m .8s cubic-bezier(.4, 0, .7, 1) both; }
.la-cloud-drizzle:hover .la-cloud-drizzle__drops-r, .la-cloud-drizzle.la-on .la-cloud-drizzle__drops-r { animation: la-cloud-drizzle-hide .8s steps(1, end) both; }
.la-cloud-drizzle:hover .la-cloud-drizzle__fx-col-r, .la-cloud-drizzle.la-on .la-cloud-drizzle__fx-col-r { animation: la-cloud-drizzle-fall-r .8s cubic-bezier(.4, 0, .7, 1) both; }
@keyframes la-cloud-drizzle-hide {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-cloud-drizzle-fall-l {
  0% { opacity: 1; stroke-dasharray: 1 4; stroke-dashoffset: 2; }
  99.9% { opacity: 1; stroke-dasharray: 1 4; stroke-dashoffset: -8; }
  100% { opacity: 0; stroke-dasharray: 1 4; stroke-dashoffset: -8; }
}
@keyframes la-cloud-drizzle-fall-m {
  0% { opacity: 1; stroke-dasharray: 1 4; stroke-dashoffset: 1.5; }
  99.9% { opacity: 1; stroke-dasharray: 1 4; stroke-dashoffset: -8.5; }
  100% { opacity: 0; stroke-dasharray: 1 4; stroke-dashoffset: -8.5; }
}
@keyframes la-cloud-drizzle-fall-r {
  0% { opacity: 1; stroke-dasharray: 1 4; stroke-dashoffset: 2; }
  99.9% { opacity: 1; stroke-dasharray: 1 4; stroke-dashoffset: -8; }
  100% { opacity: 0; stroke-dasharray: 1 4; stroke-dashoffset: -8; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-drizzle .la-cloud-drizzle__drops-l, .la-cloud-drizzle .la-cloud-drizzle__fx-col-l, .la-cloud-drizzle .la-cloud-drizzle__drops-m, .la-cloud-drizzle .la-cloud-drizzle__fx-col-m, .la-cloud-drizzle .la-cloud-drizzle__drops-r, .la-cloud-drizzle .la-cloud-drizzle__fx-col-r { animation: none !important; } }
`

export function CloudDrizzleIcon({ size = 24, animate, className, ...props }: CloudDrizzleIconProps) {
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
      className={`la-cloud-drizzle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <g className="la-cloud-drizzle__drops-l">
        <path d="M8 19v1" />
        <path d="M8 14v1" />
      </g>
      <g className="la-cloud-drizzle__drops-r">
        <path d="M16 19v1" />
        <path d="M16 14v1" />
      </g>
      <g className="la-cloud-drizzle__drops-m">
        <path d="M12 21v1" />
        <path d="M12 16v1" />
      </g>
      {/* each column of rain as one dashed line: the dashes are the drops, so they fall without fading */}
      <path className="la-cloud-drizzle__fx-col-l" d="M8 11v11" />
      <path className="la-cloud-drizzle__fx-col-m" d="M12 12.5v9.5" />
      <path className="la-cloud-drizzle__fx-col-r" d="M16 11v11" />
    </svg>
  )
}

export default CloudDrizzleIcon
