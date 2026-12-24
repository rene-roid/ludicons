import { useId, type SVGProps } from 'react'

export interface NavigationIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heading found: the arrow turns off to the left, then swings back round onto its heading and, as it comes on
// course, ink runs through it from tail to tip; it is on for a beat, and the ink runs on out of the tip (shared
// by navigation-*).
const css = `
.la-navigation .la-navigation__arrow { transform-box: view-box; transform-origin: 12.9px 11.1px; }
.la-navigation .la-navigation__fx-ink { opacity: 0; }
.la-navigation:hover .la-navigation__arrow, .la-navigation.la-on .la-navigation__arrow { animation: la-navigation-arrow 1s both; }
.la-navigation:hover .la-navigation__band, .la-navigation.la-on .la-navigation__band { animation: la-navigation-band 1s both; }
.la-navigation:hover .la-navigation__fx-ink, .la-navigation.la-on .la-navigation__fx-ink { animation: la-navigation-show 1s both; }
@keyframes la-navigation-arrow {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24%, 31% { transform: rotate(-90deg) scale(.84); stroke-width: 2.38px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-navigation-band {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62%, 71% { transform: translateY(-24px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97% { transform: translateY(-49px); animation-timing-function: steps(1, end); }
  97.1%, 100% { transform: none; }
}
@keyframes la-navigation-show {
  0%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-navigation .la-navigation__arrow, .la-navigation .la-navigation__band, .la-navigation .la-navigation__fx-ink { animation: none !important; } }
`

export function NavigationIcon({ size = 24, animate, className, ...props }: NavigationIconProps) {
  const id = `la-navigation-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-navigation${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        
        <g transform="rotate(45 12 12)"><rect className="la-navigation__band" x="-8" y="21" width="40" height="25" fill="#fff" stroke="none" /></g>
        </mask>
      </defs>
      <g className="la-navigation__arrow">
        <path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />
        <g mask={`url(#${id}-ink)`}>
          <path className="la-navigation__fx-ink" fill="currentColor" stroke="none" d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />
        </g>
      </g>
    </svg>
  )
}

export default NavigationIcon
