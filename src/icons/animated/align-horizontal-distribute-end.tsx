import type { SVGProps } from 'react'

export interface AlignHorizontalDistributeEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spacing by the lines: each box folds away into its own line, the two bare lines bunch up together, spread out
// again to their proper distance, and only then do the boxes unfold off the right of them.
const css = `
.la-align-horizontal-distribute-end:hover .la-align-horizontal-distribute-end__col-a, .la-align-horizontal-distribute-end.la-on .la-align-horizontal-distribute-end__col-a { animation: la-align-horizontal-distribute-end-col-a 1.1s both; }
.la-align-horizontal-distribute-end:hover .la-align-horizontal-distribute-end__box-a, .la-align-horizontal-distribute-end.la-on .la-align-horizontal-distribute-end__box-a { animation: la-align-horizontal-distribute-end-box-a 1.1s both; }
.la-align-horizontal-distribute-end:hover .la-align-horizontal-distribute-end__col-b, .la-align-horizontal-distribute-end.la-on .la-align-horizontal-distribute-end__col-b { animation: la-align-horizontal-distribute-end-col-b 1.1s both; }
.la-align-horizontal-distribute-end:hover .la-align-horizontal-distribute-end__box-b, .la-align-horizontal-distribute-end.la-on .la-align-horizontal-distribute-end__box-b { animation: la-align-horizontal-distribute-end-box-b 1.1s both; }
@keyframes la-align-horizontal-distribute-end-col-a {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  38%, 48% { transform: none; animation-timing-function: cubic-bezier(.7, 0, .2, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-align-horizontal-distribute-end-box-a {
  0% { x: 4px; y: 5px; width: 6px; height: 14px; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  22%, 62% { x: 9.99px; y: 5px; width: 0.01px; height: 14px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92%, 100% { x: 4px; y: 5px; width: 6px; height: 14px; }
}
@keyframes la-align-horizontal-distribute-end-col-b {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  38%, 48% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.7, 0, .2, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-align-horizontal-distribute-end-box-b {
  0% { x: 14px; y: 7px; width: 6px; height: 10px; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  22%, 62% { x: 20px; y: 7px; width: 0.01px; height: 10px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92%, 100% { x: 14px; y: 7px; width: 6px; height: 10px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-distribute-end .la-align-horizontal-distribute-end__col-a, .la-align-horizontal-distribute-end .la-align-horizontal-distribute-end__box-a, .la-align-horizontal-distribute-end .la-align-horizontal-distribute-end__col-b, .la-align-horizontal-distribute-end .la-align-horizontal-distribute-end__box-b { animation: none !important; } }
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
      <g className="la-align-horizontal-distribute-end__col-a">
        <rect className="la-align-horizontal-distribute-end__box-a" width="6" height="14" x="4" y="5" rx="2" />
        <path d="M10 2v20" />
      </g>
      <g className="la-align-horizontal-distribute-end__col-b">
        <rect className="la-align-horizontal-distribute-end__box-b" width="6" height="10" x="14" y="7" rx="2" />
        <path d="M20 2v20" />
      </g>
    </svg>
  )
}

export default AlignHorizontalDistributeEndIcon
