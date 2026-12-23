import type { SVGProps } from 'react'

export interface PanelsRightBottomIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rearranging a layout: the long divider is dragged left, then the short one is dragged up, they hold, and the
// corner where they meet is let go and glides back. The short line stays trimmed at the long one.
const css = `
.la-panels-right-bottom:hover .la-panels-right-bottom__main, .la-panels-right-bottom.la-on .la-panels-right-bottom__main { animation: la-panels-right-bottom-main 1.15s both; }
.la-panels-right-bottom:hover .la-panels-right-bottom__branch, .la-panels-right-bottom.la-on .la-panels-right-bottom__branch { animation: la-panels-right-bottom-branch 1.15s both; }
.la-panels-right-bottom:hover .la-panels-right-bottom__line, .la-panels-right-bottom.la-on .la-panels-right-bottom__line { animation: la-panels-right-bottom-trim 1.15s both; }
@keyframes la-panels-right-bottom-main {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  28%, 60% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-panels-right-bottom-branch {
  0%, 24% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  50%, 60% { transform: translateY(-6px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-panels-right-bottom-trim {
  0%, 100% { stroke-dasharray: 12.05 40; }
  0% { stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  28%, 60% { stroke-dasharray: 12.05 40; stroke-dashoffset: 6.5; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  92%, 100% { stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-panels-right-bottom .la-panels-right-bottom__main, .la-panels-right-bottom .la-panels-right-bottom__branch, .la-panels-right-bottom .la-panels-right-bottom__line { animation: none !important; } }
`

export function PanelsRightBottomIcon({ size = 24, animate, className, ...props }: PanelsRightBottomIconProps) {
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
      className={`la-panels-right-bottom${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-panels-right-bottom__main" d="M15 3v18" />
      <g className="la-panels-right-bottom__branch">
        <path className="la-panels-right-bottom__line" d="M3 15h12" />
      </g>
    </svg>
  )
}

export default PanelsRightBottomIcon
