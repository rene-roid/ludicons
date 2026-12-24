import { type SVGProps, useId } from 'react'

export interface RectangleHorizontalPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more: the plus is pressed in, springs back and pushes ink out from the middle until the card is solid with a
// white plus on it, and then the ink clears from the middle.
const css = `
.la-rectangle-horizontal-plus .la-rectangle-horizontal-plus__plus, .la-rectangle-horizontal-plus .la-rectangle-horizontal-plus__fx-ink, .la-rectangle-horizontal-plus .la-rectangle-horizontal-plus__fx-hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-rectangle-horizontal-plus .la-rectangle-horizontal-plus__fx-ink, .la-rectangle-horizontal-plus .la-rectangle-horizontal-plus__fx-hole { transform: scale(0); }
.la-rectangle-horizontal-plus:hover .la-rectangle-horizontal-plus__plus, .la-rectangle-horizontal-plus.la-on .la-rectangle-horizontal-plus__plus { animation: la-rectangle-horizontal-plus-plus 0.95s both; }
.la-rectangle-horizontal-plus:hover .la-rectangle-horizontal-plus__fx-ink, .la-rectangle-horizontal-plus.la-on .la-rectangle-horizontal-plus__fx-ink { animation: la-rectangle-horizontal-plus-fx-ink 0.95s both; }
.la-rectangle-horizontal-plus:hover .la-rectangle-horizontal-plus__fx-hole, .la-rectangle-horizontal-plus.la-on .la-rectangle-horizontal-plus__fx-hole { animation: la-rectangle-horizontal-plus-fx-hole 0.95s both; }
@keyframes la-rectangle-horizontal-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.68% { transform: scale(.66); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  34.74%, 100% { transform: none; }
}
@keyframes la-rectangle-horizontal-plus-fx-ink {
  0%, 12.63% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  40% { transform: none; animation-timing-function: steps(1, end); }
  94.74%, 100% { transform: scale(0); }
}
@keyframes la-rectangle-horizontal-plus-fx-hole {
  0%, 58.95% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.68% { transform: none; animation-timing-function: steps(1, end); }
  94.74%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-rectangle-horizontal-plus .la-rectangle-horizontal-plus__plus, .la-rectangle-horizontal-plus .la-rectangle-horizontal-plus__fx-ink, .la-rectangle-horizontal-plus .la-rectangle-horizontal-plus__fx-hole { animation: none !important; } }
`

export function RectangleHorizontalPlusIcon({ size = 24, animate, className, ...props }: RectangleHorizontalPlusIconProps) {
  const id = `la-rectangle-horizontal-plus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-rectangle-horizontal-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-rectangle-horizontal-plus__plus" stroke="#000">
            <path d="M12 9v6" />
            <path d="M9 12h6" />
          </g>
          <rect className="la-rectangle-horizontal-plus__fx-hole" x="2.5" y="5.5" width="19" height="13" rx="1.5" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-rectangle-horizontal-plus__fx-ink" x="2.5" y="5.5" width="19" height="13" rx="1.5" fill="#000" stroke="none" />
          <rect className="la-rectangle-horizontal-plus__fx-hole" x="2.5" y="5.5" width="19" height="13" rx="1.5" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-bare)`}>
        <g className="la-rectangle-horizontal-plus__plus">
          <path d="M12 9v6" />
          <path d="M9 12h6" />
        </g>
      </g>
      <g mask={`url(#${id}-ink)`}>
        <rect className="la-rectangle-horizontal-plus__fx-ink" x="2.5" y="5.5" width="19" height="13" rx="1.5" fill="currentColor" stroke="none" />
      </g>
      <rect x="2" y="5" width="20" height="14" rx="2" />
    </svg>
  )
}

export default RectangleHorizontalPlusIcon
