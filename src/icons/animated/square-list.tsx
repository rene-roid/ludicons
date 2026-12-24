import { type SVGProps, useId } from 'react'

export interface SquareListIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Browsing: a highlight comes in at the top of the list, moves down it row by row, each row turning white under it,
// and leaves at the bottom.
const css = `
.la-square-list .la-square-list__fx-pick { opacity: 0; }
.la-square-list:hover .la-square-list__fx-pick, .la-square-list.la-on .la-square-list__fx-pick { animation: la-square-list-pick 1.05s both; }
@keyframes la-square-list-pick {
  0% { opacity: 1; transform: translate(0px, -6.5px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  19.05%, 24.76% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  40.95%, 46.67% { opacity: 1; transform: translate(0px, 4px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  62.86%, 70.48% { opacity: 1; transform: translate(0px, 8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24% { opacity: 1; transform: translate(0px, 14.6px); animation-timing-function: steps(1, end); }
  95.43%, 100% { opacity: 0; transform: translate(0px, 14.6px); }
}
@media (prefers-reduced-motion: reduce) { .la-square-list .la-square-list__fx-pick { animation: none !important; } }
`

export function SquareListIcon({ size = 24, animate, className, ...props }: SquareListIconProps) {
  const id = `la-square-list-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <mask id={`${id}-pick`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" d="M8 8h.01M12 8h4M8 12h.01M12 12h4M8 16h.01M12 16h4" />
        </mask>
        <mask id={`${id}-rest`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-square-list__fx-pick" d="M3.5 6h17v4h-17z" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`${id}-inside`}>
          <path d="M3.5 3.5h17v17h-17z" />
        </clipPath>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g mask={`url(#${id}-rest)`}>
        <path d="M12 12h4" />
        <path d="M12 16h4" />
        <path d="M12 8h4" />
        <path d="M8 12h.01" />
        <path d="M8 16h.01" />
        <path d="M8 8h.01" />
      </g>
      <g clipPath={`url(#${id}-inside)`}>
        <g mask={`url(#${id}-pick)`}>
          <path className="la-square-list__fx-pick" d="M3.5 6h17v4h-17z" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default SquareListIcon
