import { type SVGProps, useId } from 'react'

export interface CannabisIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ink rises out of the stem and runs through the leaf into every fingertip, fills it for a moment and runs out through
// the tips again.
const css = `
.la-cannabis .la-cannabis__fx-ink { opacity: 0; }
.la-cannabis .la-cannabis__rise, .la-cannabis .la-cannabis__empty { transform-box: view-box; transform-origin: 12px 18px; }
.la-cannabis:hover .la-cannabis__fx-ink, .la-cannabis.la-on .la-cannabis__fx-ink { animation: la-cannabis-fx-ink 1s both; }
.la-cannabis:hover .la-cannabis__rise, .la-cannabis.la-on .la-cannabis__rise { animation: la-cannabis-rise 1s both; }
.la-cannabis:hover .la-cannabis__empty, .la-cannabis.la-on .la-cannabis__empty { animation: la-cannabis-empty 1s both; }
@keyframes la-cannabis-fx-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; }
}
@keyframes la-cannabis-rise {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  40%, 100% { transform: none; }
}
@keyframes la-cannabis-empty {
  0%, 52% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cannabis .la-cannabis__fx-ink, .la-cannabis .la-cannabis__rise, .la-cannabis .la-cannabis__empty { animation: none !important; } }
`

export function CannabisIcon({ size = 24, animate, className, ...props }: CannabisIconProps) {
  const id = `la-cannabis-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-cannabis${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-sap`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-cannabis__rise" cx="12" cy="18" r="17" fill="#fff" stroke="none" />
          <circle className="la-cannabis__empty" cx="12" cy="18" r="17" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M12 22v-4" />
      <path d="M7 12c-1.5 0-4.5 1.5-5 3 3.5 1.5 6 1 6 1-1.5 1.5-2 3.5-2 5 2.5 0 4.5-1.5 6-3 1.5 1.5 3.5 3 6 3 0-1.5-.5-3.5-2-5 0 0 2.5.5 6-1-.5-1.5-3.5-3-5-3 1.5-1 4-4 4-6-2.5 0-5.5 1.5-7 3 0-2.5-.5-5-2-7-1.5 2-2 4.5-2 7-1.5-1.5-4.5-3-7-3 0 2 2.5 5 4 6" />
      <g mask={`url(#${id}-sap)`}>
        <path className="la-cannabis__fx-ink" fill="currentColor" stroke="none" d="M7 12c-1.5 0-4.5 1.5-5 3 3.5 1.5 6 1 6 1-1.5 1.5-2 3.5-2 5 2.5 0 4.5-1.5 6-3 1.5 1.5 3.5 3 6 3 0-1.5-.5-3.5-2-5 0 0 2.5.5 6-1-.5-1.5-3.5-3-5-3 1.5-1 4-4 4-6-2.5 0-5.5 1.5-7 3 0-2.5-.5-5-2-7-1.5 2-2 4.5-2 7-1.5-1.5-4.5-3-7-3 0 2 2.5 5 4 6" />
      </g>
    </svg>
  )
}

export default CannabisIcon
