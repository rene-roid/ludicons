import { type SVGProps, useId } from 'react'

export interface SquarePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more: the plus is pressed in, then its four arms shoot out together and push ink ahead of them to the frame,
// until the button is solid round a white plus; the ink clears from the middle.
const css = `
.la-square-plus .la-square-plus__plus, .la-square-plus .la-square-plus__fx-ink, .la-square-plus .la-square-plus__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-plus .la-square-plus__fx-ink, .la-square-plus .la-square-plus__hole { transform: scale(0); }
.la-square-plus:hover .la-square-plus__plus, .la-square-plus.la-on .la-square-plus__plus { animation: la-square-plus-plus 0.98s both; }
.la-square-plus:hover .la-square-plus__fx-ink, .la-square-plus.la-on .la-square-plus__fx-ink { animation: la-square-plus-ink 0.98s both; }
.la-square-plus:hover .la-square-plus__hole, .la-square-plus.la-on .la-square-plus__hole { animation: la-square-plus-hole 0.98s both; }
@keyframes la-square-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.37%, 24.49% { transform: scale(0.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.88%, 63.27% { transform: scale(1.25); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.84%, 100% { transform: none; }
}
@keyframes la-square-plus-ink {
  0%, 24.49% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  43.88% { transform: none; animation-timing-function: steps(1, end); }
  96.12%, 100% { transform: scale(0); }
}
@keyframes la-square-plus-hole {
  0%, 63.27% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92% { transform: scale(1.02); animation-timing-function: steps(1, end); }
  96.12%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-square-plus .la-square-plus__plus, .la-square-plus .la-square-plus__fx-ink, .la-square-plus .la-square-plus__hole { animation: none !important; } }
`

export function SquarePlusIcon({ size = 24, animate, className, ...props }: SquarePlusIconProps) {
  const id = `la-square-plus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-square-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-square-plus__plus" stroke="#000" d="M12 8v8M8 12h8" />
          <rect className="la-square-plus__hole" x="3.5" y="3.5" width="17" height="17" rx="1.5" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-square-plus__fx-ink" x="3.5" y="3.5" width="17" height="17" rx="1.5" fill="#000" stroke="none" />
          <rect className="la-square-plus__hole" x="3.5" y="3.5" width="17" height="17" rx="1.5" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <g mask={`url(#${id}-bare)`}>
        <g className="la-square-plus__plus">
          <path d="M8 12h8" />
          <path d="M12 8v8" />
        </g>
      </g>
      <g mask={`url(#${id}-ink)`}>
        <rect className="la-square-plus__fx-ink" x="3.5" y="3.5" width="17" height="17" rx="1.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default SquarePlusIcon
