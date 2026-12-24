import { type SVGProps, useId } from 'react'

export interface CirclePlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more: the plus is pressed in, then its four arms shoot out together and push ink ahead of them to the ring,
// until the button is solid round a white plus; the ink clears from the middle.
const css = `
.la-circle-plus .la-circle-plus__plus, .la-circle-plus .la-circle-plus__fx-ink, .la-circle-plus .la-circle-plus__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-plus .la-circle-plus__fx-ink, .la-circle-plus .la-circle-plus__hole { transform: scale(0); }
.la-circle-plus:hover .la-circle-plus__plus, .la-circle-plus.la-on .la-circle-plus__plus { animation: la-circle-plus-plus 0.98s both; }
.la-circle-plus:hover .la-circle-plus__fx-ink, .la-circle-plus.la-on .la-circle-plus__fx-ink { animation: la-circle-plus-ink 0.98s both; }
.la-circle-plus:hover .la-circle-plus__hole, .la-circle-plus.la-on .la-circle-plus__hole { animation: la-circle-plus-hole 0.98s both; }
@keyframes la-circle-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.37%, 24.49% { transform: scale(0.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.88%, 63.27% { transform: scale(1.25); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.84%, 100% { transform: none; }
}
@keyframes la-circle-plus-ink {
  0%, 24.49% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  43.88% { transform: none; animation-timing-function: steps(1, end); }
  96.12%, 100% { transform: scale(0); }
}
@keyframes la-circle-plus-hole {
  0%, 63.27% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92% { transform: scale(1.02); animation-timing-function: steps(1, end); }
  96.12%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-circle-plus .la-circle-plus__plus, .la-circle-plus .la-circle-plus__fx-ink, .la-circle-plus .la-circle-plus__hole { animation: none !important; } }
`

export function CirclePlusIcon({ size = 24, animate, className, ...props }: CirclePlusIconProps) {
  const id = `la-circle-plus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-circle-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-circle-plus__plus" stroke="#000" d="M12 8v8M8 12h8" />
          <circle className="la-circle-plus__hole" cx="12" cy="12" r="9.5" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-circle-plus__fx-ink" cx="12" cy="12" r="9.5" fill="#000" stroke="none" />
          <circle className="la-circle-plus__hole" cx="12" cy="12" r="9.5" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g mask={`url(#${id}-bare)`}>
        <g className="la-circle-plus__plus">
          <path d="M8 12h8" />
          <path d="M12 8v8" />
        </g>
      </g>
      <g mask={`url(#${id}-ink)`}>
        <circle className="la-circle-plus__fx-ink" cx="12" cy="12" r="9.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CirclePlusIcon
