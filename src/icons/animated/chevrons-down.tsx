import type { SVGProps } from 'react'

export interface ChevronsDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Skip ahead: the back chevron winds back, rushes down into the front one, stretching, and stops dead just short of
// touching it; the blow knocks the front chevron on ahead, the back one springs off and both ease back into step.
// The same ram as circle-chevrons-down, with a longer knock because there is no ring in the way.
const css = `
.la-chevrons-down .la-chevrons-down__rear { transform-box: view-box; transform-origin: 12px 11px; }
.la-chevrons-down:hover .la-chevrons-down__rear, .la-chevrons-down.la-on .la-chevrons-down__rear { animation: la-chevrons-down-ram 1s both; }
.la-chevrons-down:hover .la-chevrons-down__front, .la-chevrons-down.la-on .la-chevrons-down__front { animation: la-chevrons-down-knock 1s both; }
@keyframes la-chevrons-down-ram {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33% { transform: translateY(2.5px) scale(.96, 1.08); animation-timing-function: linear; }
  35.5% { transform: translateY(2.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: translateY(2px); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@keyframes la-chevrons-down-knock {
  0%, 35.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 54% { transform: translateY(3px); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-down .la-chevrons-down__rear, .la-chevrons-down .la-chevrons-down__front { animation: none !important; } }
`

export function ChevronsDownIcon({ size = 24, animate, className, ...props }: ChevronsDownIconProps) {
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
      className={`la-chevrons-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-down__rear" d="m7 6 5 5 5-5" />
      <path className="la-chevrons-down__front" d="m7 13 5 5 5-5" />
    </svg>
  )
}

export default ChevronsDownIcon
