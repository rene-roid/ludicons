import type { SVGProps } from 'react'

export interface StretchVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The two boxes shrink to their own content, one short and one longer; then both are pulled out to the full height,
// one right after the other.
const css = `
.la-stretch-vertical:hover .la-stretch-vertical__first, .la-stretch-vertical.la-on .la-stretch-vertical__first { animation: la-stretch-vertical-first 1s both; }
.la-stretch-vertical:hover .la-stretch-vertical__second, .la-stretch-vertical.la-on .la-stretch-vertical__second { animation: la-stretch-vertical-second 1s both; }
@keyframes la-stretch-vertical-first {
  0% { y: 2px; height: 20px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  30%, 42% { y: 9px; height: 6px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  74%, 100% { y: 2px; height: 20px; }
}
@keyframes la-stretch-vertical-second {
  0%, 4% { y: 2px; height: 20px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  34%, 52% { y: 6px; height: 12px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  86%, 100% { y: 2px; height: 20px; }
}
@media (prefers-reduced-motion: reduce) { .la-stretch-vertical .la-stretch-vertical__first, .la-stretch-vertical .la-stretch-vertical__second { animation: none !important; } }
`

export function StretchVerticalIcon({ size = 24, animate, className, ...props }: StretchVerticalIconProps) {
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
      className={`la-stretch-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-stretch-vertical__first" width="6" height="20" x="4" y="2" rx="2" />
      <rect className="la-stretch-vertical__second" width="6" height="20" x="14" y="2" rx="2" />
    </svg>
  )
}

export default StretchVerticalIcon
