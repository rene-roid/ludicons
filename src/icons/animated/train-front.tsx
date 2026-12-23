import type { SVGProps } from 'react'

export interface TrainFrontIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taking the curves at speed: the train rolls heavily over to one side on its rails, holds the lean, rolls right
// across to the other side, and comes upright again; the rails stay put.
const css = `
.la-train-front__train { transform-box: view-box; transform-origin: 12px 19px; }
.la-train-front:hover .la-train-front__train, .la-train-front.la-on .la-train-front__train { animation: la-train-front-roll 1.2s both; }
@keyframes la-train-front-roll {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  22%, 29% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  58%, 65% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-train-front .la-train-front__train { animation: none !important; } }
`

export function TrainFrontIcon({ size = 24, animate, className, ...props }: TrainFrontIconProps) {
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
      className={`la-train-front${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="m8 19-2 3" />
      <path d="m16 19 2 3" />
      <g className="la-train-front__train">
        <path d="M8 3.1V7a4 4 0 0 0 8 0V3.1" />
        <path d="m9 15-1-1" />
        <path d="m15 15 1-1" />
        <path d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z" />
      </g>
    </svg>
  )
}

export default TrainFrontIcon
