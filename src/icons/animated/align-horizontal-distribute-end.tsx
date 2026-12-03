import type { SVGProps } from 'react'

export interface AlignHorizontalDistributeEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-horizontal-distribute-end:hover .la-align-horizontal-distribute-end__guide-a, .la-align-horizontal-distribute-end.la-on .la-align-horizontal-distribute-end__guide-a { animation: la-align-horizontal-distribute-end-draw .35s ease-out both; }
.la-align-horizontal-distribute-end:hover .la-align-horizontal-distribute-end__guide-b, .la-align-horizontal-distribute-end.la-on .la-align-horizontal-distribute-end__guide-b { animation: la-align-horizontal-distribute-end-draw .35s .06s ease-out both; }
.la-align-horizontal-distribute-end:hover .la-align-horizontal-distribute-end__box-a, .la-align-horizontal-distribute-end.la-on .la-align-horizontal-distribute-end__box-a { animation: la-align-horizontal-distribute-end-snap .5s .22s cubic-bezier(.34,1.56,.64,1) both; }
.la-align-horizontal-distribute-end:hover .la-align-horizontal-distribute-end__box-b, .la-align-horizontal-distribute-end.la-on .la-align-horizontal-distribute-end__box-b { animation: la-align-horizontal-distribute-end-snap .5s .3s cubic-bezier(.34,1.56,.64,1) both; }
@keyframes la-align-horizontal-distribute-end-draw {
  from { stroke-dasharray: 1 1; stroke-dashoffset: 1; }
  to   { stroke-dasharray: 1 1; stroke-dashoffset: 0; }
}
@keyframes la-align-horizontal-distribute-end-snap { from { transform: translateX(-3px); } to { transform: none; } }
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-distribute-end .la-align-horizontal-distribute-end__guide-a, .la-align-horizontal-distribute-end .la-align-horizontal-distribute-end__guide-b, .la-align-horizontal-distribute-end .la-align-horizontal-distribute-end__box-a, .la-align-horizontal-distribute-end .la-align-horizontal-distribute-end__box-b { animation: none !important; } }
`

export function AlignHorizontalDistributeEndIcon({ size = 24, animate, className, ...props }: AlignHorizontalDistributeEndIconProps) {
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
      className={`la-align-horizontal-distribute-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-horizontal-distribute-end__box-a" width="6" height="14" x="4" y="5" rx="2" />
      <rect className="la-align-horizontal-distribute-end__box-b" width="6" height="10" x="14" y="7" rx="2" />
      <path className="la-align-horizontal-distribute-end__guide-a" pathLength={1} d="M10 2v20" />
      <path className="la-align-horizontal-distribute-end__guide-b" pathLength={1} d="M20 2v20" />
    </svg>
  )
}

export default AlignHorizontalDistributeEndIcon
