import type { SVGProps } from 'react'

export interface AlignVerticalDistributeEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Even spacing: the two boxes slim down and crowd together in the middle, then the lines carry them apart to equal
// distances and they fill out again.
const css = `
.la-align-vertical-distribute-end:hover .la-align-vertical-distribute-end__unit-a, .la-align-vertical-distribute-end.la-on .la-align-vertical-distribute-end__unit-a { animation: la-align-vertical-distribute-end-unit-a .9s both; }
.la-align-vertical-distribute-end:hover .la-align-vertical-distribute-end__box-a, .la-align-vertical-distribute-end.la-on .la-align-vertical-distribute-end__box-a { animation: la-align-vertical-distribute-end-box-a .9s both; }
.la-align-vertical-distribute-end:hover .la-align-vertical-distribute-end__unit-b, .la-align-vertical-distribute-end.la-on .la-align-vertical-distribute-end__unit-b { animation: la-align-vertical-distribute-end-unit-b .9s both; }
.la-align-vertical-distribute-end:hover .la-align-vertical-distribute-end__box-b, .la-align-vertical-distribute-end.la-on .la-align-vertical-distribute-end__box-b { animation: la-align-vertical-distribute-end-box-b .9s both; }
@keyframes la-align-vertical-distribute-end-unit-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { transform: translateY(0.2px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-align-vertical-distribute-end-box-a {
  0% { x: 7px; y: 4px; width: 10px; height: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { x: 7px; y: 6.8px; width: 10px; height: 3.2px; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { x: 7px; y: 4px; width: 10px; height: 6px; }
}
@keyframes la-align-vertical-distribute-end-unit-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { transform: translateY(-3.2px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-align-vertical-distribute-end-box-b {
  0% { x: 5px; y: 14px; width: 14px; height: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { x: 5px; y: 16.8px; width: 14px; height: 3.2px; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { x: 5px; y: 14px; width: 14px; height: 6px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-vertical-distribute-end .la-align-vertical-distribute-end__unit-a, .la-align-vertical-distribute-end .la-align-vertical-distribute-end__box-a, .la-align-vertical-distribute-end .la-align-vertical-distribute-end__unit-b, .la-align-vertical-distribute-end .la-align-vertical-distribute-end__box-b { animation: none !important; } }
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
      <g className="la-align-vertical-distribute-end__unit-a">
        <rect className="la-align-vertical-distribute-end__box-a" width="10" height="6" x="7" y="4" rx="2" />
        <path d="M2 10h20" />
      </g>
      <g className="la-align-vertical-distribute-end__unit-b">
        <rect className="la-align-vertical-distribute-end__box-b" width="14" height="6" x="5" y="14" rx="2" />
        <path d="M2 20h20" />
      </g>
    </svg>
  )
}

export default AlignVerticalDistributeEndIcon
