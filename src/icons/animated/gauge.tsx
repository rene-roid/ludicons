import type { SVGProps } from 'react'

export interface GaugeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Speed test: the needle drops to zero, then sweeps right round the dial, filling it in solid behind it, until it is
// flat out and the dial rattles with light bursting off the top; then it calms down to its reading.
const css = `
.la-gauge { overflow: visible; }
.la-gauge .la-gauge__needle { transform-box: view-box; transform-origin: 12px 14px; }
.la-gauge .la-gauge__fx-pie { opacity: 0; }
.la-gauge .la-gauge__fx-ray { opacity: 0; }
.la-gauge:hover .la-gauge__dial, .la-gauge.la-on .la-gauge__dial { animation: la-gauge-rattle 1.2s both; }
.la-gauge:hover .la-gauge__needle, .la-gauge.la-on .la-gauge__needle { animation: la-gauge-needle 1.2s both; }
.la-gauge:hover .la-gauge__fx-pie, .la-gauge.la-on .la-gauge__fx-pie { animation: la-gauge-pie 1.2s both; }
.la-gauge:hover .la-gauge__fx-ray, .la-gauge.la-on .la-gauge__fx-ray { animation: la-gauge-ray 1.2s both; }
@keyframes la-gauge-needle {
  0% { transform: rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15% { transform: rotate(-165deg); animation-timing-function: linear; }
  20% { transform: rotate(-165deg); animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  50% { transform: rotate(75deg); animation-timing-function: linear; }
  71.67% { transform: rotate(75deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33% { transform: rotate(0deg); animation-timing-function: linear; }
  100% { transform: rotate(0deg); }
}
@keyframes la-gauge-pie {
  0% { opacity: 0; stroke-dasharray: 0 999; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: 0 999; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  50% { opacity: 1; stroke-dasharray: 240 999; stroke-dashoffset: 0; animation-timing-function: linear; }
  71.67% { opacity: 1; stroke-dasharray: 240 999; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33% { opacity: 1; stroke-dasharray: 0 999; stroke-dashoffset: -165; animation-timing-function: steps(1, end); }
  93.42% { opacity: 0; stroke-dasharray: 0 999; stroke-dashoffset: -165; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 0 999; stroke-dashoffset: 0; }
}
@keyframes la-gauge-rattle {
  0% { transform: none; animation-timing-function: linear; }
  50% { transform: none; animation-timing-function: linear; }
  52.5% { transform: translate(.7px, -.5px); animation-timing-function: linear; }
  55.42% { transform: translate(-.7px, .3px); animation-timing-function: linear; }
  58.33% { transform: translate(.7px, .3px); animation-timing-function: linear; }
  61.25% { transform: translate(-.7px, -.5px); animation-timing-function: linear; }
  64.17% { transform: translate(.6px, -.3px); animation-timing-function: linear; }
  67.08% { transform: translate(-.5px, .3px); animation-timing-function: linear; }
  70.83% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-gauge-ray {
  0% { opacity: 0; stroke-dasharray: .3 1.6; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; stroke-dasharray: .3 1.6; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.17% { opacity: 1; stroke-dasharray: .9 1.6; stroke-dashoffset: -.1; animation-timing-function: linear; }
  64.17% { opacity: 1; stroke-dasharray: .9 1.6; stroke-dashoffset: -.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71.67% { opacity: 1; stroke-dasharray: .05 1.6; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  71.75% { opacity: 0; stroke-dasharray: .05 1.6; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: .05 1.6; stroke-dashoffset: -.97; }
}
@media (prefers-reduced-motion: reduce) { .la-gauge .la-gauge__dial, .la-gauge .la-gauge__needle, .la-gauge .la-gauge__fx-pie, .la-gauge .la-gauge__fx-ray { animation: none !important; } }
`

export function GaugeIcon({ size = 24, animate, className, ...props }: GaugeIconProps) {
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
      className={`la-gauge${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-gauge__dial">
        <path className="la-gauge__fx-pie" pathLength={240} strokeWidth={7} strokeLinecap="butt" d="M8.97 15.75A3.5 3.5 0 1 1 15.03 15.75" />
        <path className="la-gauge__needle" d="m12 14 4-4" />
        <path d="M3.34 19a10 10 0 1 1 17.32 0" />
      </g>
      <path className="la-gauge__fx-ray" pathLength={1} d="M3.64 4.04L1.07 0.98" />
      <path className="la-gauge__fx-ray" pathLength={1} d="M12 1L12 -3" />
      <path className="la-gauge__fx-ray" pathLength={1} d="M20.36 4.04L22.93 0.98" />
    </svg>
  )
}

export default GaugeIcon
