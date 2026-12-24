import type { SVGProps } from 'react'

export interface ListPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One more on the list: the plus winds back and swallows the middle row, and the rows above and below close up;
// then it whirls round and shoots a fresh row out, which pushes the other two apart to make room for itself.
const css = `
.la-list-plus .la-list-plus__plus { transform-box: view-box; transform-origin: 18px 12px; }
.la-list-plus:hover .la-list-plus__plus, .la-list-plus.la-on .la-list-plus__plus { animation: la-list-plus-plus 0.93s both; }
.la-list-plus:hover .la-list-plus__row-1, .la-list-plus.la-on .la-list-plus__row-1 { animation: la-list-plus-row-1 0.93s both; }
.la-list-plus:hover .la-list-plus__row-3, .la-list-plus.la-on .la-list-plus__row-3 { animation: la-list-plus-row-3 0.93s both; }
.la-list-plus:hover .la-list-plus__row-2, .la-list-plus.la-on .la-list-plus__row-2 { animation: la-list-plus-row-2 0.93s both; }
@keyframes la-list-plus-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  29.03%, 43.01% { transform: rotate(-90deg) scale(.8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.76% { transform: rotate(30deg) scale(1.12); animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  83.87% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  84.95%, 100% { transform: none; }
}
@keyframes la-list-plus-row-1 {
  0%, 18.28% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.63%, 51.61% { transform: translateY(2.8px); animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  86.02%, 100% { transform: none; }
}
@keyframes la-list-plus-row-3 {
  0%, 18.28% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.63%, 51.61% { transform: translateY(-2.8px); animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  86.02%, 100% { transform: none; }
}
@keyframes la-list-plus-row-2 {
  0%, 7.53% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24.73% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: steps(1, end); }
  25.16% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: steps(1, end); }
  50.54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  89.25%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-list-plus .la-list-plus__plus, .la-list-plus .la-list-plus__row-1, .la-list-plus .la-list-plus__row-3, .la-list-plus .la-list-plus__row-2 { animation: none !important; } }
`

export function ListPlusIcon({ size = 24, animate, className, ...props }: ListPlusIconProps) {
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
      className={`la-list-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-list-plus__row-1" d="M16 5H3" />
      <path className="la-list-plus__row-2" pathLength={1} d="M11 12H3" />
      <path className="la-list-plus__row-3" d="M16 19H3" />
      <g className="la-list-plus__plus">
        <path d="M18 9v6" />
        <path d="M21 12h-6" />
      </g>
    </svg>
  )
}

export default ListPlusIcon
