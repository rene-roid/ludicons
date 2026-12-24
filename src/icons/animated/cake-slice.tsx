import { type SVGProps } from 'react'

export interface CakeSliceIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A layer cake is filled: the two layers of filling draw back to the side, and are spread across the slice again, the
// lower one first, and the cherry is set on top.
const css = `
.la-cake-slice:hover .la-cake-slice__layer-2, .la-cake-slice.la-on .la-cake-slice__layer-2 { animation: la-cake-slice-layer-2 1s both; }
.la-cake-slice:hover .la-cake-slice__layer-1, .la-cake-slice.la-on .la-cake-slice__layer-1 { animation: la-cake-slice-layer-1 1s both; }
.la-cake-slice:hover .la-cake-slice__cherry, .la-cake-slice.la-on .la-cake-slice__cherry { animation: la-cake-slice-cherry 1s both; }
@keyframes la-cake-slice-layer-2 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21%, 23% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cake-slice-layer-1 {
  0%, 5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 40% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cake-slice-cherry {
  0%, 33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { transform: translateY(-2.4px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  91%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cake-slice .la-cake-slice__layer-2, .la-cake-slice .la-cake-slice__layer-1, .la-cake-slice .la-cake-slice__cherry { animation: none !important; } }
`

export function CakeSliceIcon({ size = 24, animate, className, ...props }: CakeSliceIconProps) {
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
      className={`la-cake-slice${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-cake-slice__layer-1" pathLength={1} d="M16 13H3" />
      <path className="la-cake-slice__layer-2" pathLength={1} d="M16 17H3" />
      <path d="m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6" />
      <circle className="la-cake-slice__cherry" cx="9" cy="7" r="2" />
    </svg>
  )
}

export default CakeSliceIcon
