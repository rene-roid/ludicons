import type { SVGProps } from 'react'

export interface ChevronsLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Skip ahead: the back chevron winds back, rushes left into the front one, stretching, and stops dead just short of
// touching it; the blow knocks the front chevron on ahead, the back one springs off and both ease back into step.
// The same ram as circle-chevrons-left, with a longer knock because there is no ring in the way.
const css = `
.la-chevrons-left .la-chevrons-left__rear { transform-box: view-box; transform-origin: 13px 12px; }
.la-chevrons-left:hover .la-chevrons-left__rear, .la-chevrons-left.la-on .la-chevrons-left__rear { animation: la-chevrons-left-ram 1s both; }
.la-chevrons-left:hover .la-chevrons-left__front, .la-chevrons-left.la-on .la-chevrons-left__front { animation: la-chevrons-left-knock 1s both; }
@keyframes la-chevrons-left-ram {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24% { transform: translateX(2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33% { transform: translateX(-2.5px) scale(1.08, .96); animation-timing-function: linear; }
  35.5% { transform: translateX(-2.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: translateX(-2px); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@keyframes la-chevrons-left-knock {
  0%, 35.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 54% { transform: translateX(-3px); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-left .la-chevrons-left__rear, .la-chevrons-left .la-chevrons-left__front { animation: none !important; } }
`

export function ChevronsLeftIcon({ size = 24, animate, className, ...props }: ChevronsLeftIconProps) {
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
      className={`la-chevrons-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-left__rear" d="m18 17-5-5 5-5" />
      <path className="la-chevrons-left__front" d="m11 17-5-5 5-5" />
    </svg>
  )
}

export default ChevronsLeftIcon
