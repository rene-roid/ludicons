import type { SVGProps } from 'react'

export interface BadgeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spun like a coin on a table: pinched and wound back, the badge is flicked into a whirl, slows, and
// starts to wobble like a settling coin, the wobble racing round faster and flatter until it clacks down
// flat with a little squash.
// A glint on its face rides round with the spin so the whirl reads.
const css = `
.la-badge .la-badge__wobble, .la-badge .la-badge__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge:hover .la-badge__wobble, .la-badge.la-on .la-badge__wobble { animation: la-badge-wobble 1.0s both; }
.la-badge:hover .la-badge__spin, .la-badge.la-on .la-badge__spin { animation: la-badge-spin 1.0s both; }
.la-badge .la-badge__fx-shine { opacity: 0; }
.la-badge:hover .la-badge__fx-shine, .la-badge.la-on .la-badge__fx-shine { animation: la-badge-shine 1.0s both; }
@keyframes la-badge-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: rotate(-30deg) scale(.93); animation-timing-function: cubic-bezier(.15, .75, .35, 1); }
  46% { transform: rotate(630deg) scale(1); animation-timing-function: ease-out; }
  76% { transform: rotate(720deg) scale(1); animation-timing-function: steps(1, end); }
  76.6%, 100% { transform: none; }
}
@keyframes la-badge-wobble {
  0%, 40% { transform: none; animation-timing-function: ease-out; }
  47% { transform: rotate(0deg) scaleX(0.85) rotate(0deg); animation-timing-function: linear; }
  55.6% { transform: rotate(180deg) scaleX(0.88) rotate(-180deg); animation-timing-function: linear; }
  63% { transform: rotate(360deg) scaleX(0.91) rotate(-360deg); animation-timing-function: linear; }
  69% { transform: rotate(540deg) scaleX(0.94) rotate(-540deg); animation-timing-function: linear; }
  73.8% { transform: rotate(720deg) scaleX(0.97) rotate(-720deg); animation-timing-function: linear; }
  77.4% { transform: rotate(900deg) scaleX(1) rotate(-900deg); animation-timing-function: steps(1, end); }
  78% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81% { transform: scale(.93); animation-timing-function: ease-out; }
  87% { transform: scale(1.03); animation-timing-function: ease-in-out; }
  93% { transform: scale(.995); animation-timing-function: ease-in-out; }
  98%, 100% { transform: none; }
}
@keyframes la-badge-shine {
  0%, 4% { opacity: 0; }
  12%, 58% { opacity: 1; }
  66%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-badge .la-badge__spin, .la-badge .la-badge__wobble, .la-badge .la-badge__fx-shine { animation: none !important; } }
`

export function BadgeIcon({ size = 24, animate, className, ...props }: BadgeIconProps) {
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
      className={`la-badge${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-badge__wobble">
        <g className="la-badge__spin">
          <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          <path className="la-badge__fx-shine" strokeWidth={1.5} d="M6.36 9.95A6 6 0 0 1 9.95 6.36" />
        </g>
      </g>
    </svg>
  )
}

export default BadgeIcon
