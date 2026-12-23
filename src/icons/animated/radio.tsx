import type { SVGProps } from 'react'

export interface RadioIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On air: the waves roll out of the frame and leave the transmitter silent; the dot gathers itself and thumps
// twice, and each thump throws a new pair of waves outward, the first one riding all the way to the outside.
const css = `
.la-radio .la-radio__dot { transform-box: view-box; transform-origin: 12px 12px; }
.la-radio .la-radio__outer, .la-radio .la-radio__inner { transform-box: view-box; transform-origin: 12px 12px; }
.la-radio:hover .la-radio__dot, .la-radio.la-on .la-radio__dot { animation: la-radio-dot 1.02s both; }
.la-radio:hover .la-radio__outer, .la-radio.la-on .la-radio__outer { animation: la-radio-outer 1.02s linear both; }
.la-radio:hover .la-radio__inner, .la-radio.la-on .la-radio__inner { animation: la-radio-inner 1.02s linear both; }
@keyframes la-radio-dot {
  0% { transform: none; }
  16.47% { transform: none; animation-timing-function: ease-in; }
  26.18% { transform: scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.12% { transform: scale(1.3); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  51.76% { transform: none; }
  51.76% { transform: none; animation-timing-function: ease-in; }
  57.59% { transform: scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.35% { transform: scale(1.3); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  80% { transform: none; }
  100% { transform: none; }
}
@keyframes la-radio-outer {
  0% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  3.53% { opacity: 1; transform: scale(1.019); stroke-width: 1.962; stroke-dasharray: .72 2; stroke-dashoffset: -.14; }
  7.06% { opacity: 1; transform: scale(1.054); stroke-width: 1.897; stroke-dasharray: .46 2; stroke-dashoffset: -.27; }
  10.59% { opacity: 1; transform: scale(1.1); stroke-width: 1.818; stroke-dasharray: .2 2; stroke-dashoffset: -.4; }
  10.6%, 32.93% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  32.94% { opacity: 1; transform: scale(.53); stroke-width: 3.774; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  39.06% { opacity: 1; transform: scale(.712); stroke-width: 2.808; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  45.18% { opacity: 1; transform: scale(.847); stroke-width: 2.361; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  51.29% { opacity: 1; transform: scale(.937); stroke-width: 2.134; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  57.41% { opacity: 1; transform: scale(.986); stroke-width: 2.028; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  63.53%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-radio-inner {
  0% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  2.12% { opacity: 1; transform: scale(1.033); stroke-width: 1.936; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  4.24% { opacity: 1; transform: scale(1.093); stroke-width: 1.83; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  6.35% { opacity: 1; transform: scale(1.17); stroke-width: 1.709; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  8.47% { opacity: 1; transform: scale(1.262); stroke-width: 1.584; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  10.59% { opacity: 1; transform: scale(1.367); stroke-width: 1.463; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  13.41% { opacity: 1; transform: scale(1.46); stroke-width: 1.37; stroke-dasharray: .824 2; stroke-dashoffset: -.088; }
  16.24% { opacity: 1; transform: scale(1.553); stroke-width: 1.288; stroke-dasharray: .668 2; stroke-dashoffset: -.166; }
  19.06% { opacity: 1; transform: scale(1.647); stroke-width: 1.215; stroke-dasharray: .512 2; stroke-dashoffset: -.244; }
  21.88% { opacity: 1; transform: scale(1.74); stroke-width: 1.149; stroke-dasharray: .356 2; stroke-dashoffset: -.322; }
  24.71% { opacity: 1; transform: scale(1.833); stroke-width: 1.091; stroke-dasharray: .2 2; stroke-dashoffset: -.4; }
  24.72%, 61.16% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  61.18% { opacity: 1; transform: scale(.867); stroke-width: 2.308; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  65.88% { opacity: 1; transform: scale(.945); stroke-width: 2.116; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  70.59% { opacity: 1; transform: scale(.988); stroke-width: 2.024; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  75.29%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-radio .la-radio__dot, .la-radio .la-radio__outer, .la-radio .la-radio__inner { animation: none !important; } }
`

export function RadioIcon({ size = 24, animate, className, ...props }: RadioIconProps) {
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
      className={`la-radio${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-radio__outer">
        <path pathLength={1} d="M19.075 4.933a10 10 0 0 1 0 14.134" />
        <path pathLength={1} d="M4.925 19.067a10 10 0 0 1 0-14.134" />
      </g>
      <g className="la-radio__inner">
        <path pathLength={1} d="M16.247 7.761a6 6 0 0 1 0 8.478" />
        <path pathLength={1} d="M7.753 16.239a6 6 0 0 1 0-8.478" />
      </g>
      <circle className="la-radio__dot" cx="12" cy="12" r="2" />
    </svg>
  )
}

export default RadioIcon
