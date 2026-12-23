import type { SVGProps } from 'react'

export interface AlignHorizontalDistributeCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spacing by the lines: each box folds away into its own line, the two bare lines bunch up together, spread out
// again to their proper distance, and only then do the boxes unfold around the middle of them.
const css = `
.la-align-horizontal-distribute-center:hover .la-align-horizontal-distribute-center__col-a, .la-align-horizontal-distribute-center.la-on .la-align-horizontal-distribute-center__col-a { animation: la-align-horizontal-distribute-center-col-a 1.1s both; }
.la-align-horizontal-distribute-center:hover .la-align-horizontal-distribute-center__box-a, .la-align-horizontal-distribute-center.la-on .la-align-horizontal-distribute-center__box-a { animation: la-align-horizontal-distribute-center-box-a 1.1s both; }
.la-align-horizontal-distribute-center:hover .la-align-horizontal-distribute-center__col-b, .la-align-horizontal-distribute-center.la-on .la-align-horizontal-distribute-center__col-b { animation: la-align-horizontal-distribute-center-col-b 1.1s both; }
.la-align-horizontal-distribute-center:hover .la-align-horizontal-distribute-center__box-b, .la-align-horizontal-distribute-center.la-on .la-align-horizontal-distribute-center__box-b { animation: la-align-horizontal-distribute-center-box-b 1.1s both; }
@keyframes la-align-horizontal-distribute-center-col-a {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  38%, 48% { transform: translateX(3px); animation-timing-function: cubic-bezier(.7, 0, .2, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-align-horizontal-distribute-center-box-a {
  0% { x: 4px; y: 5px; width: 6px; height: 14px; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  22%, 62% { x: 7px; y: 5px; width: 0.01px; height: 14px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92%, 100% { x: 4px; y: 5px; width: 6px; height: 14px; }
}
@keyframes la-align-horizontal-distribute-center-col-b {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  38%, 48% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.7, 0, .2, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-align-horizontal-distribute-center-box-b {
  0% { x: 14px; y: 7px; width: 6px; height: 10px; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  22%, 62% { x: 17px; y: 7px; width: 0.01px; height: 10px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92%, 100% { x: 14px; y: 7px; width: 6px; height: 10px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-distribute-center .la-align-horizontal-distribute-center__col-a, .la-align-horizontal-distribute-center .la-align-horizontal-distribute-center__box-a, .la-align-horizontal-distribute-center .la-align-horizontal-distribute-center__col-b, .la-align-horizontal-distribute-center .la-align-horizontal-distribute-center__box-b { animation: none !important; } }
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
      <g className="la-align-horizontal-distribute-center__col-a">
        <rect className="la-align-horizontal-distribute-center__box-a" width="6" height="14" x="4" y="5" rx="2" />
        <path d="M7 22v-3" />
        <path d="M7 5V2" />
      </g>
      <g className="la-align-horizontal-distribute-center__col-b">
        <rect className="la-align-horizontal-distribute-center__box-b" width="6" height="10" x="14" y="7" rx="2" />
        <path d="M17 22v-5" />
        <path d="M17 7V2" />
      </g>
    </svg>
  )
}

export default AlignHorizontalDistributeCenterIcon
