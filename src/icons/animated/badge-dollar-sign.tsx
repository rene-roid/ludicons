import type { SVGProps } from 'react'

export interface BadgeDollarSignIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spun like a coin on a table: pinched and wound back, the badge is flicked into a whirl, slows, and
// starts to wobble like a settling coin, the wobble racing round faster and flatter until it clacks down
// flat with a little squash.
// Once the badge lies still, the S is a spring threaded on the bar: it is squashed down, boings up
// past its height and wobbles to rest.
const css = `
.la-badge-dollar-sign .la-badge-dollar-sign__wobble, .la-badge-dollar-sign .la-badge-dollar-sign__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-dollar-sign:hover .la-badge-dollar-sign__wobble, .la-badge-dollar-sign.la-on .la-badge-dollar-sign__wobble { animation: la-badge-dollar-sign-wobble 1.2s both; }
.la-badge-dollar-sign:hover .la-badge-dollar-sign__spin, .la-badge-dollar-sign.la-on .la-badge-dollar-sign__spin { animation: la-badge-dollar-sign-spin 1.2s both; }
.la-badge-dollar-sign .la-badge-dollar-sign__s { transform-box: fill-box; transform-origin: 50% 100%; }
.la-badge-dollar-sign:hover .la-badge-dollar-sign__s, .la-badge-dollar-sign.la-on .la-badge-dollar-sign__s { animation: la-badge-dollar-sign-boing 1.2s both; }
@keyframes la-badge-dollar-sign-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  11.67% { transform: rotate(-30deg) scale(.93); animation-timing-function: cubic-bezier(.15, .75, .35, 1); }
  38.33% { transform: rotate(630deg) scale(1); animation-timing-function: ease-out; }
  63.33% { transform: rotate(720deg) scale(1); animation-timing-function: steps(1, end); }
  63.83%, 100% { transform: none; }
}
@keyframes la-badge-dollar-sign-wobble {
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
@keyframes la-badge-dollar-sign-boing {
  0%, 66% { transform: none; animation-timing-function: ease-in-out; }
  74% { transform: scale(1.12, .74); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  81% { transform: scale(.92, 1.16); animation-timing-function: ease-in-out; }
  88% { transform: scale(1.05, .93); animation-timing-function: ease-in-out; }
  94% { transform: scale(.98, 1.03); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-dollar-sign .la-badge-dollar-sign__spin, .la-badge-dollar-sign .la-badge-dollar-sign__wobble, .la-badge-dollar-sign .la-badge-dollar-sign__s { animation: none !important; } }
`

export function BadgeDollarSignIcon({ size = 24, animate, className, ...props }: BadgeDollarSignIconProps) {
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
      className={`la-badge-dollar-sign${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-badge-dollar-sign__wobble">
        <g className="la-badge-dollar-sign__spin">
          <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          <path className="la-badge-dollar-sign__s" d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
          <path d="M12 18V6" />
        </g>
      </g>
    </svg>
  )
}

export default BadgeDollarSignIcon
