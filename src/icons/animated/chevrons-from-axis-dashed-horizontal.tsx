import type { SVGProps } from 'react'

export interface ChevronsFromAxisDashedHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened up from the axis (the opposite of chevrons-to-axis): the chevrons are drawn in close to the axis, then each
// dash of the axis bursts open into a thick solid block and throws them outward, as if space were being made; it stays
// open a moment, then closes to a thin line again and they ease home.
const css = `
.la-chevrons-from-axis-dashed-horizontal .la-chevrons-from-axis-dashed-horizontal__fx-slab { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-chevrons-from-axis-dashed-horizontal:hover .la-chevrons-from-axis-dashed-horizontal__first, .la-chevrons-from-axis-dashed-horizontal.la-on .la-chevrons-from-axis-dashed-horizontal__first { animation: la-chevrons-from-axis-dashed-horizontal-first 1.05s both; }
.la-chevrons-from-axis-dashed-horizontal:hover .la-chevrons-from-axis-dashed-horizontal__second, .la-chevrons-from-axis-dashed-horizontal.la-on .la-chevrons-from-axis-dashed-horizontal__second { animation: la-chevrons-from-axis-dashed-horizontal-second 1.05s both; }
.la-chevrons-from-axis-dashed-horizontal:hover .la-chevrons-from-axis-dashed-horizontal__fx-slab, .la-chevrons-from-axis-dashed-horizontal.la-on .la-chevrons-from-axis-dashed-horizontal__fx-slab { animation: la-chevrons-from-axis-dashed-horizontal-slab 1.05s both; }
@keyframes la-chevrons-from-axis-dashed-horizontal-first {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 25.71% { transform: translate(0px, -2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.95%, 66.67% { transform: translate(0px, 1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-chevrons-from-axis-dashed-horizontal-second {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 25.71% { transform: translate(0px, 2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.95%, 66.67% { transform: translate(0px, -1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-chevrons-from-axis-dashed-horizontal-slab {
  0% { opacity: 0; transform: scaleY(0.25); animation-timing-function: steps(1, end); }
  25.71% { opacity: 1; transform: scaleY(0.25); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.95%, 66.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.71% { opacity: 1; transform: scaleY(0.25); animation-timing-function: steps(1, end); }
  85.81%, 100% { opacity: 0; transform: scaleY(0.25); }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-from-axis-dashed-horizontal .la-chevrons-from-axis-dashed-horizontal__first, .la-chevrons-from-axis-dashed-horizontal .la-chevrons-from-axis-dashed-horizontal__second, .la-chevrons-from-axis-dashed-horizontal .la-chevrons-from-axis-dashed-horizontal__fx-slab { animation: none !important; } }
`

export function ChevronsFromAxisDashedHorizontalIcon({ size = 24, animate, className, ...props }: ChevronsFromAxisDashedHorizontalIconProps) {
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
      className={`la-chevrons-from-axis-dashed-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M10 12H8" />
      <path d="M16 12h-2" />
      <path d="M22 12h-2" />
      <path d="M4 12H2" />
      <rect className="la-chevrons-from-axis-dashed-horizontal__fx-slab" fill="currentColor" stroke="none" x="1" y="8" width="4" height="8" rx="1.2" />
      <rect className="la-chevrons-from-axis-dashed-horizontal__fx-slab" fill="currentColor" stroke="none" x="7" y="8" width="4" height="8" rx="1.2" />
      <rect className="la-chevrons-from-axis-dashed-horizontal__fx-slab" fill="currentColor" stroke="none" x="13" y="8" width="4" height="8" rx="1.2" />
      <rect className="la-chevrons-from-axis-dashed-horizontal__fx-slab" fill="currentColor" stroke="none" x="19" y="8" width="4" height="8" rx="1.2" />
      <path className="la-chevrons-from-axis-dashed-horizontal__first" d="m8 17 4 4 4-4" />
      <path className="la-chevrons-from-axis-dashed-horizontal__second" d="m8 7 4-4 4 4" />
    </svg>
  )
}

export default ChevronsFromAxisDashedHorizontalIcon
