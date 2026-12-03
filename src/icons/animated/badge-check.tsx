import type { SVGProps } from 'react'

export interface BadgeCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spun like a coin on a table: pinched and wound back, the badge is flicked into a whirl, slows, and
// starts to wobble like a settling coin, the wobble racing round faster and flatter until it clacks down
// flat with a little squash.
// The check is wiped off as it is wound up and, once the badge lies still, it is ticked back on from its
// short stroke and pops. A glint on its face rides round with the spin so the whirl reads.
const css = `
.la-badge-check .la-badge-check__wobble, .la-badge-check .la-badge-check__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-check:hover .la-badge-check__wobble, .la-badge-check.la-on .la-badge-check__wobble { animation: la-badge-check-wobble 1.2s both; }
.la-badge-check:hover .la-badge-check__spin, .la-badge-check.la-on .la-badge-check__spin { animation: la-badge-check-spin 1.2s both; }
.la-badge-check .la-badge-check__fx-shine { opacity: 0; }
.la-badge-check:hover .la-badge-check__fx-shine, .la-badge-check.la-on .la-badge-check__fx-shine { animation: la-badge-check-shine 1.2s both; }
.la-badge-check .la-badge-check__check { transform-box: fill-box; transform-origin: center; }
.la-badge-check:hover .la-badge-check__check, .la-badge-check.la-on .la-badge-check__check { animation: la-badge-check-tick 1.2s both; }
@keyframes la-badge-check-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  11.67% { transform: rotate(-30deg) scale(.93); animation-timing-function: cubic-bezier(.15, .75, .35, 1); }
  38.33% { transform: rotate(630deg) scale(1); animation-timing-function: ease-out; }
  63.33% { transform: rotate(720deg) scale(1); animation-timing-function: steps(1, end); }
  63.83%, 100% { transform: none; }
}
@keyframes la-badge-check-wobble {
  0%, 33.33% { transform: none; animation-timing-function: ease-out; }
  39.17% { transform: rotate(0deg) scaleX(0.85) rotate(0deg); animation-timing-function: linear; }
  46.33% { transform: rotate(180deg) scaleX(0.88) rotate(-180deg); animation-timing-function: linear; }
  52.5% { transform: rotate(360deg) scaleX(0.91) rotate(-360deg); animation-timing-function: linear; }
  57.5% { transform: rotate(540deg) scaleX(0.94) rotate(-540deg); animation-timing-function: linear; }
  61.5% { transform: rotate(720deg) scaleX(0.97) rotate(-720deg); animation-timing-function: linear; }
  64.5% { transform: rotate(900deg) scaleX(1) rotate(-900deg); animation-timing-function: steps(1, end); }
  65% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.5% { transform: scale(.93); animation-timing-function: ease-out; }
  72.5% { transform: scale(1.03); animation-timing-function: ease-in-out; }
  77.5% { transform: scale(.995); animation-timing-function: ease-in-out; }
  81.67%, 100% { transform: none; }
}
@keyframes la-badge-check-shine {
  0%, 4% { opacity: 0; }
  12%, 58% { opacity: 1; }
  66%, 100% { opacity: 0; }
}
@keyframes la-badge-check-tick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  10%, 68% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; transform: none; animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  84% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-out; }
  90% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scale(1.18); animation-timing-function: ease-in-out; }
  96%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-check .la-badge-check__spin, .la-badge-check .la-badge-check__wobble, .la-badge-check .la-badge-check__fx-shine, .la-badge-check .la-badge-check__check { animation: none !important; } }
`

export function BadgeCheckIcon({ size = 24, animate, className, ...props }: BadgeCheckIconProps) {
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
      className={`la-badge-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-badge-check__wobble">
        <g className="la-badge-check__spin">
          <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          <path className="la-badge-check__fx-shine" strokeWidth={1.5} d="M6.36 9.95A6 6 0 0 1 9.95 6.36" />
          <path className="la-badge-check__check" pathLength={1} d="m16 9-5.5 5.5L8 12" />
        </g>
      </g>
    </svg>
  )
}

export default BadgeCheckIcon
