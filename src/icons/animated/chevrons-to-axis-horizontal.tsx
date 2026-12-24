import type { SVGProps } from 'react'

export interface ChevronsToAxisHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pressed flat onto the axis (the opposite of chevrons-from-axis): the axis rises like dough into a thick solid block
// while the chevrons back off, then they come down on it from both sides and squash it flat to a thin line, stay
// clamped a moment and ease home.
const css = `
.la-chevrons-to-axis-horizontal .la-chevrons-to-axis-horizontal__fx-slab { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-chevrons-to-axis-horizontal:hover .la-chevrons-to-axis-horizontal__first, .la-chevrons-to-axis-horizontal.la-on .la-chevrons-to-axis-horizontal__first { animation: la-chevrons-to-axis-horizontal-first 1.05s both; }
.la-chevrons-to-axis-horizontal:hover .la-chevrons-to-axis-horizontal__second, .la-chevrons-to-axis-horizontal.la-on .la-chevrons-to-axis-horizontal__second { animation: la-chevrons-to-axis-horizontal-second 1.05s both; }
.la-chevrons-to-axis-horizontal:hover .la-chevrons-to-axis-horizontal__fx-slab, .la-chevrons-to-axis-horizontal.la-on .la-chevrons-to-axis-horizontal__fx-slab { animation: la-chevrons-to-axis-horizontal-slab 1.05s both; }
@keyframes la-chevrons-to-axis-horizontal-first {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.43%, 41.9% { transform: translate(0px, 1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.33%, 64.76% { transform: translate(0px, -2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-chevrons-to-axis-horizontal-second {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.43%, 41.9% { transform: translate(0px, -1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.33%, 64.76% { transform: translate(0px, 2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-chevrons-to-axis-horizontal-slab {
  0% { opacity: 0; transform: scaleY(0.29); animation-timing-function: steps(1, end); }
  3.81% { opacity: 1; transform: scaleY(0.29); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.43%, 44.76% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.33% { opacity: 1; transform: scaleY(0.29); animation-timing-function: steps(1, end); }
  53.43%, 100% { opacity: 0; transform: scaleY(0.29); }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-to-axis-horizontal .la-chevrons-to-axis-horizontal__first, .la-chevrons-to-axis-horizontal .la-chevrons-to-axis-horizontal__second, .la-chevrons-to-axis-horizontal .la-chevrons-to-axis-horizontal__fx-slab { animation: none !important; } }
`

export function ChevronsToAxisHorizontalIcon({ size = 24, animate, className, ...props }: ChevronsToAxisHorizontalIconProps) {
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
      className={`la-chevrons-to-axis-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M22 12H2" />
      <rect className="la-chevrons-to-axis-horizontal__fx-slab" fill="currentColor" stroke="none" x="1" y="8.5" width="22" height="7" rx="1.2" />
      <path className="la-chevrons-to-axis-horizontal__first" d="m16 21-4-4-4 4" />
      <path className="la-chevrons-to-axis-horizontal__second" d="m16 3-4 4-4-4" />
    </svg>
  )
}

export default ChevronsToAxisHorizontalIcon
