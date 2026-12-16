import type { SVGProps } from 'react'

export interface CircleChevronsLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Skip ahead (shared by the circle-chevrons): the back chevron winds back, then rushes left into the front one,
// stretching as it goes, and stops dead against it; the blow knocks the front chevron on ahead, the
// back one springs straight off (a held contact reads as one thick chevron), and both ease back into step.
// At contact their arms are about .9u apart, so the pair never blurs into one thick chevron. The
// front one stops about 1.4u short of the ring, so it never runs into it.
const css = `
.la-circle-chevrons-left .la-circle-chevrons-left__rear { transform-box: view-box; transform-origin: 13px 12px; }
.la-circle-chevrons-left:hover .la-circle-chevrons-left__rear, .la-circle-chevrons-left.la-on .la-circle-chevrons-left__rear { animation: la-circle-chevrons-left-ram 1s both; }
.la-circle-chevrons-left:hover .la-circle-chevrons-left__lead, .la-circle-chevrons-left.la-on .la-circle-chevrons-left__lead { animation: la-circle-chevrons-left-knock 1s both; }
@keyframes la-circle-chevrons-left-ram {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24% { transform: translateX(2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33% { transform: translateX(-1.5px) scale(1.08, 0.96); animation-timing-function: linear; }
  35.5% { transform: translateX(-1.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: translateX(-1px); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@keyframes la-circle-chevrons-left-knock {
  0%, 35.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 54% { transform: translateX(-1.6px); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-chevrons-left .la-circle-chevrons-left__rear, .la-circle-chevrons-left .la-circle-chevrons-left__lead { animation: none !important; } }
`

export function CircleChevronsLeftIcon({ size = 24, animate, className, ...props }: CircleChevronsLeftIconProps) {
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
      className={`la-circle-chevrons-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-circle-chevrons-left__lead" d="m10 9-3 3 3 3" />
      <path className="la-circle-chevrons-left__rear" d="m16 9-3 3 3 3" />
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleChevronsLeftIcon
