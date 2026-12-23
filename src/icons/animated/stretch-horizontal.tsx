import type { SVGProps } from 'react'

export interface StretchHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The two boxes shrink to their own content, one short and one longer; then both are pulled out to the full width,
// one right after the other.
const css = `
.la-stretch-horizontal:hover .la-stretch-horizontal__first, .la-stretch-horizontal.la-on .la-stretch-horizontal__first { animation: la-stretch-horizontal-first 1s both; }
.la-stretch-horizontal:hover .la-stretch-horizontal__second, .la-stretch-horizontal.la-on .la-stretch-horizontal__second { animation: la-stretch-horizontal-second 1s both; }
@keyframes la-stretch-horizontal-first {
  0% { x: 2px; width: 20px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  30%, 42% { x: 9px; width: 6px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  74%, 100% { x: 2px; width: 20px; }
}
@keyframes la-stretch-horizontal-second {
  0%, 4% { x: 2px; width: 20px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  34%, 52% { x: 6px; width: 12px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  86%, 100% { x: 2px; width: 20px; }
}
@media (prefers-reduced-motion: reduce) { .la-stretch-horizontal .la-stretch-horizontal__first, .la-stretch-horizontal .la-stretch-horizontal__second { animation: none !important; } }
`

export function StretchHorizontalIcon({ size = 24, animate, className, ...props }: StretchHorizontalIconProps) {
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
      className={`la-stretch-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-stretch-horizontal__first" width="20" height="6" x="2" y="4" rx="2" />
      <rect className="la-stretch-horizontal__second" width="20" height="6" x="2" y="14" rx="2" />
    </svg>
  )
}

export default StretchHorizontalIcon
