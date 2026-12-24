import { type SVGProps, useId } from 'react'

export interface SquareListIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Picking from the list: a selection bar comes on over the first row and steps down, row by row, to the last one; that is the one,
// and it is clicked, so the bar blinks twice, like a menu does. The rows turn white where the bar is over them.
const css = `
.la-square-list .la-square-list__fx-bar, .la-square-list .la-square-list__fx-lit { opacity: 0; }
.la-square-list:hover .la-square-list__fx-bar, .la-square-list.la-on .la-square-list__fx-bar { animation: la-square-list-bar 1.08s both; }
@keyframes la-square-list-bar {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  8.33% { opacity: 1; transform: translateY(0px); animation-timing-function: steps(1, end); }
  21.3% { opacity: 1; transform: translateY(4px); animation-timing-function: steps(1, end); }
  34.26% { opacity: 1; transform: translateY(8px); animation-timing-function: steps(1, end); }
  51.85% { opacity: 0; transform: translateY(8px); animation-timing-function: steps(1, end); }
  58.33% { opacity: 1; transform: translateY(8px); animation-timing-function: steps(1, end); }
  66.67% { opacity: 0; transform: translateY(8px); animation-timing-function: steps(1, end); }
  73.15% { opacity: 1; transform: translateY(8px); animation-timing-function: steps(1, end); }
  89.81%, 100% { opacity: 0; transform: translateY(8px); }
}
@media (prefers-reduced-motion: reduce) { .la-square-list .la-square-list__fx-bar { animation: none !important; } }
`

export function SquareListIcon({ size = 24, animate, className, ...props }: SquareListIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const outId = `la-square-list-out-${uid}`
  const cutId = `la-square-list-cut-${uid}`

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
      className={`la-square-list${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={outId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <rect className="la-square-list__fx-bar" x="3" y="6" width="18" height="4" fill="black" stroke="none" />
        </mask>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g stroke="black">
            <path d="M8 8h.01M12 8h4M8 12h.01M12 12h4M8 16h.01M12 16h4" />
          </g>
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g mask={`url(#${outId})`}>
        <path d="M8 8h.01" />
        <path d="M12 8h4" />
        <path d="M8 12h.01" />
        <path d="M12 12h4" />
        <path d="M8 16h.01" />
        <path d="M12 16h4" />
      </g>
      <g mask={`url(#${cutId})`}>
        <rect className="la-square-list__fx-bar la-square-list__fx-lit" x="3" y="6" width="18" height="4" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default SquareListIcon
