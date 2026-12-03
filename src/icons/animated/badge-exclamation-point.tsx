import type { SVGProps } from 'react'

export interface BadgeExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spun like a coin on a table: pinched and wound back, the badge is flicked into a whirl, slows, and
// starts to wobble like a settling coin, the wobble racing round faster and flatter until it clacks down
// flat with a little squash.
// Once the badge lies still, the exclamation mark is startled: the stroke crouches, leaps up stretched
// and lands, and the dot bounces up after it a beat later.
const css = `
.la-badge-exclamation-point .la-badge-exclamation-point__wobble, .la-badge-exclamation-point .la-badge-exclamation-point__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-exclamation-point:hover .la-badge-exclamation-point__wobble, .la-badge-exclamation-point.la-on .la-badge-exclamation-point__wobble { animation: la-badge-exclamation-point-wobble 1.2s both; }
.la-badge-exclamation-point:hover .la-badge-exclamation-point__spin, .la-badge-exclamation-point.la-on .la-badge-exclamation-point__spin { animation: la-badge-exclamation-point-spin 1.2s both; }
.la-badge-exclamation-point .la-badge-exclamation-point__stroke, .la-badge-exclamation-point .la-badge-exclamation-point__dot { transform-box: fill-box; transform-origin: 50% 100%; }
.la-badge-exclamation-point:hover .la-badge-exclamation-point__stroke, .la-badge-exclamation-point.la-on .la-badge-exclamation-point__stroke { animation: la-badge-exclamation-point-leap 1.2s both; }
.la-badge-exclamation-point:hover .la-badge-exclamation-point__dot, .la-badge-exclamation-point.la-on .la-badge-exclamation-point__dot { animation: la-badge-exclamation-point-hop 1.2s both; }
@keyframes la-badge-exclamation-point-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  11.67% { transform: rotate(-30deg) scale(.93); animation-timing-function: cubic-bezier(.15, .75, .35, 1); }
  38.33% { transform: rotate(630deg) scale(1); animation-timing-function: ease-out; }
  63.33% { transform: rotate(720deg) scale(1); animation-timing-function: steps(1, end); }
  63.83%, 100% { transform: none; }
}
@keyframes la-badge-exclamation-point-wobble {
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
@keyframes la-badge-exclamation-point-leap {
  0%, 66% { transform: none; animation-timing-function: ease-in-out; }
  71% { transform: scaleY(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79% { transform: translateY(-2.6px) scaleY(1.25); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87% { transform: scaleY(.85); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@keyframes la-badge-exclamation-point-hop {
  0%, 72% { transform: none; animation-timing-function: ease-in-out; }
  76% { transform: scale(1.3, .6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84% { transform: translateY(-2.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91% { transform: scale(1.25, .7); animation-timing-function: ease-in-out; }
  97%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-exclamation-point .la-badge-exclamation-point__spin, .la-badge-exclamation-point .la-badge-exclamation-point__wobble, .la-badge-exclamation-point .la-badge-exclamation-point__stroke, .la-badge-exclamation-point .la-badge-exclamation-point__dot { animation: none !important; } }
`

export function BadgeExclamationPointIcon({ size = 24, animate, className, ...props }: BadgeExclamationPointIconProps) {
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
      className={`la-badge-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-badge-exclamation-point__wobble">
        <g className="la-badge-exclamation-point__spin">
          <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          <line className="la-badge-exclamation-point__stroke" x1="12" x2="12" y1="8" y2="12" />
          <line className="la-badge-exclamation-point__dot" x1="12" x2="12.01" y1="16" y2="16" />
        </g>
      </g>
    </svg>
  )
}

export default BadgeExclamationPointIcon
