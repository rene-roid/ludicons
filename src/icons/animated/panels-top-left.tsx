import type { SVGProps } from 'react'

export interface PanelsTopLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rearranging a layout: the long divider is dragged down, then the short one is dragged right, they hold, and the
// corner where they meet is let go and glides back. The short line stays trimmed at the long one.
const css = `
.la-panels-top-left:hover .la-panels-top-left__main, .la-panels-top-left.la-on .la-panels-top-left__main { animation: la-panels-top-left-main 1.15s both; }
.la-panels-top-left:hover .la-panels-top-left__branch, .la-panels-top-left.la-on .la-panels-top-left__branch { animation: la-panels-top-left-branch 1.15s both; }
.la-panels-top-left:hover .la-panels-top-left__line, .la-panels-top-left.la-on .la-panels-top-left__line { animation: la-panels-top-left-trim 1.15s both; }
@keyframes la-panels-top-left-main {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  28%, 60% { transform: translateY(6px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-panels-top-left-branch {
  0%, 24% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  50%, 60% { transform: translateX(6px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-panels-top-left-trim {
  0%, 100% { stroke-dasharray: 12.05 40; }
  0% { stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  28%, 60% { stroke-dasharray: 12.05 40; stroke-dashoffset: 6.5; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  92%, 100% { stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-panels-top-left .la-panels-top-left__main, .la-panels-top-left .la-panels-top-left__branch, .la-panels-top-left .la-panels-top-left__line { animation: none !important; } }
`

export function PanelsTopLeftIcon({ size = 24, animate, className, ...props }: PanelsTopLeftIconProps) {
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
      className={`la-panels-top-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-panels-top-left__main" d="M3 9h18" />
      <g className="la-panels-top-left__branch">
        <path className="la-panels-top-left__line" d="M9 21V9" />
      </g>
    </svg>
  )
}

export default PanelsTopLeftIcon
