import type { SVGProps } from 'react'

export interface AlignStartVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Whatever their size, they stay on the line: both boxes duck down to it and shoot back out with their sizes
// swapped, the long one short and the short one long, then duck again and swap back.
const css = `
.la-align-start-vertical:hover .la-align-start-vertical__long, .la-align-start-vertical.la-on .la-align-start-vertical__long { animation: la-align-start-vertical-long 1.05s both; }
.la-align-start-vertical:hover .la-align-start-vertical__short, .la-align-start-vertical.la-on .la-align-start-vertical__short { animation: la-align-start-vertical-short 1.05s both; }
@keyframes la-align-start-vertical-long {
  0% { x: 6px; y: 4px; width: 16px; height: 6px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  20% { x: 6px; y: 4px; width: 6px; height: 6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 54% { x: 6px; y: 4px; width: 9px; height: 6px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  70% { x: 6px; y: 4px; width: 6px; height: 6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { x: 6px; y: 4px; width: 16px; height: 6px; }
}
@keyframes la-align-start-vertical-short {
  0% { x: 6px; y: 14px; width: 9px; height: 6px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  20% { x: 6px; y: 14px; width: 6px; height: 6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 54% { x: 6px; y: 14px; width: 16px; height: 6px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  70% { x: 6px; y: 14px; width: 6px; height: 6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { x: 6px; y: 14px; width: 9px; height: 6px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-start-vertical .la-align-start-vertical__long, .la-align-start-vertical .la-align-start-vertical__short { animation: none !important; } }
`

export function AlignStartVerticalIcon({ size = 24, animate, className, ...props }: AlignStartVerticalIconProps) {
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
      className={`la-align-start-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-start-vertical__long" width="16" height="6" x="6" y="4" rx="2" />
      <rect className="la-align-start-vertical__short" width="9" height="6" x="6" y="14" rx="2" />
      <path d="M2 2v20" />
    </svg>
  )
}

export default AlignStartVerticalIcon
