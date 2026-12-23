import type { SVGProps } from 'react'

export interface RadioTowerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Transmitting: the old waves roll away; a charge of power (__fx) is pumped up the mast into the beacon,
// which swells and throws a pair of waves all the way out; a second charge follows and sends the inner pair.
const css = `
.la-radio-tower .la-radio-tower__beacon, .la-radio-tower .la-radio-tower__outer, .la-radio-tower .la-radio-tower__inner { transform-box: view-box; transform-origin: 12px 9px; }
.la-radio-tower .la-radio-tower__fx-power { opacity: 0; stroke-width: 4; }
.la-radio-tower:hover .la-radio-tower__fx-power, .la-radio-tower.la-on .la-radio-tower__fx-power { animation: la-radio-tower-power 1.01s both; }
.la-radio-tower:hover .la-radio-tower__beacon, .la-radio-tower.la-on .la-radio-tower__beacon { animation: la-radio-tower-beacon 1.01s both; }
.la-radio-tower:hover .la-radio-tower__outer, .la-radio-tower.la-on .la-radio-tower__outer { animation: la-radio-tower-outer 1.01s linear both; }
.la-radio-tower:hover .la-radio-tower__inner, .la-radio-tower.la-on .la-radio-tower__inner { animation: la-radio-tower-inner 1.01s linear both; }
@keyframes la-radio-tower-power {
  0% { opacity: 0; stroke-dasharray: .01 2; stroke-dashoffset: -.24; }
  8.97% { opacity: 0; stroke-dasharray: .01 2; stroke-dashoffset: -.24; }
  9.1% { opacity: 1; stroke-dasharray: .01 2; stroke-dashoffset: -.24; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  30.77% { opacity: 1; stroke-dasharray: .01 2; stroke-dashoffset: -.86; }
  30.9% { opacity: 0; stroke-dasharray: .01 2; stroke-dashoffset: -.24; }
  41.03% { opacity: 0; stroke-dasharray: .01 2; stroke-dashoffset: -.24; }
  41.15% { opacity: 1; stroke-dasharray: .01 2; stroke-dashoffset: -.24; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  61.54% { opacity: 1; stroke-dasharray: .01 2; stroke-dashoffset: -.86; }
  61.67% { opacity: 0; stroke-dasharray: .01 2; stroke-dashoffset: -.24; }
  100% { opacity: 0; stroke-dasharray: .01 2; stroke-dashoffset: -.24; }
}
@keyframes la-radio-tower-beacon {
  0%, 28.21% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.9% { transform: scale(1.35); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  53.85%, 58.97% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.67% { transform: scale(1.35); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  89.74%, 100% { transform: none; }
}
@keyframes la-radio-tower-outer {
  0% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  3.42% { opacity: 1; transform: scale(1.008); stroke-width: 1.985; stroke-dasharray: .72 2; stroke-dashoffset: -.14; }
  6.83% { opacity: 1; transform: scale(1.022); stroke-width: 1.957; stroke-dasharray: .46 2; stroke-dashoffset: -.27; }
  10.26% { opacity: 1; transform: scale(1.04); stroke-width: 1.923; stroke-dasharray: .2 2; stroke-dashoffset: -.4; }
  10.27%, 33.32% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  33.33% { opacity: 1; transform: scale(.54); stroke-width: 3.704; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  39.49% { opacity: 1; transform: scale(.718); stroke-width: 2.784; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  45.64% { opacity: 1; transform: scale(.85); stroke-width: 2.352; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  51.79% { opacity: 1; transform: scale(.939); stroke-width: 2.131; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  57.95% { opacity: 1; transform: scale(.987); stroke-width: 2.027; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  64.1%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-radio-tower-inner {
  0% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  2.05% { opacity: 1; transform: scale(1.033); stroke-width: 1.936; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  4.1% { opacity: 1; transform: scale(1.093); stroke-width: 1.83; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  6.15% { opacity: 1; transform: scale(1.17); stroke-width: 1.709; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  8.21% { opacity: 1; transform: scale(1.262); stroke-width: 1.584; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  10.26% { opacity: 1; transform: scale(1.367); stroke-width: 1.463; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  12.82% { opacity: 1; transform: scale(1.44); stroke-width: 1.389; stroke-dasharray: .824 2; stroke-dashoffset: -.088; }
  15.38% { opacity: 1; transform: scale(1.513); stroke-width: 1.322; stroke-dasharray: .668 2; stroke-dashoffset: -.166; }
  17.95% { opacity: 1; transform: scale(1.587); stroke-width: 1.261; stroke-dasharray: .512 2; stroke-dashoffset: -.244; }
  20.51% { opacity: 1; transform: scale(1.66); stroke-width: 1.205; stroke-dasharray: .356 2; stroke-dashoffset: -.322; }
  23.08% { opacity: 1; transform: scale(1.733); stroke-width: 1.154; stroke-dasharray: .2 2; stroke-dashoffset: -.4; }
  23.09%, 64.09% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  64.1% { opacity: 1; transform: scale(.883); stroke-width: 2.264; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  69.23% { opacity: 1; transform: scale(.952); stroke-width: 2.1; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  74.36% { opacity: 1; transform: scale(.99); stroke-width: 2.021; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  79.49%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-radio-tower .la-radio-tower__fx-power, .la-radio-tower .la-radio-tower__beacon, .la-radio-tower .la-radio-tower__outer, .la-radio-tower .la-radio-tower__inner { animation: none !important; } }
`

export function RadioTowerIcon({ size = 24, animate, className, ...props }: RadioTowerIconProps) {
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
      className={`la-radio-tower${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-radio-tower__outer">
        <path pathLength={1} d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9" />
        <path pathLength={1} d="M19.1 1.9a9.96 9.96 0 0 1 0 14.1" />
      </g>
      <g className="la-radio-tower__inner">
        <path pathLength={1} d="M7.8 4.7a6.14 6.14 0 0 0-.8 7.5" />
        <path pathLength={1} d="M16.2 4.8c2 2 2.26 5.11.8 7.47" />
      </g>
      <path d="M9.5 18h5" />
      <path d="m8 22 4-11 4 11" />
      <path className="la-radio-tower__fx-power" pathLength={1} d="m8.5 20.6 3.5-9.6" />
      <path className="la-radio-tower__fx-power" pathLength={1} d="m15.5 20.6-3.5-9.6" />
      <circle className="la-radio-tower__beacon" cx="12" cy="9" r="2" />
    </svg>
  )
}

export default RadioTowerIcon
