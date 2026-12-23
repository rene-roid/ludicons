import type { SVGProps } from 'react'

export interface TriangleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tipped: the triangle is heaved up onto its right corner, hangs there at the point of balance with its peak right above
// the corner, then falls back flat on its base with a rigid 1px thud.
const css = `
.la-triangle .la-triangle__body { transform-box: view-box; transform-origin: 20px 19px; }
.la-triangle:hover .la-triangle__ground, .la-triangle.la-on .la-triangle__ground { animation: la-triangle-thud 1.05s both; }
.la-triangle:hover .la-triangle__body, .la-triangle.la-on .la-triangle__body { animation: la-triangle-tip 1.05s both; }
@keyframes la-triangle-tip {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  38% { transform: rotate(26deg); animation-timing-function: ease-in-out; }
  52% { transform: rotate(28deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70%, 100% { transform: none; }
}
@keyframes la-triangle-thud {
  0%, 69.9% { transform: none; animation-timing-function: steps(1, end); }
  70%, 76% { transform: translateY(1px); animation-timing-function: ease-out; }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-triangle .la-triangle__ground, .la-triangle .la-triangle__body { animation: none !important; } }
`

export function TriangleIcon({ size = 24, animate, className, ...props }: TriangleIconProps) {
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
      className={`la-triangle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-triangle__ground">
        <path className="la-triangle__body" d="M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      </g>
    </svg>
  )
}

export default TriangleIcon
