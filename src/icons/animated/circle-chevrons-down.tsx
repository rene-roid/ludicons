import type { SVGProps } from 'react'

export interface CircleChevronsDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Skip ahead (shared by the circle-chevrons): the back chevron winds back, then rushes down into the front one,
// stretching as it goes, and stops dead against it; the blow knocks the front chevron on ahead, the
// back one springs straight off (a held contact reads as one thick chevron), and both ease back into step.
// At contact their arms are about .9u apart, so the pair never blurs into one thick chevron. The
// front one stops about 1.4u short of the ring, so it never runs into it.
const css = `
.la-circle-chevrons-down .la-circle-chevrons-down__rear { transform-box: view-box; transform-origin: 12px 11px; }
.la-circle-chevrons-down:hover .la-circle-chevrons-down__rear, .la-circle-chevrons-down.la-on .la-circle-chevrons-down__rear { animation: la-circle-chevrons-down-ram 1s both; }
.la-circle-chevrons-down:hover .la-circle-chevrons-down__lead, .la-circle-chevrons-down.la-on .la-circle-chevrons-down__lead { animation: la-circle-chevrons-down-knock 1s both; }
@keyframes la-circle-chevrons-down-ram {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33% { transform: translateY(1.5px) scale(0.96, 1.08); animation-timing-function: linear; }
  35.5% { transform: translateY(1.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: translateY(1px); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@keyframes la-circle-chevrons-down-knock {
  0%, 35.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 54% { transform: translateY(1.6px); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-chevrons-down .la-circle-chevrons-down__rear, .la-circle-chevrons-down .la-circle-chevrons-down__lead { animation: none !important; } }
`

export function CircleChevronsDownIcon({ size = 24, animate, className, ...props }: CircleChevronsDownIconProps) {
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
      className={`la-circle-chevrons-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-circle-chevrons-down__lead" d="m9 14 3 3 3-3" />
      <path className="la-circle-chevrons-down__rear" d="m9 8 3 3 3-3" />
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleChevronsDownIcon
