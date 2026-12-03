import type { SVGProps } from 'react'

export interface BadgeCentIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spun like a coin on a table: pinched and wound back, the badge is flicked into a whirl, slows, and
// starts to wobble like a settling coin, the wobble racing round faster and flatter until it clacks down
// flat with a little squash.
// The bar of the cent is pulled up out of the C as it is wound up and, once the badge lies still, it
// drops back down through the C like a pin, and the C flinches.
const css = `
.la-badge-cent .la-badge-cent__wobble, .la-badge-cent .la-badge-cent__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-badge-cent:hover .la-badge-cent__wobble, .la-badge-cent.la-on .la-badge-cent__wobble { animation: la-badge-cent-wobble 1.2s both; }
.la-badge-cent:hover .la-badge-cent__spin, .la-badge-cent.la-on .la-badge-cent__spin { animation: la-badge-cent-spin 1.2s both; }
.la-badge-cent .la-badge-cent__c { transform-box: fill-box; transform-origin: center; }
.la-badge-cent:hover .la-badge-cent__bar, .la-badge-cent.la-on .la-badge-cent__bar { animation: la-badge-cent-drop 1.2s both; }
.la-badge-cent:hover .la-badge-cent__c, .la-badge-cent.la-on .la-badge-cent__c { animation: la-badge-cent-flinch 1.2s both; }
@keyframes la-badge-cent-spin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  11.67% { transform: rotate(-30deg) scale(.93); animation-timing-function: cubic-bezier(.15, .75, .35, 1); }
  38.33% { transform: rotate(630deg) scale(1); animation-timing-function: ease-out; }
  63.33% { transform: rotate(720deg) scale(1); animation-timing-function: steps(1, end); }
  63.83%, 100% { transform: none; }
}
@keyframes la-badge-cent-wobble {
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
@keyframes la-badge-cent-drop {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  10%, 68% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-badge-cent-flinch {
  0%, 75% { transform: none; animation-timing-function: ease-out; }
  79% { transform: translateY(.6px) scale(1.1, .86); animation-timing-function: ease-in-out; }
  86% { transform: translateY(-.3px) scale(.96, 1.05); animation-timing-function: ease-in-out; }
  93%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-badge-cent .la-badge-cent__spin, .la-badge-cent .la-badge-cent__wobble, .la-badge-cent .la-badge-cent__bar, .la-badge-cent .la-badge-cent__c { animation: none !important; } }
`

export function BadgeCentIcon({ size = 24, animate, className, ...props }: BadgeCentIconProps) {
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
      className={`la-badge-cent${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-badge-cent__wobble">
        <g className="la-badge-cent__spin">
          <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
          <path className="la-badge-cent__bar" pathLength={1} d="M12 7v10" />
          <path className="la-badge-cent__c" d="M15.4 10a4 4 0 1 0 0 4" />
        </g>
      </g>
    </svg>
  )
}

export default BadgeCentIcon
