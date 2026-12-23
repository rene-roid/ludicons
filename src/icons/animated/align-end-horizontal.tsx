import type { SVGProps } from 'react'

export interface AlignEndHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Whatever their size, they stay on the line: both boxes duck down to it and shoot back out with their sizes
// swapped, the long one short and the short one long, then duck again and swap back.
const css = `
.la-align-end-horizontal:hover .la-align-end-horizontal__long, .la-align-end-horizontal.la-on .la-align-end-horizontal__long { animation: la-align-end-horizontal-long 1.05s both; }
.la-align-end-horizontal:hover .la-align-end-horizontal__short, .la-align-end-horizontal.la-on .la-align-end-horizontal__short { animation: la-align-end-horizontal-short 1.05s both; }
@keyframes la-align-end-horizontal-long {
  0% { x: 4px; y: 2px; width: 6px; height: 16px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  20% { x: 4px; y: 12px; width: 6px; height: 6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 54% { x: 4px; y: 9px; width: 6px; height: 9px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  70% { x: 4px; y: 12px; width: 6px; height: 6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { x: 4px; y: 2px; width: 6px; height: 16px; }
}
@keyframes la-align-end-horizontal-short {
  0% { x: 14px; y: 9px; width: 6px; height: 9px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  20% { x: 14px; y: 12px; width: 6px; height: 6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 54% { x: 14px; y: 2px; width: 6px; height: 16px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  70% { x: 14px; y: 12px; width: 6px; height: 6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { x: 14px; y: 9px; width: 6px; height: 9px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-end-horizontal .la-align-end-horizontal__long, .la-align-end-horizontal .la-align-end-horizontal__short { animation: none !important; } }
`

export function AlignEndHorizontalIcon({ size = 24, animate, className, ...props }: AlignEndHorizontalIconProps) {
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
      className={`la-align-end-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-end-horizontal__long" width="6" height="16" x="4" y="2" rx="2" />
      <rect className="la-align-end-horizontal__short" width="6" height="9" x="14" y="9" rx="2" />
      <path d="M22 22H2" />
    </svg>
  )
}

export default AlignEndHorizontalIcon
