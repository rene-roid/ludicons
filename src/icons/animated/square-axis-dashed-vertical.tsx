import { type SVGProps, useId } from 'react'

export interface SquareAxisDashedVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Mirrored: the axis is drawn off and the two halves close up into one shape; then the axis is drawn across it again
// and the halves part evenly to both sides of the line.
const css = `
.la-square-axis-dashed-vertical:hover .la-square-axis-dashed-vertical__first, .la-square-axis-dashed-vertical.la-on .la-square-axis-dashed-vertical__first { animation: la-square-axis-dashed-vertical-first 0.96s both; }
.la-square-axis-dashed-vertical:hover .la-square-axis-dashed-vertical__second, .la-square-axis-dashed-vertical.la-on .la-square-axis-dashed-vertical__second { animation: la-square-axis-dashed-vertical-second 0.96s both; }
.la-square-axis-dashed-vertical:hover .la-square-axis-dashed-vertical__wipe, .la-square-axis-dashed-vertical.la-on .la-square-axis-dashed-vertical__wipe { animation: la-square-axis-dashed-vertical-wipe 0.96s both; }
@keyframes la-square-axis-dashed-vertical-first {
  0%, 7.29% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.38%, 44.79% { transform: translate(4px, 0px); animation-timing-function: cubic-bezier(.4, 0, .15, 1); }
  95.83%, 100% { transform: none; }
}
@keyframes la-square-axis-dashed-vertical-second {
  0%, 7.29% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.38%, 44.79% { transform: translate(-4px, 0px); animation-timing-function: cubic-bezier(.4, 0, .15, 1); }
  95.83%, 100% { transform: none; }
}
@keyframes la-square-axis-dashed-vertical-wipe {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83%, 40.63% { transform: translate(0px, -23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-axis-dashed-vertical .la-square-axis-dashed-vertical__first, .la-square-axis-dashed-vertical .la-square-axis-dashed-vertical__second, .la-square-axis-dashed-vertical .la-square-axis-dashed-vertical__wipe { animation: none !important; } }
`

export function SquareAxisDashedVerticalIcon({ size = 24, animate, className, ...props }: SquareAxisDashedVerticalIconProps) {
  const id = `la-square-axis-dashed-vertical-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-square-axis-dashed-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-drawn`}>
          <path className="la-square-axis-dashed-vertical__wipe" d="M.5.5h23v23H.5z" />
        </clipPath>
      </defs>
      <path className="la-square-axis-dashed-vertical__first" d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3" />
      <path className="la-square-axis-dashed-vertical__second" d="M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3" />
      <g clipPath={`url(#${id}-drawn)`}>
        <path d="M12 14v2" />
        <path d="M12 20v2" />
        <path d="M12 2v2" />
        <path d="M12 8v2" />
      </g>
    </svg>
  )
}

export default SquareAxisDashedVerticalIcon
