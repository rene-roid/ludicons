import type { SVGProps } from 'react'

export interface BadgeEuroIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spun like a coin on a table: pinched and wound back, the badge is flicked into a whirl, slows, and
// starts to wobble like a settling coin, the wobble racing round faster and flatter until it clacks down
// flat with a little squash.
// Once the badge lies still, the C of the euro rolls a full turn round the end of its bar like a wheel,
// overshoots, rocks back and settles.
const css = `
.la-badge-euro .la-badge-euro__wobble, .la-badge-euro .la-badge-euro__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-euro:hover .la-badge-euro__wobble, .la-badge-euro.la-on .la-badge-euro__wobble { animation: la-badge-euro-wobble 1.2s both; }
.la-badge-euro:hover .la-badge-euro__spin, .la-badge-euro.la-on .la-badge-euro__spin { animation: la-badge-euro-spin 1.2s both; }
.la-badge-euro .la-badge-euro__c { transform-box: view-box; transform-origin: 11.96px 12px; }
.la-badge-euro:hover .la-badge-euro__c, .la-badge-euro.la-on .la-badge-euro__c { animation: la-badge-euro-roll 1.2s both; }
@keyframes la-badge-euro-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  11.67% { transform: rotate(-30deg) scale(.93); animation-timing-function: cubic-bezier(.15, .75, .35, 1); }
  38.33% { transform: rotate(630deg) scale(1); animation-timing-function: ease-out; }
  63.33% { transform: rotate(720deg) scale(1); animation-timing-function: steps(1, end); }
  63.83%, 100% { transform: none; }
}
@keyframes la-badge-euro-wobble {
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
@keyframes la-badge-euro-roll {
  0%, 64% { transform: rotate(0deg); animation-timing-function: ease-in-out; }
  68% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  85% { transform: rotate(-380deg); animation-timing-function: ease-in-out; }
  92% { transform: rotate(-355deg); animation-timing-function: ease-in-out; }
  97% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  98%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-euro .la-badge-euro__spin, .la-badge-euro .la-badge-euro__wobble, .la-badge-euro .la-badge-euro__c { animation: none !important; } }
`

export function BadgeEuroIcon({ size = 24, animate, className, ...props }: BadgeEuroIconProps) {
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
      className={`la-badge-euro${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-badge-euro__wobble">
        <g className="la-badge-euro__spin">
          <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          <path d="M7 12h5" />
          <path className="la-badge-euro__c" d="M15 9.4a4 4 0 1 0 0 5.2" />
        </g>
      </g>
    </svg>
  )
}

export default BadgeEuroIcon
