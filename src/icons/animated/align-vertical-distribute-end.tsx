import type { SVGProps } from 'react'

export interface AlignVerticalDistributeEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spacing by the lines: each box folds away into its own line, the two bare lines bunch up together, spread out
// again to their proper distance, and only then do the boxes unfold off the bottom of them.
const css = `
.la-align-vertical-distribute-end:hover .la-align-vertical-distribute-end__col-a, .la-align-vertical-distribute-end.la-on .la-align-vertical-distribute-end__col-a { animation: la-align-vertical-distribute-end-col-a 1.1s both; }
.la-align-vertical-distribute-end:hover .la-align-vertical-distribute-end__box-a, .la-align-vertical-distribute-end.la-on .la-align-vertical-distribute-end__box-a { animation: la-align-vertical-distribute-end-box-a 1.1s both; }
.la-align-vertical-distribute-end:hover .la-align-vertical-distribute-end__col-b, .la-align-vertical-distribute-end.la-on .la-align-vertical-distribute-end__col-b { animation: la-align-vertical-distribute-end-col-b 1.1s both; }
.la-align-vertical-distribute-end:hover .la-align-vertical-distribute-end__box-b, .la-align-vertical-distribute-end.la-on .la-align-vertical-distribute-end__box-b { animation: la-align-vertical-distribute-end-box-b 1.1s both; }
@keyframes la-align-vertical-distribute-end-col-a {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  38%, 48% { transform: translateY(-6px); animation-timing-function: cubic-bezier(.7, 0, .2, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-align-vertical-distribute-end-box-a {
  0% { x: 5px; y: 14px; width: 14px; height: 6px; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  22%, 62% { x: 5px; y: 20px; width: 14px; height: 0.01px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92%, 100% { x: 5px; y: 14px; width: 14px; height: 6px; }
}
@keyframes la-align-vertical-distribute-end-col-b {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  38%, 48% { transform: none; animation-timing-function: cubic-bezier(.7, 0, .2, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-align-vertical-distribute-end-box-b {
  0% { x: 7px; y: 4px; width: 10px; height: 6px; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  22%, 62% { x: 7px; y: 9.99px; width: 10px; height: 0.01px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92%, 100% { x: 7px; y: 4px; width: 10px; height: 6px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-vertical-distribute-end .la-align-vertical-distribute-end__col-a, .la-align-vertical-distribute-end .la-align-vertical-distribute-end__box-a, .la-align-vertical-distribute-end .la-align-vertical-distribute-end__col-b, .la-align-vertical-distribute-end .la-align-vertical-distribute-end__box-b { animation: none !important; } }
`

export function AlignVerticalDistributeEndIcon({ size = 24, animate, className, ...props }: AlignVerticalDistributeEndIconProps) {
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
      className={`la-align-vertical-distribute-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-align-vertical-distribute-end__col-a">
        <rect className="la-align-vertical-distribute-end__box-a" width="14" height="6" x="5" y="14" rx="2" />
        <path d="M2 20h20" />
      </g>
      <g className="la-align-vertical-distribute-end__col-b">
        <rect className="la-align-vertical-distribute-end__box-b" width="10" height="6" x="7" y="4" rx="2" />
        <path d="M2 10h20" />
      </g>
    </svg>
  )
}

export default AlignVerticalDistributeEndIcon
