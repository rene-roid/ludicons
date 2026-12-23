import type { SVGProps } from 'react'

export interface Grid3x3IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A wave of light crosses the grid from corner to corner: the first cell lights, then the diagonal rows of two,
// three, two and one, each going dark as the next one lights.
const css = `
.la-grid-3x3 .la-grid-3x3__fx-row-1, .la-grid-3x3 .la-grid-3x3__fx-row-2, .la-grid-3x3 .la-grid-3x3__fx-row-3, .la-grid-3x3 .la-grid-3x3__fx-row-4, .la-grid-3x3 .la-grid-3x3__fx-row-5 { opacity: 0; }
.la-grid-3x3:hover .la-grid-3x3__fx-row-1, .la-grid-3x3.la-on .la-grid-3x3__fx-row-1 { animation: la-grid-3x3-row-1 1s both; }
.la-grid-3x3:hover .la-grid-3x3__fx-row-2, .la-grid-3x3.la-on .la-grid-3x3__fx-row-2 { animation: la-grid-3x3-row-2 1s both; }
.la-grid-3x3:hover .la-grid-3x3__fx-row-3, .la-grid-3x3.la-on .la-grid-3x3__fx-row-3 { animation: la-grid-3x3-row-3 1s both; }
.la-grid-3x3:hover .la-grid-3x3__fx-row-4, .la-grid-3x3.la-on .la-grid-3x3__fx-row-4 { animation: la-grid-3x3-row-4 1s both; }
.la-grid-3x3:hover .la-grid-3x3__fx-row-5, .la-grid-3x3.la-on .la-grid-3x3__fx-row-5 { animation: la-grid-3x3-row-5 1s both; }
@keyframes la-grid-3x3-row-1 {
  0%, 4% { opacity: 0; animation-timing-function: steps(1, end); }
  4.1%, 20% { opacity: 1; animation-timing-function: steps(1, end); }
  20.1%, 100% { opacity: 0; }
}
@keyframes la-grid-3x3-row-2 {
  0%, 20% { opacity: 0; animation-timing-function: steps(1, end); }
  20.1%, 36% { opacity: 1; animation-timing-function: steps(1, end); }
  36.1%, 100% { opacity: 0; }
}
@keyframes la-grid-3x3-row-3 {
  0%, 36% { opacity: 0; animation-timing-function: steps(1, end); }
  36.1%, 52% { opacity: 1; animation-timing-function: steps(1, end); }
  52.1%, 100% { opacity: 0; }
}
@keyframes la-grid-3x3-row-4 {
  0%, 52% { opacity: 0; animation-timing-function: steps(1, end); }
  52.1%, 68% { opacity: 1; animation-timing-function: steps(1, end); }
  68.1%, 100% { opacity: 0; }
}
@keyframes la-grid-3x3-row-5 {
  0%, 68% { opacity: 0; animation-timing-function: steps(1, end); }
  68.1%, 84% { opacity: 1; animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-grid-3x3 .la-grid-3x3__fx-row-1, .la-grid-3x3 .la-grid-3x3__fx-row-2, .la-grid-3x3 .la-grid-3x3__fx-row-3, .la-grid-3x3 .la-grid-3x3__fx-row-4, .la-grid-3x3 .la-grid-3x3__fx-row-5 { animation: none !important; } }
`

export function Grid3x3Icon({ size = 24, animate, className, ...props }: Grid3x3IconProps) {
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
      className={`la-grid-3x3${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-grid-3x3__fx-row-1" d="M3 3h6v6h-6z" fill="currentColor" stroke="none" />
      <path className="la-grid-3x3__fx-row-2" d="M3 9h6v6h-6zM9 3h6v6h-6z" fill="currentColor" stroke="none" />
      <path className="la-grid-3x3__fx-row-3" d="M3 15h6v6h-6zM9 9h6v6h-6zM15 3h6v6h-6z" fill="currentColor" stroke="none" />
      <path className="la-grid-3x3__fx-row-4" d="M9 15h6v6h-6zM15 9h6v6h-6z" fill="currentColor" stroke="none" />
      <path className="la-grid-3x3__fx-row-5" d="M15 15h6v6h-6z" fill="currentColor" stroke="none" />
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M3 9h18" />
      <path d="M3 15h18" />
      <path d="M9 3v18" />
      <path d="M15 3v18" />
    </svg>
  )
}

export default Grid3x3Icon
