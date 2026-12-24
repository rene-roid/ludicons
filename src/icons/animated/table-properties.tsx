import { type SVGProps, useId } from 'react'

export interface TablePropertiesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Each name gets its value: ink runs along the rows, from the wide column of names across the line into the column of
// values, one row after another; the line stands in white between them for a beat, and the ink runs on out.
const css = `
.la-table-properties .la-table-properties__fx-ink { opacity: 0; }
.la-table-properties:hover .la-table-properties__fx-ink, .la-table-properties.la-on .la-table-properties__fx-ink { animation: la-table-properties-ink 1.0s both; }
.la-table-properties:hover .la-table-properties__run-1, .la-table-properties.la-on .la-table-properties__run-1 { animation: la-table-properties-run-1 1.0s both; }
.la-table-properties:hover .la-table-properties__run-2, .la-table-properties.la-on .la-table-properties__run-2 { animation: la-table-properties-run-2 1.0s both; }
.la-table-properties:hover .la-table-properties__run-3, .la-table-properties.la-on .la-table-properties__run-3 { animation: la-table-properties-run-3 1.0s both; }
@keyframes la-table-properties-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 0; }
}
@keyframes la-table-properties-run-1 {
  0%, 2% { transform: translateX(-19px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29%, 52% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  80%, 98.5% { transform: translateX(19px); animation-timing-function: steps(1, end); }
  99%, 100% { transform: none; }
}
@keyframes la-table-properties-run-2 {
  0%, 11% { transform: translateX(-19px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38%, 61% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  89%, 98.5% { transform: translateX(19px); animation-timing-function: steps(1, end); }
  99%, 100% { transform: none; }
}
@keyframes la-table-properties-run-3 {
  0%, 20% { transform: translateX(-19px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47%, 70% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  98% { transform: translateX(19px); animation-timing-function: steps(1, end); }
  99%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-table-properties .la-table-properties__fx-ink, .la-table-properties .la-table-properties__run-1, .la-table-properties .la-table-properties__run-2, .la-table-properties .la-table-properties__run-3 { animation: none !important; } }
`

export function TablePropertiesIcon({ size = 24, animate, className, ...props }: TablePropertiesIconProps) {
  const id = `la-table-properties-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-table-properties${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-table`}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </clipPath>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <g className="la-table-properties__run-1">
              <rect className="la-table-properties__fx-ink" x="3" y="2.9" width="18" height="6.2" />
            </g>
            <g className="la-table-properties__run-2">
              <rect className="la-table-properties__fx-ink" x="3" y="8.9" width="18" height="6.2" />
            </g>
            <g className="la-table-properties__run-3">
              <rect className="la-table-properties__fx-ink" x="3" y="14.9" width="18" height="6.2" />
            </g>
          </g>
        </mask>
        <mask id={`${id}-line`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M15 4v16" stroke="#000" strokeLinecap="butt" />
        </mask>
      </defs>
      <g mask={`url(#${id}-dry)`}>
        <path d="M15 3v18" />
      </g>
      <g mask={`url(#${id}-line)`}>
        <g clipPath={`url(#${id}-table)`} fill="currentColor" stroke="none">
          <g className="la-table-properties__run-1">
            <rect className="la-table-properties__fx-ink" x="3" y="2.9" width="18" height="6.2" />
          </g>
          <g className="la-table-properties__run-2">
            <rect className="la-table-properties__fx-ink" x="3" y="8.9" width="18" height="6.2" />
          </g>
          <g className="la-table-properties__run-3">
            <rect className="la-table-properties__fx-ink" x="3" y="14.9" width="18" height="6.2" />
          </g>
        </g>
        <path d="M21 9H3" />
        <path d="M21 15H3" />
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export default TablePropertiesIcon
