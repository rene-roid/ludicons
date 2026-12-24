import { type SVGProps, useId } from 'react'

export interface SheetIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Selecting a range: one cell is picked, the selection is dragged out along its row and down over all six cells,
// stays for a beat and is let go again from the top.
const css = `
.la-sheet .la-sheet__range { transform-box: view-box; transform-origin: 3px 9px; }
.la-sheet .la-sheet__fx-ink { opacity: 0; }
.la-sheet:hover .la-sheet__fx-ink, .la-sheet.la-on .la-sheet__fx-ink { animation: la-sheet-fx-ink 1.05s both; }
.la-sheet:hover .la-sheet__range, .la-sheet.la-on .la-sheet__range { animation: la-sheet-range 1.05s both; }
@keyframes la-sheet-fx-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.9% { opacity: 1; animation-timing-function: steps(1, end); }
  96.19%, 100% { opacity: 0; }
}
@keyframes la-sheet-range {
  0%, 1.9% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.29%, 20% { transform: scale(.3334, .5); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36.19%, 40.95% { transform: scale(1, .5); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  54.29%, 67.62% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24% { transform: translateY(12px) scale(1, .02); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-sheet .la-sheet__fx-ink, .la-sheet .la-sheet__range { animation: none !important; } }
`

export function SheetIcon({ size = 24, animate, className, ...props }: SheetIconProps) {
  const id = `la-sheet-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-sheet${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-range`}>
          <rect className="la-sheet__range" x="3" y="9" width="18" height="12" />
        </clipPath>
        <mask id={`${id}-lines`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth="1.6" d="M3 15h18M9 9v13M15 9v13" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-sheet__fx-ink">
            <rect className="la-sheet__range" x="3" y="9" width="18" height="12" fill="#000" stroke="none" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-bare)`}>
        <line x1="3" x2="21" y1="15" y2="15" />
        <line x1="9" x2="9" y1="9" y2="21" />
        <line x1="15" x2="15" y1="9" y2="21" />
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <line x1="3" x2="21" y1="9" y2="9" />
      <g mask={`url(#${id}-lines)`}>
        <g clipPath={`url(#${id}-range)`}>
          <path className="la-sheet__fx-ink" fill="currentColor" stroke="none" d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </g>
      </g>
    </svg>
  )
}

export default SheetIcon
