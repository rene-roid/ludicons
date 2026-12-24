import { type SVGProps } from 'react'

export interface LineDotLeftHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drawn in and let out: the dot takes in most of its line and fills up with it, then the line runs out to full length again
// as the dot empties.
const css = `
.la-line-dot-left-horizontal .la-line-dot-left-horizontal__fx-fill { transform-box: view-box; transform-origin: 6px 12px; transform: scale(0); }
.la-line-dot-left-horizontal:hover .la-line-dot-left-horizontal__line, .la-line-dot-left-horizontal.la-on .la-line-dot-left-horizontal__line { animation: la-line-dot-left-horizontal-line 0.95s both; }
.la-line-dot-left-horizontal:hover .la-line-dot-left-horizontal__fx-fill, .la-line-dot-left-horizontal.la-on .la-line-dot-left-horizontal__fx-fill { animation: la-line-dot-left-horizontal-fill 0.95s both; }
@keyframes la-line-dot-left-horizontal-line {
  0% { stroke-dasharray: 12 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.74%, 48.42% { stroke-dasharray: 3.5 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { stroke-dasharray: 12 60; stroke-dashoffset: 0; }
}
@keyframes la-line-dot-left-horizontal-fill {
  0%, 9.47% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35.79%, 49.47% { transform: scale(.85); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.21%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-line-dot-left-horizontal .la-line-dot-left-horizontal__line, .la-line-dot-left-horizontal .la-line-dot-left-horizontal__fx-fill { animation: none !important; } }
`

export function LineDotLeftHorizontalIcon({ size = 24, animate, className, ...props }: LineDotLeftHorizontalIconProps) {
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
      className={`la-line-dot-left-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-line-dot-left-horizontal__line" d="M9 12h12" />
      <circle cx="6" cy="12" r="3" />
      <circle className="la-line-dot-left-horizontal__fx-fill" cx="6" cy="12" r="3" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default LineDotLeftHorizontalIcon
