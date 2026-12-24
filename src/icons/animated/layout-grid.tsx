import type { SVGProps } from 'react'

export interface LayoutGridIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Resized: the crossing of the gutters is dragged down to one corner and up to the other, so the first tile grows big while the
// rest make room for it, then the last one, and the grid comes back even. The tiles change size by their own width and height,
// so their lines keep their weight.
const css = `
.la-layout-grid:hover .la-layout-grid__tl, .la-layout-grid.la-on .la-layout-grid__tl { animation: la-layout-grid-tl 0.95s both; }
.la-layout-grid:hover .la-layout-grid__tr, .la-layout-grid.la-on .la-layout-grid__tr { animation: la-layout-grid-tr 0.95s both; }
.la-layout-grid:hover .la-layout-grid__br, .la-layout-grid.la-on .la-layout-grid__br { animation: la-layout-grid-br 0.95s both; }
.la-layout-grid:hover .la-layout-grid__bl, .la-layout-grid.la-on .la-layout-grid__bl { animation: la-layout-grid-bl 0.95s both; }
@keyframes la-layout-grid-tl {
  0% { x: 3px; y: 3px; width: 7px; height: 7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { x: 3px; y: 3px; width: 11px; height: 11px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.579% { x: 3px; y: 3px; width: 11px; height: 11px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.263% { x: 3px; y: 3px; width: 3px; height: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.789% { x: 3px; y: 3px; width: 3px; height: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.895%, 100% { x: 3px; y: 3px; width: 7px; height: 7px; }
}
@keyframes la-layout-grid-tr {
  0% { x: 14px; y: 3px; width: 7px; height: 7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { x: 18px; y: 3px; width: 3px; height: 11px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.579% { x: 18px; y: 3px; width: 3px; height: 11px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.263% { x: 10px; y: 3px; width: 11px; height: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.789% { x: 10px; y: 3px; width: 11px; height: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.895%, 100% { x: 14px; y: 3px; width: 7px; height: 7px; }
}
@keyframes la-layout-grid-br {
  0% { x: 14px; y: 14px; width: 7px; height: 7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { x: 18px; y: 18px; width: 3px; height: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.579% { x: 18px; y: 18px; width: 3px; height: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.263% { x: 10px; y: 10px; width: 11px; height: 11px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.789% { x: 10px; y: 10px; width: 11px; height: 11px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.895%, 100% { x: 14px; y: 14px; width: 7px; height: 7px; }
}
@keyframes la-layout-grid-bl {
  0% { x: 3px; y: 14px; width: 7px; height: 7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { x: 3px; y: 18px; width: 11px; height: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.579% { x: 3px; y: 18px; width: 11px; height: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.263% { x: 3px; y: 10px; width: 3px; height: 11px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.789% { x: 3px; y: 10px; width: 3px; height: 11px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.895%, 100% { x: 3px; y: 14px; width: 7px; height: 7px; }
}
@media (prefers-reduced-motion: reduce) { .la-layout-grid .la-layout-grid__tl, .la-layout-grid .la-layout-grid__tr, .la-layout-grid .la-layout-grid__br, .la-layout-grid .la-layout-grid__bl { animation: none !important; } }
`

export function LayoutGridIcon({ size = 24, animate, className, ...props }: LayoutGridIconProps) {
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
      className={`la-layout-grid${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-layout-grid__tl" width="7" height="7" x="3" y="3" rx="1" />
      <rect className="la-layout-grid__tr" width="7" height="7" x="14" y="3" rx="1" />
      <rect className="la-layout-grid__br" width="7" height="7" x="14" y="14" rx="1" />
      <rect className="la-layout-grid__bl" width="7" height="7" x="3" y="14" rx="1" />
    </svg>
  )
}

export default LayoutGridIcon
