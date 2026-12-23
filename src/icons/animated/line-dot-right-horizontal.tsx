import type { SVGProps } from 'react'

export interface LineDotRightHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded and fired: the dot swallows its line and fills up solid, then lets it go: sparks burst off it and the line shoots
// out to full length while the dot empties.
const css = `
.la-line-dot-right-horizontal .la-line-dot-right-horizontal__fx-fill { transform-box: view-box; transform-origin: 18px 12px; transform: scale(0); }
.la-line-dot-right-horizontal .la-line-dot-right-horizontal__fx-spark { opacity: 0; }
.la-line-dot-right-horizontal:hover .la-line-dot-right-horizontal__line, .la-line-dot-right-horizontal.la-on .la-line-dot-right-horizontal__line { animation: la-line-dot-right-horizontal-line 1.05s both; }
.la-line-dot-right-horizontal:hover .la-line-dot-right-horizontal__fx-fill, .la-line-dot-right-horizontal.la-on .la-line-dot-right-horizontal__fx-fill { animation: la-line-dot-right-horizontal-fill 1.05s both; }
.la-line-dot-right-horizontal:hover .la-line-dot-right-horizontal__fx-spark, .la-line-dot-right-horizontal.la-on .la-line-dot-right-horizontal__fx-spark { animation: la-line-dot-right-horizontal-spark 1.05s steps(1, end) both; }
@keyframes la-line-dot-right-horizontal-line {
  0% { stroke-dasharray: 12 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  28%, 44% { stroke-dasharray: 0.01 60; stroke-dashoffset: -11.99; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62%, 100% { stroke-dasharray: 12 60; stroke-dashoffset: 0; }
}
@keyframes la-line-dot-right-horizontal-fill {
  0%, 10% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  27% { transform: scale(.5); animation-timing-function: steps(1, end); }
  27.1%, 66% { transform: none; animation-timing-function: steps(1, end); }
  66.1% { transform: scale(.5); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  82%, 100% { transform: scale(0); }
}
@keyframes la-line-dot-right-horizontal-spark {
  0% { opacity: 0; }
  44% { opacity: 1; }
  60%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-line-dot-right-horizontal .la-line-dot-right-horizontal__line, .la-line-dot-right-horizontal .la-line-dot-right-horizontal__fx-fill, .la-line-dot-right-horizontal .la-line-dot-right-horizontal__fx-spark { animation: none !important; } }
`

export function LineDotRightHorizontalIcon({ size = 24, animate, className, ...props }: LineDotRightHorizontalIconProps) {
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
      className={`la-line-dot-right-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-line-dot-right-horizontal__line" d="M3 12h12" />
      <circle cx="18" cy="12" r="3" />
      <circle className="la-line-dot-right-horizontal__fx-fill" cx="18" cy="12" r="3" fill="currentColor" stroke="none" />
      <path className="la-line-dot-right-horizontal__fx-spark" pathLength={1} d="M13.687 7.687L12.98 6.98" />
      <path className="la-line-dot-right-horizontal__fx-spark" pathLength={1} d="M18 5.9L18 4.9" />
      <path className="la-line-dot-right-horizontal__fx-spark" pathLength={1} d="M22.313 7.687L23.02 6.98" />
      <path className="la-line-dot-right-horizontal__fx-spark" pathLength={1} d="M13.687 16.313L12.98 17.02" />
      <path className="la-line-dot-right-horizontal__fx-spark" pathLength={1} d="M18 18.1L18 19.1" />
      <path className="la-line-dot-right-horizontal__fx-spark" pathLength={1} d="M22.313 16.313L23.02 17.02" />
    </svg>
  )
}

export default LineDotRightHorizontalIcon
