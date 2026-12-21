import type { SVGProps } from 'react'

export interface ChevronsRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Skip ahead: the back chevron winds back, rushes right into the front one, stretching, and stops dead just short of
// touching it; the blow knocks the front chevron on ahead, the back one springs off and both ease back into step.
// The same ram as circle-chevrons-right, with a longer knock because there is no ring in the way.
const css = `
.la-chevrons-right .la-chevrons-right__rear { transform-box: view-box; transform-origin: 11px 12px; }
.la-chevrons-right:hover .la-chevrons-right__rear, .la-chevrons-right.la-on .la-chevrons-right__rear { animation: la-chevrons-right-ram 1s both; }
.la-chevrons-right:hover .la-chevrons-right__front, .la-chevrons-right.la-on .la-chevrons-right__front { animation: la-chevrons-right-knock 1s both; }
@keyframes la-chevrons-right-ram {
  0% { transform: none; animation-timing-function: ease-in-out; }
  24% { transform: translateX(-2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33% { transform: translateX(2.5px) scale(1.08, .96); animation-timing-function: linear; }
  35.5% { transform: translateX(2.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: translateX(2px); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@keyframes la-chevrons-right-knock {
  0%, 35.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 54% { transform: translateX(3px); animation-timing-function: ease-in-out; }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-right .la-chevrons-right__rear, .la-chevrons-right .la-chevrons-right__front { animation: none !important; } }
`

export function ChevronsRightIcon({ size = 24, animate, className, ...props }: ChevronsRightIconProps) {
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
      className={`la-chevrons-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-right__rear" d="m6 17 5-5-5-5" />
      <path className="la-chevrons-right__front" d="m13 17 5-5-5-5" />
    </svg>
  )
}

export default ChevronsRightIcon
