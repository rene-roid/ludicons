import type { SVGProps } from 'react'

export interface ZodiacVirgoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The maiden curtsies: her skirt swings aside as her crossed feet step apart, then sweeps back while the feet
// cross over each other and she dips; she rises to rest.
// Her standing leg is an __fx stand-in cut from the last stem, so the foot can swing from the hip.
const css = `
.la-zodiac-virgo .la-zodiac-virgo__maiden { transform-box: view-box; transform-origin: 12px 5px; }
.la-zodiac-virgo .la-zodiac-virgo__leg { transform-box: view-box; transform-origin: 16px 11.5px; }
.la-zodiac-virgo .la-zodiac-virgo__skirt { transform-box: view-box; transform-origin: 16px 11.5px; }
.la-zodiac-virgo .la-zodiac-virgo__fx-stem, .la-zodiac-virgo .la-zodiac-virgo__fx-leg { opacity: 0; }
.la-zodiac-virgo:hover .la-zodiac-virgo__still, .la-zodiac-virgo.la-on .la-zodiac-virgo__still { animation: la-zodiac-virgo-hide 1100ms steps(1, end) both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__fx-stem, .la-zodiac-virgo.la-on .la-zodiac-virgo__fx-stem { animation: la-zodiac-virgo-show 1100ms steps(1, end) both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__fx-leg, .la-zodiac-virgo.la-on .la-zodiac-virgo__fx-leg { animation: la-zodiac-virgo-show 1100ms steps(1, end) both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__maiden, .la-zodiac-virgo.la-on .la-zodiac-virgo__maiden { animation: la-zodiac-virgo-maiden 1100ms linear both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__leg, .la-zodiac-virgo.la-on .la-zodiac-virgo__leg { animation: la-zodiac-virgo-leg 1100ms linear both; }
.la-zodiac-virgo:hover .la-zodiac-virgo__skirt, .la-zodiac-virgo.la-on .la-zodiac-virgo__skirt { animation: la-zodiac-virgo-skirt 1100ms linear both; }
@keyframes la-zodiac-virgo-hide {
  0% { opacity: 1; }
  0.5% { opacity: 0; }
  99%, 100% { opacity: 1; }
}
@keyframes la-zodiac-virgo-show {
  0% { opacity: 0; }
  0.5% { opacity: 1; }
  99%, 100% { opacity: 0; }
}
@keyframes la-zodiac-virgo-maiden {
  0% { transform: none; animation-timing-function: ease-in-out; }
  25.45%, 33.64% { transform: skewX(-14deg); animation-timing-function: cubic-bezier(.6,0,.4,1); }
  50.91%, 60% { transform: translateY(1.6px) skewX(2deg); animation-timing-function: cubic-bezier(.4,0,.2,1); }
  96.36%, 100% { transform: none; }
}
@keyframes la-zodiac-virgo-leg {
  0% { transform: none; animation-timing-function: ease-in-out; }
  25.45%, 33.64% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.6,0,.4,1); }
  50.91%, 60% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.4,0,.2,1); }
  96.36%, 100% { transform: none; }
}
@keyframes la-zodiac-virgo-skirt {
  0% { transform: none; animation-timing-function: ease-in-out; }
  25.45%, 33.64% { transform: rotate(-26deg); animation-timing-function: cubic-bezier(.6,0,.4,1); }
  50.91%, 60% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.4,0,.2,1); }
  96.36%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-virgo .la-zodiac-virgo__still, .la-zodiac-virgo .la-zodiac-virgo__fx-stem, .la-zodiac-virgo .la-zodiac-virgo__fx-leg, .la-zodiac-virgo .la-zodiac-virgo__maiden, .la-zodiac-virgo .la-zodiac-virgo__leg, .la-zodiac-virgo .la-zodiac-virgo__skirt { animation: none !important; } }
`

export function ZodiacVirgoIcon({ size = 24, animate, className, ...props }: ZodiacVirgoIconProps) {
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
      className={`la-zodiac-virgo${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-virgo__maiden">
        <path className="la-zodiac-virgo__still" d="M11 5.5a1 1 0 0 1 5 0V16a5 5 0 0 0 5 5" />
        <path className="la-zodiac-virgo__fx-stem" d="M11 5.5a1 1 0 0 1 5 0V11.5" />
        <g className="la-zodiac-virgo__leg">
          <path className="la-zodiac-virgo__fx-leg" d="M16 11.5V16a5 5 0 0 0 5 5" />
        </g>
        <path className="la-zodiac-virgo__skirt" d="M16 11.5a1 1 0 0 1 5 0V16a5 5 0 0 1-5 5" />
        <path d="M6 19V6a3 3 0 0 0-3-3" />
        <path d="M6 5.5a1 1 0 0 1 5 0V19" />
      </g>
    </svg>
  )
}

export default ZodiacVirgoIcon
