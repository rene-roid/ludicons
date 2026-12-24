import { useId, type SVGProps } from 'react'

export interface NavigationVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heading found: the arrow turns off to the left, then swings back round onto its heading and, as it comes on
// course, ink runs through it from tail to tip; it is on for a beat, and the ink runs on out of the tip (shared
// by navigation-*).
const css = `
.la-navigation-vertical .la-navigation-vertical__arrow { transform-box: view-box; transform-origin: 12px 12.6px; }
.la-navigation-vertical .la-navigation-vertical__fx-ink { opacity: 0; }
.la-navigation-vertical:hover .la-navigation-vertical__arrow, .la-navigation-vertical.la-on .la-navigation-vertical__arrow { animation: la-navigation-vertical-arrow 1s both; }
.la-navigation-vertical:hover .la-navigation-vertical__band, .la-navigation-vertical.la-on .la-navigation-vertical__band { animation: la-navigation-vertical-band 1s both; }
.la-navigation-vertical:hover .la-navigation-vertical__fx-ink, .la-navigation-vertical.la-on .la-navigation-vertical__fx-ink { animation: la-navigation-vertical-show 1s both; }
@keyframes la-navigation-vertical-arrow {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 31% { transform: rotate(-90deg) scale(.84); stroke-width: 2.38px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-navigation-vertical-band {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62%, 71% { transform: translateY(-24px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97% { transform: translateY(-49px); animation-timing-function: steps(1, end); }
  97.1%, 100% { transform: none; }
}
@keyframes la-navigation-vertical-show {
  0%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-navigation-vertical .la-navigation-vertical__arrow, .la-navigation-vertical .la-navigation-vertical__band, .la-navigation-vertical .la-navigation-vertical__fx-ink { animation: none !important; } }
`

export function NavigationVerticalIcon({ size = 24, animate, className, ...props }: NavigationVerticalIconProps) {
  const id = `la-navigation-vertical-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-navigation-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        
        <g><rect className="la-navigation-vertical__band" x="-8" y="23" width="40" height="25" fill="#fff" stroke="none" /></g>
        </mask>
      </defs>
      <g className="la-navigation-vertical__arrow">
        <path d="M5.43 20.9a1 1 0 0 1-1.36-1.28l7-17a1 1 0 0 1 1.85 0l7 17a1 1 0 0 1-1.35 1.28l-5.28-2.5a3 3 0 0 0-2.58 0z" />
        <g mask={`url(#${id}-ink)`}>
          <path className="la-navigation-vertical__fx-ink" fill="currentColor" stroke="none" d="M5.43 20.9a1 1 0 0 1-1.36-1.28l7-17a1 1 0 0 1 1.85 0l7 17a1 1 0 0 1-1.35 1.28l-5.28-2.5a3 3 0 0 0-2.58 0z" />
        </g>
      </g>
    </svg>
  )
}

export default NavigationVerticalIcon
