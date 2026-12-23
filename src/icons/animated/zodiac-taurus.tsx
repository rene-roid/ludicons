import type { SVGProps } from 'react'

export interface ZodiacTaurusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The bull tosses its horns: it drops its head to one side, hooks the horns up and across in one hard swing, holds,
// and brings its head level again.
const css = `
.la-zodiac-taurus .la-zodiac-taurus__bull { transform-box: view-box; transform-origin: 12px 15px; }
.la-zodiac-taurus:hover .la-zodiac-taurus__bull, .la-zodiac-taurus.la-on .la-zodiac-taurus__bull { animation: la-zodiac-taurus-bull 1050ms linear both; }
@keyframes la-zodiac-taurus-bull {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24.76% { transform: translateY(1.5px) rotate(-25deg); animation-timing-function: linear; }
  32.38% { transform: translateY(1.5px) rotate(-25deg); animation-timing-function: cubic-bezier(.6,0,.3,1); }
  51.43% { transform: rotate(26deg); animation-timing-function: linear; }
  62.86% { transform: rotate(26deg); animation-timing-function: cubic-bezier(.4,0,.2,1); }
  93.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-taurus .la-zodiac-taurus__bull { animation: none !important; } }
`

export function ZodiacTaurusIcon({ size = 24, animate, className, ...props }: ZodiacTaurusIconProps) {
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
      className={`la-zodiac-taurus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-taurus__bull">
        <circle cx="12" cy="15" r="6" />
        <path d="M18 3A6 6 0 0 1 6 3" />
      </g>
    </svg>
  )
}

export default ZodiacTaurusIcon
