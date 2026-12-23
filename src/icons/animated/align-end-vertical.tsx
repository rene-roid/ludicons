import type { SVGProps } from 'react'

export interface AlignEndVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Whatever their size, they stay on the line: both boxes duck down to it and shoot back out with their sizes
// swapped, the long one short and the short one long, then duck again and swap back.
const css = `
.la-align-end-vertical:hover .la-align-end-vertical__long, .la-align-end-vertical.la-on .la-align-end-vertical__long { animation: la-align-end-vertical-long 1.05s both; }
.la-align-end-vertical:hover .la-align-end-vertical__short, .la-align-end-vertical.la-on .la-align-end-vertical__short { animation: la-align-end-vertical-short 1.05s both; }
@keyframes la-align-end-vertical-long {
  0% { x: 2px; y: 4px; width: 16px; height: 6px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  20% { x: 12px; y: 4px; width: 6px; height: 6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 54% { x: 9px; y: 4px; width: 9px; height: 6px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  70% { x: 12px; y: 4px; width: 6px; height: 6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { x: 2px; y: 4px; width: 16px; height: 6px; }
}
@keyframes la-align-end-vertical-short {
  0% { x: 9px; y: 14px; width: 9px; height: 6px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  20% { x: 12px; y: 14px; width: 6px; height: 6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 54% { x: 2px; y: 14px; width: 16px; height: 6px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  70% { x: 12px; y: 14px; width: 6px; height: 6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { x: 9px; y: 14px; width: 9px; height: 6px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-end-vertical .la-align-end-vertical__long, .la-align-end-vertical .la-align-end-vertical__short { animation: none !important; } }
`

export function AlignEndVerticalIcon({ size = 24, animate, className, ...props }: AlignEndVerticalIconProps) {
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
      className={`la-align-end-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-end-vertical__long" width="16" height="6" x="2" y="4" rx="2" />
      <rect className="la-align-end-vertical__short" width="9" height="6" x="9" y="14" rx="2" />
      <path d="M22 22V2" />
    </svg>
  )
}

export default AlignEndVerticalIcon
