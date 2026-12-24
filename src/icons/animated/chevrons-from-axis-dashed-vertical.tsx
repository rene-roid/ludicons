import type { SVGProps } from 'react'

export interface ChevronsFromAxisDashedVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened up from the axis (the opposite of chevrons-to-axis): the chevrons are drawn in close to the axis, then each
// dash of the axis bursts open into a thick solid block and throws them outward, as if space were being made; it stays
// open a moment, then closes to a thin line again and they ease home.
const css = `
.la-chevrons-from-axis-dashed-vertical .la-chevrons-from-axis-dashed-vertical__fx-slab { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-chevrons-from-axis-dashed-vertical:hover .la-chevrons-from-axis-dashed-vertical__first, .la-chevrons-from-axis-dashed-vertical.la-on .la-chevrons-from-axis-dashed-vertical__first { animation: la-chevrons-from-axis-dashed-vertical-first 1.05s both; }
.la-chevrons-from-axis-dashed-vertical:hover .la-chevrons-from-axis-dashed-vertical__second, .la-chevrons-from-axis-dashed-vertical.la-on .la-chevrons-from-axis-dashed-vertical__second { animation: la-chevrons-from-axis-dashed-vertical-second 1.05s both; }
.la-chevrons-from-axis-dashed-vertical:hover .la-chevrons-from-axis-dashed-vertical__fx-slab, .la-chevrons-from-axis-dashed-vertical.la-on .la-chevrons-from-axis-dashed-vertical__fx-slab { animation: la-chevrons-from-axis-dashed-vertical-slab 1.05s both; }
@keyframes la-chevrons-from-axis-dashed-vertical-first {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 25.71% { transform: translate(-2px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.95%, 66.67% { transform: translate(1.4px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-chevrons-from-axis-dashed-vertical-second {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 25.71% { transform: translate(2px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.95%, 66.67% { transform: translate(-1.4px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-chevrons-from-axis-dashed-vertical-slab {
  0% { opacity: 0; transform: scaleX(0.25); animation-timing-function: steps(1, end); }
  25.71% { opacity: 1; transform: scaleX(0.25); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.95%, 66.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.71% { opacity: 1; transform: scaleX(0.25); animation-timing-function: steps(1, end); }
  85.81%, 100% { opacity: 0; transform: scaleX(0.25); }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-from-axis-dashed-vertical .la-chevrons-from-axis-dashed-vertical__first, .la-chevrons-from-axis-dashed-vertical .la-chevrons-from-axis-dashed-vertical__second, .la-chevrons-from-axis-dashed-vertical .la-chevrons-from-axis-dashed-vertical__fx-slab { animation: none !important; } }
`

export function ChevronsFromAxisDashedVerticalIcon({ size = 24, animate, className, ...props }: ChevronsFromAxisDashedVerticalIconProps) {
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
      className={`la-chevrons-from-axis-dashed-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 14v2" />
      <path d="M12 20v2" />
      <path d="M12 2v2" />
      <path d="M12 8v2" />
      <rect className="la-chevrons-from-axis-dashed-vertical__fx-slab" fill="currentColor" stroke="none" x="8" y="1" width="8" height="4" rx="1.2" />
      <rect className="la-chevrons-from-axis-dashed-vertical__fx-slab" fill="currentColor" stroke="none" x="8" y="7" width="8" height="4" rx="1.2" />
      <rect className="la-chevrons-from-axis-dashed-vertical__fx-slab" fill="currentColor" stroke="none" x="8" y="13" width="8" height="4" rx="1.2" />
      <rect className="la-chevrons-from-axis-dashed-vertical__fx-slab" fill="currentColor" stroke="none" x="8" y="19" width="8" height="4" rx="1.2" />
      <path className="la-chevrons-from-axis-dashed-vertical__first" d="m17 8 4 4-4 4" />
      <path className="la-chevrons-from-axis-dashed-vertical__second" d="m7 8-4 4 4 4" />
    </svg>
  )
}

export default ChevronsFromAxisDashedVerticalIcon
