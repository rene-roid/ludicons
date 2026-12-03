import type { SVGProps } from 'react'

export interface AlignHorizontalDistributeCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-horizontal-distribute-center:hover .la-align-horizontal-distribute-center__left, .la-align-horizontal-distribute-center.la-on .la-align-horizontal-distribute-center__left { animation: la-align-horizontal-distribute-center-spread-l .6s cubic-bezier(.34,1.56,.64,1) both; }
.la-align-horizontal-distribute-center:hover .la-align-horizontal-distribute-center__right, .la-align-horizontal-distribute-center.la-on .la-align-horizontal-distribute-center__right { animation: la-align-horizontal-distribute-center-spread-r .6s cubic-bezier(.34,1.56,.64,1) both; }
@keyframes la-align-horizontal-distribute-center-spread-l { from { transform: translateX(1.5px); } to { transform: none; } }
@keyframes la-align-horizontal-distribute-center-spread-r { from { transform: translateX(-1.5px); } to { transform: none; } }
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-distribute-center .la-align-horizontal-distribute-center__left, .la-align-horizontal-distribute-center .la-align-horizontal-distribute-center__right { animation: none !important; } }
`

export function AlignHorizontalDistributeCenterIcon({ size = 24, animate, className, ...props }: AlignHorizontalDistributeCenterIconProps) {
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
      className={`la-align-horizontal-distribute-center${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-align-horizontal-distribute-center__left">
        <rect width="6" height="14" x="4" y="5" rx="2" />
        <path d="M7 22v-3" />
        <path d="M7 5V2" />
      </g>
      <g className="la-align-horizontal-distribute-center__right">
        <rect width="6" height="10" x="14" y="7" rx="2" />
        <path d="M17 22v-5" />
        <path d="M17 7V2" />
      </g>
    </svg>
  )
}

export default AlignHorizontalDistributeCenterIcon
