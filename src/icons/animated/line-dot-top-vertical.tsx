import type { SVGProps } from 'react'

export interface LineDotTopVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded and fired: the dot swallows its line and fills up solid, then lets it go: sparks burst off it and the line shoots
// out to full length while the dot empties.
const css = `
.la-line-dot-top-vertical .la-line-dot-top-vertical__fx-fill { transform-box: view-box; transform-origin: 12px 6px; transform: scale(0); }
.la-line-dot-top-vertical .la-line-dot-top-vertical__fx-spark { opacity: 0; }
.la-line-dot-top-vertical:hover .la-line-dot-top-vertical__line, .la-line-dot-top-vertical.la-on .la-line-dot-top-vertical__line { animation: la-line-dot-top-vertical-line 1.05s both; }
.la-line-dot-top-vertical:hover .la-line-dot-top-vertical__fx-fill, .la-line-dot-top-vertical.la-on .la-line-dot-top-vertical__fx-fill { animation: la-line-dot-top-vertical-fill 1.05s both; }
.la-line-dot-top-vertical:hover .la-line-dot-top-vertical__fx-spark, .la-line-dot-top-vertical.la-on .la-line-dot-top-vertical__fx-spark { animation: la-line-dot-top-vertical-spark 1.05s steps(1, end) both; }
@keyframes la-line-dot-top-vertical-line {
  0% { stroke-dasharray: 12 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  28%, 44% { stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62%, 100% { stroke-dasharray: 12 60; stroke-dashoffset: 0; }
}
@keyframes la-line-dot-top-vertical-fill {
  0%, 10% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  27% { transform: scale(.5); animation-timing-function: steps(1, end); }
  27.1%, 66% { transform: none; animation-timing-function: steps(1, end); }
  66.1% { transform: scale(.5); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  82%, 100% { transform: scale(0); }
}
@keyframes la-line-dot-top-vertical-spark {
  0% { opacity: 0; }
  44% { opacity: 1; }
  60%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-line-dot-top-vertical .la-line-dot-top-vertical__line, .la-line-dot-top-vertical .la-line-dot-top-vertical__fx-fill, .la-line-dot-top-vertical .la-line-dot-top-vertical__fx-spark { animation: none !important; } }
`

export function LineDotTopVerticalIcon({ size = 24, animate, className, ...props }: LineDotTopVerticalIconProps) {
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
      className={`la-line-dot-top-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-line-dot-top-vertical__line" d="M12 9v12" />
      <circle cx="12" cy="6" r="3" />
      <circle className="la-line-dot-top-vertical__fx-fill" cx="12" cy="6" r="3" fill="currentColor" stroke="none" />
      <path className="la-line-dot-top-vertical__fx-spark" pathLength={1} d="M7.687 10.313L6.98 11.02" />
      <path className="la-line-dot-top-vertical__fx-spark" pathLength={1} d="M5.9 6L4.9 6" />
      <path className="la-line-dot-top-vertical__fx-spark" pathLength={1} d="M7.687 1.687L6.98 0.98" />
      <path className="la-line-dot-top-vertical__fx-spark" pathLength={1} d="M16.313 10.313L17.02 11.02" />
      <path className="la-line-dot-top-vertical__fx-spark" pathLength={1} d="M18.1 6L19.1 6" />
      <path className="la-line-dot-top-vertical__fx-spark" pathLength={1} d="M16.313 1.687L17.02 0.98" />
    </svg>
  )
}

export default LineDotTopVerticalIcon
