import type { SVGProps } from 'react'

export interface AlignStartHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Whatever their size, they stay on the line: both boxes duck down to it and shoot back out with their sizes
// swapped, the long one short and the short one long, then duck again and swap back.
const css = `
.la-align-start-horizontal:hover .la-align-start-horizontal__long, .la-align-start-horizontal.la-on .la-align-start-horizontal__long { animation: la-align-start-horizontal-long 1.05s both; }
.la-align-start-horizontal:hover .la-align-start-horizontal__short, .la-align-start-horizontal.la-on .la-align-start-horizontal__short { animation: la-align-start-horizontal-short 1.05s both; }
@keyframes la-align-start-horizontal-long {
  0% { x: 4px; y: 6px; width: 6px; height: 16px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  20% { x: 4px; y: 6px; width: 6px; height: 6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 54% { x: 4px; y: 6px; width: 6px; height: 9px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  70% { x: 4px; y: 6px; width: 6px; height: 6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { x: 4px; y: 6px; width: 6px; height: 16px; }
}
@keyframes la-align-start-horizontal-short {
  0% { x: 14px; y: 6px; width: 6px; height: 9px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  20% { x: 14px; y: 6px; width: 6px; height: 6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 54% { x: 14px; y: 6px; width: 6px; height: 16px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  70% { x: 14px; y: 6px; width: 6px; height: 6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { x: 14px; y: 6px; width: 6px; height: 9px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-start-horizontal .la-align-start-horizontal__long, .la-align-start-horizontal .la-align-start-horizontal__short { animation: none !important; } }
`

export function AlignStartHorizontalIcon({ size = 24, animate, className, ...props }: AlignStartHorizontalIconProps) {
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
      className={`la-align-start-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-start-horizontal__long" width="6" height="16" x="4" y="6" rx="2" />
      <rect className="la-align-start-horizontal__short" width="6" height="9" x="14" y="6" rx="2" />
      <path d="M22 2H2" />
    </svg>
  )
}

export default AlignStartHorizontalIcon
