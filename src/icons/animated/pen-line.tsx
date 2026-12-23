import type { SVGProps } from 'react'

export interface PenLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rules the line: the pen is picked up and set down at the start of the line, which draws back to meet it, then pulls
// the line out again in one confident stroke, tipping upright as it goes, holds at its end and swings back to its place.
const css = `
.la-pen-line .la-pen-line__pen { transform-box: view-box; transform-origin: 2.6px 21.4px; }
.la-pen-line:hover .la-pen-line__pen, .la-pen-line.la-on .la-pen-line__pen { animation: la-pen-line-write 1.15s both; }
.la-pen-line:hover .la-pen-line__line, .la-pen-line.la-on .la-pen-line__line { animation: la-pen-line-line 1.15s both; }
@keyframes la-pen-line-write {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  3.8% { transform: translate(1.08px, -0.04px) rotate(-2deg) scale(0.974); stroke-width: 2.05px; animation-timing-function: linear; }
  7.6% { transform: translate(3.66px, -0.14px) rotate(-6.7deg) scale(0.911); stroke-width: 2.19px; animation-timing-function: linear; }
  11.4% { transform: translate(6.74px, -0.26px) rotate(-12.3deg) scale(0.837); stroke-width: 2.39px; animation-timing-function: linear; }
  15.2% { transform: translate(9.32px, -0.36px) rotate(-17deg) scale(0.774); stroke-width: 2.58px; animation-timing-function: linear; }
  19% { transform: translate(10.4px, -0.4px) rotate(-19deg) scale(0.748); stroke-width: 2.67px; animation-timing-function: linear; }
  24% { transform: translate(10.4px, -0.4px) rotate(-19deg) scale(0.748); stroke-width: 2.67px; animation-timing-function: linear; }
  27.25% { transform: translate(10.74px, -0.4px) rotate(-20.2deg) scale(0.746); stroke-width: 2.68px; animation-timing-function: linear; }
  30.5% { transform: translate(11.65px, -0.4px) rotate(-23.2deg) scale(0.742); stroke-width: 2.7px; animation-timing-function: linear; }
  33.75% { transform: translate(12.93px, -0.4px) rotate(-27.5deg) scale(0.738); stroke-width: 2.71px; animation-timing-function: linear; }
  37% { transform: translate(14.4px, -0.4px) rotate(-32.5deg) scale(0.735); stroke-width: 2.72px; animation-timing-function: linear; }
  40.25% { transform: translate(15.87px, -0.4px) rotate(-37.5deg) scale(0.734); stroke-width: 2.72px; animation-timing-function: linear; }
  43.5% { transform: translate(17.15px, -0.4px) rotate(-41.8deg) scale(0.737); stroke-width: 2.71px; animation-timing-function: linear; }
  46.75% { transform: translate(18.06px, -0.4px) rotate(-44.8deg) scale(0.743); stroke-width: 2.69px; animation-timing-function: linear; }
  50%, 60% { transform: translate(18.4px, -0.4px) rotate(-46deg) scale(0.747); stroke-width: 2.68px; animation-timing-function: linear; }
  64% { transform: translate(17.61px, -0.38px) rotate(-44deg) scale(0.754); stroke-width: 2.65px; animation-timing-function: linear; }
  68% { transform: translate(15.53px, -0.34px) rotate(-38.8deg) scale(0.76); stroke-width: 2.63px; animation-timing-function: linear; }
  72% { transform: translate(12.58px, -0.27px) rotate(-31.4deg) scale(0.778); stroke-width: 2.57px; animation-timing-function: linear; }
  76% { transform: translate(9.2px, -0.2px) rotate(-23deg) scale(0.814); stroke-width: 2.46px; animation-timing-function: linear; }
  80% { transform: translate(5.82px, -0.13px) rotate(-14.6deg) scale(0.871); stroke-width: 2.3px; animation-timing-function: linear; }
  84% { transform: translate(2.88px, -0.06px) rotate(-7.2deg) scale(0.943); stroke-width: 2.12px; animation-timing-function: linear; }
  88% { transform: translate(0.79px, -0.02px) rotate(-2deg) scale(0.989); stroke-width: 2.02px; animation-timing-function: linear; }
  92%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-pen-line-line {
  0% { stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  19% { stroke-dasharray: .02 3; animation-timing-function: linear; }
  24% { stroke-dasharray: 0.02 3; animation-timing-function: linear; }
  27.25% { stroke-dasharray: 0.064 3; animation-timing-function: linear; }
  30.5% { stroke-dasharray: 0.181 3; animation-timing-function: linear; }
  33.75% { stroke-dasharray: 0.346 3; animation-timing-function: linear; }
  37% { stroke-dasharray: 0.535 3; animation-timing-function: linear; }
  40.25% { stroke-dasharray: 0.724 3; animation-timing-function: linear; }
  43.5% { stroke-dasharray: 0.889 3; animation-timing-function: linear; }
  46.75% { stroke-dasharray: 1.006 3; animation-timing-function: linear; }
  50% { stroke-dasharray: 1.05 3; animation-timing-function: linear; }
  50.1%, 100% { stroke-dasharray: 1.05 3; }
}
@media (prefers-reduced-motion: reduce) { .la-pen-line .la-pen-line__pen, .la-pen-line .la-pen-line__line { animation: none !important; } }
`

export function PenLineIcon({ size = 24, animate, className, ...props }: PenLineIconProps) {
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
      className={`la-pen-line${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-pen-line__line" pathLength={1} d="M13 21h8" />
      <path className="la-pen-line__pen" d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
    </svg>
  )
}

export default PenLineIcon
