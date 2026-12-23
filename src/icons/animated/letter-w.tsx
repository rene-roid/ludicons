import type { SVGProps } from 'react'

export interface LetterWIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A turned sort: it tumbles upside down and reads as an M for a moment, then tumbles on until it is a W again.
const css = `
.la-letter-w .la-letter-w__turn { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-w:hover .la-letter-w__turn, .la-letter-w.la-on .la-letter-w__turn { animation: la-letter-w-turn 1.15s both; }
@keyframes la-letter-w-turn {
  0% { transform: none; animation-timing-function: linear; }
  3% { transform: rotate(-.417deg); animation-timing-function: linear; }
  6% { transform: rotate(-3.333deg); animation-timing-function: linear; }
  9% { transform: rotate(-11.25deg); animation-timing-function: linear; }
  12% { transform: rotate(-26.667deg) scale(.934); animation-timing-function: linear; }
  15% { transform: rotate(-52.083deg) scale(.907); animation-timing-function: linear; }
  18% { transform: rotate(-90deg); animation-timing-function: linear; }
  21% { transform: rotate(-127.917deg) scale(.907); animation-timing-function: linear; }
  24% { transform: rotate(-153.333deg) scale(.934); animation-timing-function: linear; }
  27% { transform: rotate(-168.75deg); animation-timing-function: linear; }
  30% { transform: rotate(-176.667deg); animation-timing-function: linear; }
  33% { transform: rotate(-179.583deg); animation-timing-function: linear; }
  36% { transform: rotate(-180deg); animation-timing-function: linear; }
  56% { transform: rotate(-180deg); animation-timing-function: linear; }
  59.167% { transform: rotate(-180.417deg); animation-timing-function: linear; }
  62.333% { transform: rotate(-183.333deg); animation-timing-function: linear; }
  65.5% { transform: rotate(-191.25deg); animation-timing-function: linear; }
  68.667% { transform: rotate(-206.667deg) scale(.934); animation-timing-function: linear; }
  71.833% { transform: rotate(-232.083deg) scale(.907); animation-timing-function: linear; }
  75% { transform: rotate(-270deg); animation-timing-function: linear; }
  78.167% { transform: rotate(-307.917deg) scale(.907); animation-timing-function: linear; }
  81.333% { transform: rotate(-333.333deg) scale(.934); animation-timing-function: linear; }
  84.5% { transform: rotate(-348.75deg); animation-timing-function: linear; }
  87.667% { transform: rotate(-356.667deg); animation-timing-function: linear; }
  90.833% { transform: rotate(-359.583deg); animation-timing-function: linear; }
  94%, 99.9% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-w .la-letter-w__turn { animation: none !important; } }
`

export function LetterWIcon({ size = 24, animate, className, ...props }: LetterWIconProps) {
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
      className={`la-letter-w${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-w__turn" d="m21 4-4.794 15.821a.25.25 0 0 1-.471.021l-3.503-8.685a.25.25 0 0 0-.464 0l-3.503 8.685a.25.25 0 0 1-.47-.021L3 4" />
    </svg>
  )
}

export default LetterWIcon
