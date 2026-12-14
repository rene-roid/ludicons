import type { SVGProps } from 'react'

export interface ChevronsLeftRightEllipsisIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Data through the link: the three dots shuffle one place to the right like a queue, front first: the front dot slips into
// the right chevron's mouth and fades, the middle and back dots step up after it, and a new dot slides out of the left
// chevron into the back place.
// The dots are 4u apart, so each one lands exactly on the next one's place; on the last frame they hand back to their own.
const css = `
.la-chevrons-left-right-ellipsis:hover .la-chevrons-left-right-ellipsis__d16, .la-chevrons-left-right-ellipsis.la-on .la-chevrons-left-right-ellipsis__d16 { animation: la-chevrons-left-right-ellipsis-front 1.1s both; }
.la-chevrons-left-right-ellipsis:hover .la-chevrons-left-right-ellipsis__d12, .la-chevrons-left-right-ellipsis.la-on .la-chevrons-left-right-ellipsis__d12 { animation: la-chevrons-left-right-ellipsis-middle 1.1s both; }
.la-chevrons-left-right-ellipsis:hover .la-chevrons-left-right-ellipsis__d8, .la-chevrons-left-right-ellipsis.la-on .la-chevrons-left-right-ellipsis__d8 { animation: la-chevrons-left-right-ellipsis-back 1.1s both; }
@keyframes la-chevrons-left-right-ellipsis-front {
  0%, 6% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  30% { transform: translateX(3.5px); opacity: 0; }
  30.1%, 56% { transform: translateX(-11.5px); opacity: 0; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  80%, 99.9% { transform: translateX(-8px); opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 1; }
}
@keyframes la-chevrons-left-right-ellipsis-middle {
  0%, 18% { transform: none; animation-timing-function: ease-in-out; }
  46%, 99.9% { transform: translateX(4px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-chevrons-left-right-ellipsis-back {
  0%, 30% { transform: none; animation-timing-function: ease-in-out; }
  58%, 99.9% { transform: translateX(4px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-left-right-ellipsis .la-chevrons-left-right-ellipsis__d16, .la-chevrons-left-right-ellipsis .la-chevrons-left-right-ellipsis__d12, .la-chevrons-left-right-ellipsis .la-chevrons-left-right-ellipsis__d8 { animation: none !important; } }
`

export function ChevronsLeftRightEllipsisIcon({ size = 24, animate, className, ...props }: ChevronsLeftRightEllipsisIconProps) {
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
      className={`la-chevrons-left-right-ellipsis${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-left-right-ellipsis__d12" d="M12 12h.01" />
      <path className="la-chevrons-left-right-ellipsis__d16" d="M16 12h.01" />
      <path d="m17 7 5 5-5 5" />
      <path d="m7 7-5 5 5 5" />
      <path className="la-chevrons-left-right-ellipsis__d8" d="M8 12h.01" />
    </svg>
  )
}

export default ChevronsLeftRightEllipsisIcon
