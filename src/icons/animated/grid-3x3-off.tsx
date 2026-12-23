import type { SVGProps } from 'react'

export interface Grid3x3OffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The grid is shut off: the slash draws back and the cut lines heal, a wave of light sets off from the corner, and
// as it reaches the middle diagonal the slash strikes through it and it goes dark at once, the grid knocked a
// pixel.
const css = `
.la-grid-3x3-off .la-grid-3x3-off__fx-row-1, .la-grid-3x3-off .la-grid-3x3-off__fx-row-2, .la-grid-3x3-off .la-grid-3x3-off__fx-row-3, .la-grid-3x3-off .la-grid-3x3-off__fx-heal-1, .la-grid-3x3-off .la-grid-3x3-off__fx-heal-2, .la-grid-3x3-off .la-grid-3x3-off__fx-heal-3 { opacity: 0; }
.la-grid-3x3-off:hover .la-grid-3x3-off__fx-row-1, .la-grid-3x3-off.la-on .la-grid-3x3-off__fx-row-1 { animation: la-grid-3x3-off-row-1 1.1s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__fx-row-2, .la-grid-3x3-off.la-on .la-grid-3x3-off__fx-row-2 { animation: la-grid-3x3-off-row-2 1.1s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__fx-row-3, .la-grid-3x3-off.la-on .la-grid-3x3-off__fx-row-3 { animation: la-grid-3x3-off-row-3 1.1s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__fx-heal-1, .la-grid-3x3-off.la-on .la-grid-3x3-off__fx-heal-1 { animation: la-grid-3x3-off-heal-1 1.1s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__fx-heal-2, .la-grid-3x3-off.la-on .la-grid-3x3-off__fx-heal-2 { animation: la-grid-3x3-off-heal-2 1.1s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__fx-heal-3, .la-grid-3x3-off.la-on .la-grid-3x3-off__fx-heal-3 { animation: la-grid-3x3-off-heal-3 1.1s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__slash, .la-grid-3x3-off.la-on .la-grid-3x3-off__slash { animation: la-grid-3x3-off-slash 1.1s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__grid, .la-grid-3x3-off.la-on .la-grid-3x3-off__grid { animation: la-grid-3x3-off-knock 1.1s both; }
@keyframes la-grid-3x3-off-row-1 {
  0%, 24% { opacity: 0; animation-timing-function: steps(1, end); }
  24.1%, 36% { opacity: 1; animation-timing-function: steps(1, end); }
  36.1%, 100% { opacity: 0; }
}
@keyframes la-grid-3x3-off-row-2 {
  0%, 36% { opacity: 0; animation-timing-function: steps(1, end); }
  36.1%, 48% { opacity: 1; animation-timing-function: steps(1, end); }
  48.1%, 100% { opacity: 0; }
}
@keyframes la-grid-3x3-off-row-3 {
  0%, 48% { opacity: 0; animation-timing-function: steps(1, end); }
  48.1%, 64% { opacity: 1; animation-timing-function: steps(1, end); }
  64.1%, 100% { opacity: 0; }
}
@keyframes la-grid-3x3-off-heal-1 {
  0%, 19% { opacity: 0; animation-timing-function: steps(1, end); }
  19.1%, 60% { opacity: 1; animation-timing-function: steps(1, end); }
  60.1%, 100% { opacity: 0; }
}
@keyframes la-grid-3x3-off-heal-2 {
  0%, 12% { opacity: 0; animation-timing-function: steps(1, end); }
  12.1%, 62% { opacity: 1; animation-timing-function: steps(1, end); }
  62.1%, 100% { opacity: 0; }
}
@keyframes la-grid-3x3-off-heal-3 {
  0%, 6% { opacity: 0; animation-timing-function: steps(1, end); }
  6.1%, 64% { opacity: 1; animation-timing-function: steps(1, end); }
  64.1%, 100% { opacity: 0; }
}
@keyframes la-grid-3x3-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  21% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  21.1%, 58% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  58.1% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  66%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-grid-3x3-off-knock {
  0%, 64% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 76% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-grid-3x3-off .la-grid-3x3-off__fx-row-1, .la-grid-3x3-off .la-grid-3x3-off__fx-row-2, .la-grid-3x3-off .la-grid-3x3-off__fx-row-3, .la-grid-3x3-off .la-grid-3x3-off__fx-heal-1, .la-grid-3x3-off .la-grid-3x3-off__fx-heal-2, .la-grid-3x3-off .la-grid-3x3-off__fx-heal-3, .la-grid-3x3-off .la-grid-3x3-off__slash, .la-grid-3x3-off .la-grid-3x3-off__grid { animation: none !important; } }
`

export function Grid3x3OffIcon({ size = 24, animate, className, ...props }: Grid3x3OffIconProps) {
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
      className={`la-grid-3x3-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-grid-3x3-off__grid">
        <path className="la-grid-3x3-off__fx-row-1" d="M3 3h6v6h-6z" fill="currentColor" stroke="none" />
        <path className="la-grid-3x3-off__fx-row-2" d="M3 9h6v6h-6zM9 3h6v6h-6z" fill="currentColor" stroke="none" />
        <path className="la-grid-3x3-off__fx-row-3" d="M3 15h6v6h-6zM9 9h6v6h-6zM15 3h6v6h-6z" fill="currentColor" stroke="none" />
        <path className="la-grid-3x3-off__fx-heal-1" d="M3.586 3.586A2 2 0 0 1 5 3H8.656M9 3.344V9" />
        <path className="la-grid-3x3-off__fx-heal-2" d="M9 9H14.656M15 9.344V15" />
        <path className="la-grid-3x3-off__fx-heal-3" d="M15 15H20.656M21 15.343V19a2 2 0 0 1-.586 1.414" />
        <path d="M15 9.344V3" />
        <path d="M20.414 20.414A2 2 0 0 1 19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 .586-1.414" />
        <path d="M20.656 15H21" />
        <path d="M21 9h-6.344" />
        <path d="M3 15h12v6" />
        <path d="M3 9h6v12" />
        <path d="M8.656 3H19a2 2 0 0 1 2 2v10.343" />
        <path d="M9 3v.344" />
      </g>
      <path className="la-grid-3x3-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default Grid3x3OffIcon
