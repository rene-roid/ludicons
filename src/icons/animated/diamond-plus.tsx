import { type SVGProps, useId } from 'react'

export interface DiamondPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more: the plus is pressed in, then its four arms shoot out together and push ink ahead of them to the outline, until the
// diamond is solid round a white plus; the ink clears from the middle (same as circle-plus).
const css = `
.la-diamond-plus .la-diamond-plus__plus, .la-diamond-plus .la-diamond-plus__fx-ink, .la-diamond-plus .la-diamond-plus__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-diamond-plus .la-diamond-plus__fx-ink, .la-diamond-plus .la-diamond-plus__hole { transform: scale(0); }
.la-diamond-plus:hover .la-diamond-plus__plus, .la-diamond-plus.la-on .la-diamond-plus__plus { animation: la-diamond-plus-plus 0.98s both; }
.la-diamond-plus:hover .la-diamond-plus__fx-ink, .la-diamond-plus.la-on .la-diamond-plus__fx-ink { animation: la-diamond-plus-ink 0.98s both; }
.la-diamond-plus:hover .la-diamond-plus__hole, .la-diamond-plus.la-on .la-diamond-plus__hole { animation: la-diamond-plus-hole 0.98s both; }
@keyframes la-diamond-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.37%, 24.49% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.88%, 63.27% { transform: scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.84%, 100% { transform: none; }
}
@keyframes la-diamond-plus-ink {
  0%, 24.49% { transform: scale(0); animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  43.88% { transform: none; animation-timing-function: steps(1, end); }
  96.12%, 100% { transform: scale(0); }
}
@keyframes la-diamond-plus-hole {
  0%, 63.27% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92% { transform: scale(1.01); animation-timing-function: steps(1, end); }
  96.12%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-diamond-plus .la-diamond-plus__plus, .la-diamond-plus .la-diamond-plus__fx-ink, .la-diamond-plus .la-diamond-plus__hole { animation: none !important; } }
`

export function DiamondPlusIcon({ size = 24, animate, className, ...props }: DiamondPlusIconProps) {
  const id = `la-diamond-plus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-diamond-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-diamond-plus__plus" stroke="#000" d="M12 8v8M8 12h8" />
          <path className="la-diamond-plus__hole" fill="#000" stroke="none" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-diamond-plus__fx-ink" fill="#000" stroke="none" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
          <path className="la-diamond-plus__hole" fill="#fff" stroke="none" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
        </mask>
      </defs>
      <path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
      <g mask={`url(#${id}-bare)`}>
        <g className="la-diamond-plus__plus">
          <path d="M12 8v8" />
          <path d="M8 12h8" />
        </g>
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-diamond-plus__fx-ink" fill="currentColor" stroke="none" d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" />
      </g>
    </svg>
  )
}

export default DiamondPlusIcon
