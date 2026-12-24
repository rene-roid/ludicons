import { type SVGProps, useId } from 'react'

export interface TableDictionaryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Looked up: a marker runs down the column of keys, row by row, stops on the last one and shoots across to the value
// next to it, so the whole entry is lit; then it clears.
const css = `
.la-table-dictionary__fx-marker { transform-box: view-box; transform-origin: 3px 3px; }
.la-table-dictionary__fx-marker { opacity: 0; }
.la-table-dictionary:hover .la-table-dictionary__fx-marker, .la-table-dictionary.la-on .la-table-dictionary__fx-marker { animation: la-table-dictionary-fx-marker 1s both, la-table-dictionary-fx-marker-show 1s steps(1, end) both; }
@keyframes la-table-dictionary-fx-marker {
  0%, 3% { transform: scaleX(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12%, 20% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  27%, 34% { transform: translateY(6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  41%, 48% { transform: translateY(12px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59%, 73% { transform: translateY(12px) scaleX(3); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  90% { transform: translate(18px, 12px) scaleX(0); animation-timing-function: steps(1, end); }
  90.1%, 100% { transform: none; }
}
@keyframes la-table-dictionary-fx-marker-show {
  0% { opacity: 0; }
  3% { opacity: 1; }
  90%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-table-dictionary .la-table-dictionary__fx-marker { animation: none !important; } }
`

export function TableDictionaryIcon({ size = 24, animate, className, ...props }: TableDictionaryIconProps) {
  const id = `la-table-dictionary-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-table-dictionary${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-table`}><rect x="3" y="3" width="18" height="18" rx="2" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-table)`}>
        <path className="la-table-dictionary__fx-marker" d="M3 3h6v6H3z" fill="currentColor" stroke="none" />
      </g>
      <path d="M3 15h18" />
      <path d="M3 9h18" />
      <path d="M9 3v18" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
    </svg>
  )
}

export default TableDictionaryIcon
