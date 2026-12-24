import { type SVGProps, useId } from 'react'

export interface RectangleVerticalArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Going down: ink floods the panel from the top as the arrow drops out through the bottom, white on black, and the
// next one comes in behind it and stops in the middle; then the ink runs out the same way.
const css = `
.la-rectangle-vertical-arrow-down .la-rectangle-vertical-arrow-down__fx-ink { transform: translateY(-22px); }
.la-rectangle-vertical-arrow-down .la-rectangle-vertical-arrow-down__fx-next { opacity: 0; }
.la-rectangle-vertical-arrow-down .la-rectangle-vertical-arrow-down__fx-ink { opacity: 0; }
.la-rectangle-vertical-arrow-down:hover .la-rectangle-vertical-arrow-down__run, .la-rectangle-vertical-arrow-down.la-on .la-rectangle-vertical-arrow-down__run { animation: la-rectangle-vertical-arrow-down-run 1s both; }
.la-rectangle-vertical-arrow-down:hover .la-rectangle-vertical-arrow-down__fx-ink, .la-rectangle-vertical-arrow-down.la-on .la-rectangle-vertical-arrow-down__fx-ink { animation: la-rectangle-vertical-arrow-down-fx-ink 1s both; }
.la-rectangle-vertical-arrow-down:hover .la-rectangle-vertical-arrow-down__fx-next, .la-rectangle-vertical-arrow-down.la-on .la-rectangle-vertical-arrow-down__fx-next { animation: la-rectangle-vertical-arrow-down-fx-next 1s both; }
@keyframes la-rectangle-vertical-arrow-down-run {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17% { transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.5, 0, .25, 1); }
  70%, 96% { transform: translateY(17px); animation-timing-function: steps(1, end); }
  96.2%, 100% { transform: none; }
}
@keyframes la-rectangle-vertical-arrow-down-fx-ink {
  0%, 6% { opacity: 1; transform: translateY(-22px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29%, 66% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { opacity: 1; transform: translateY(22px); }
}
@keyframes la-rectangle-vertical-arrow-down-fx-next {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  96.2%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-rectangle-vertical-arrow-down .la-rectangle-vertical-arrow-down__run, .la-rectangle-vertical-arrow-down .la-rectangle-vertical-arrow-down__fx-ink, .la-rectangle-vertical-arrow-down .la-rectangle-vertical-arrow-down__fx-next { animation: none !important; } }
`

export function RectangleVerticalArrowDownIcon({ size = 24, animate, className, ...props }: RectangleVerticalArrowDownIconProps) {
  const id = `la-rectangle-vertical-arrow-down-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-rectangle-vertical-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="14" height="20" x="5" y="2" rx="2" fill="#fff" stroke="none" />
          <rect className="la-rectangle-vertical-arrow-down__fx-ink" width="24" height="20" x="0" y="2" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="14" height="20" x="5" y="2" rx="2" fill="#fff" stroke="none" />
          <g className="la-rectangle-vertical-arrow-down__run" stroke="#000">
            <path d="M12 15V9" />
            <path d="m15 12-3 3-3-3" />
            <path className="la-rectangle-vertical-arrow-down__fx-next" d="M12-2v-6M15-5l-3 3-3-3" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-bare)`}>
        <g className="la-rectangle-vertical-arrow-down__run">
          <path d="M12 15V9" />
          <path d="m15 12-3 3-3-3" />
          <path className="la-rectangle-vertical-arrow-down__fx-next" d="M12-2v-6M15-5l-3 3-3-3" />
        </g>
      </g>
      <g mask={`url(#${id}-ink)`}>
        <rect className="la-rectangle-vertical-arrow-down__fx-ink" width="24" height="20" x="0" y="2" fill="currentColor" stroke="none" />
      </g>
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
    </svg>
  )
}

export default RectangleVerticalArrowDownIcon
