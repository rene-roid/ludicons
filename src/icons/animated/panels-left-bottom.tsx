import type { SVGProps } from 'react'

export interface PanelsLeftBottomIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rearranging a layout: the long divider is dragged right, then the short one is dragged up, they hold, and the
// corner where they meet is let go and glides back. The short line stays trimmed at the long one.
const css = `
.la-panels-left-bottom:hover .la-panels-left-bottom__main, .la-panels-left-bottom.la-on .la-panels-left-bottom__main { animation: la-panels-left-bottom-main 1.15s both; }
.la-panels-left-bottom:hover .la-panels-left-bottom__branch, .la-panels-left-bottom.la-on .la-panels-left-bottom__branch { animation: la-panels-left-bottom-branch 1.15s both; }
.la-panels-left-bottom:hover .la-panels-left-bottom__line, .la-panels-left-bottom.la-on .la-panels-left-bottom__line { animation: la-panels-left-bottom-trim 1.15s both; }
@keyframes la-panels-left-bottom-main {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  28%, 60% { transform: translateX(6px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-panels-left-bottom-branch {
  0%, 24% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  50%, 60% { transform: translateY(-6px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-panels-left-bottom-trim {
  0%, 100% { stroke-dasharray: 12.05 40; }
  0% { stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  28%, 60% { stroke-dasharray: 12.05 40; stroke-dashoffset: -6.5; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  92%, 100% { stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-panels-left-bottom .la-panels-left-bottom__main, .la-panels-left-bottom .la-panels-left-bottom__branch, .la-panels-left-bottom .la-panels-left-bottom__line { animation: none !important; } }
`

export function PanelsLeftBottomIcon({ size = 24, animate, className, ...props }: PanelsLeftBottomIconProps) {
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
      className={`la-panels-left-bottom${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-panels-left-bottom__main" d="M9 3v18" />
      <g className="la-panels-left-bottom__branch">
        <path className="la-panels-left-bottom__line" d="M9 15h12" />
      </g>
    </svg>
  )
}

export default PanelsLeftBottomIcon
