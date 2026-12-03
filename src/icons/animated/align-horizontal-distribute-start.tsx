import type { SVGProps } from 'react'

export interface AlignHorizontalDistributeStartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-horizontal-distribute-start:hover .la-align-horizontal-distribute-start__guide-a, .la-align-horizontal-distribute-start.la-on .la-align-horizontal-distribute-start__guide-a { animation: la-align-horizontal-distribute-start-draw .35s ease-out both; }
.la-align-horizontal-distribute-start:hover .la-align-horizontal-distribute-start__guide-b, .la-align-horizontal-distribute-start.la-on .la-align-horizontal-distribute-start__guide-b { animation: la-align-horizontal-distribute-start-draw .35s .06s ease-out both; }
.la-align-horizontal-distribute-start:hover .la-align-horizontal-distribute-start__box-a, .la-align-horizontal-distribute-start.la-on .la-align-horizontal-distribute-start__box-a { animation: la-align-horizontal-distribute-start-snap .5s .22s cubic-bezier(.34,1.56,.64,1) both; }
.la-align-horizontal-distribute-start:hover .la-align-horizontal-distribute-start__box-b, .la-align-horizontal-distribute-start.la-on .la-align-horizontal-distribute-start__box-b { animation: la-align-horizontal-distribute-start-snap .5s .3s cubic-bezier(.34,1.56,.64,1) both; }
@keyframes la-align-horizontal-distribute-start-draw {
  from { stroke-dasharray: 1 1; stroke-dashoffset: 1; }
  to   { stroke-dasharray: 1 1; stroke-dashoffset: 0; }
}
@keyframes la-align-horizontal-distribute-start-snap { from { transform: translateX(3px); } to { transform: none; } }
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-distribute-start .la-align-horizontal-distribute-start__guide-a, .la-align-horizontal-distribute-start .la-align-horizontal-distribute-start__guide-b, .la-align-horizontal-distribute-start .la-align-horizontal-distribute-start__box-a, .la-align-horizontal-distribute-start .la-align-horizontal-distribute-start__box-b { animation: none !important; } }
`

export function AlignHorizontalDistributeStartIcon({ size = 24, animate, className, ...props }: AlignHorizontalDistributeStartIconProps) {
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
      className={`la-align-horizontal-distribute-start${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-horizontal-distribute-start__box-a" width="6" height="14" x="4" y="5" rx="2" />
      <rect className="la-align-horizontal-distribute-start__box-b" width="6" height="10" x="14" y="7" rx="2" />
      <path className="la-align-horizontal-distribute-start__guide-a" pathLength={1} d="M4 2v20" />
      <path className="la-align-horizontal-distribute-start__guide-b" pathLength={1} d="M14 2v20" />
    </svg>
  )
}

export default AlignHorizontalDistributeStartIcon
