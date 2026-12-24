import { type SVGProps, useId } from 'react'

export interface SquareAxisDashedHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Mirrored: the axis is drawn off and the two halves close up into one shape; then the axis is drawn across it again
// and the halves part evenly to both sides of the line.
const css = `
.la-square-axis-dashed-horizontal:hover .la-square-axis-dashed-horizontal__first, .la-square-axis-dashed-horizontal.la-on .la-square-axis-dashed-horizontal__first { animation: la-square-axis-dashed-horizontal-first 0.96s both; }
.la-square-axis-dashed-horizontal:hover .la-square-axis-dashed-horizontal__second, .la-square-axis-dashed-horizontal.la-on .la-square-axis-dashed-horizontal__second { animation: la-square-axis-dashed-horizontal-second 0.96s both; }
.la-square-axis-dashed-horizontal:hover .la-square-axis-dashed-horizontal__wipe, .la-square-axis-dashed-horizontal.la-on .la-square-axis-dashed-horizontal__wipe { animation: la-square-axis-dashed-horizontal-wipe 0.96s both; }
@keyframes la-square-axis-dashed-horizontal-first {
  0%, 7.29% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.38%, 44.79% { transform: translate(0px, 4px); animation-timing-function: cubic-bezier(.4, 0, .15, 1); }
  95.83%, 100% { transform: none; }
}
@keyframes la-square-axis-dashed-horizontal-second {
  0%, 7.29% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.38%, 44.79% { transform: translate(0px, -4px); animation-timing-function: cubic-bezier(.4, 0, .15, 1); }
  95.83%, 100% { transform: none; }
}
@keyframes la-square-axis-dashed-horizontal-wipe {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83%, 40.63% { transform: translate(-23px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-axis-dashed-horizontal .la-square-axis-dashed-horizontal__first, .la-square-axis-dashed-horizontal .la-square-axis-dashed-horizontal__second, .la-square-axis-dashed-horizontal .la-square-axis-dashed-horizontal__wipe { animation: none !important; } }
`

export function SquareAxisDashedHorizontalIcon({ size = 24, animate, className, ...props }: SquareAxisDashedHorizontalIconProps) {
  const id = `la-square-axis-dashed-horizontal-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-square-axis-dashed-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-drawn`}>
          <path className="la-square-axis-dashed-horizontal__wipe" d="M.5.5h23v23H.5z" />
        </clipPath>
      </defs>
      <path className="la-square-axis-dashed-horizontal__first" d="M21 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v3" />
      <path className="la-square-axis-dashed-horizontal__second" d="M21 16v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3" />
      <g clipPath={`url(#${id}-drawn)`}>
        <path d="M10 12H8" />
        <path d="M16 12h-2" />
        <path d="M22 12h-2" />
        <path d="M4 12H2" />
      </g>
    </svg>
  )
}

export default SquareAxisDashedHorizontalIcon
