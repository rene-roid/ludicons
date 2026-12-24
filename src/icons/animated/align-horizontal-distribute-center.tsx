import type { SVGProps } from 'react'

export interface AlignHorizontalDistributeCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Even spacing: the two boxes slim down and crowd together in the middle, then the lines carry them apart to equal
// distances and they fill out again.
const css = `
.la-align-horizontal-distribute-center:hover .la-align-horizontal-distribute-center__unit-a, .la-align-horizontal-distribute-center.la-on .la-align-horizontal-distribute-center__unit-a { animation: la-align-horizontal-distribute-center-unit-a .9s both; }
.la-align-horizontal-distribute-center:hover .la-align-horizontal-distribute-center__box-a, .la-align-horizontal-distribute-center.la-on .la-align-horizontal-distribute-center__box-a { animation: la-align-horizontal-distribute-center-box-a .9s both; }
.la-align-horizontal-distribute-center:hover .la-align-horizontal-distribute-center__unit-b, .la-align-horizontal-distribute-center.la-on .la-align-horizontal-distribute-center__unit-b { animation: la-align-horizontal-distribute-center-unit-b .9s both; }
.la-align-horizontal-distribute-center:hover .la-align-horizontal-distribute-center__box-b, .la-align-horizontal-distribute-center.la-on .la-align-horizontal-distribute-center__box-b { animation: la-align-horizontal-distribute-center-box-b .9s both; }
@keyframes la-align-horizontal-distribute-center-unit-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { transform: translateX(1.65px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-align-horizontal-distribute-center-box-a {
  0% { x: 4px; y: 5px; width: 6px; height: 14px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { x: 5.4px; y: 5px; width: 3.2px; height: 14px; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { x: 4px; y: 5px; width: 6px; height: 14px; }
}
@keyframes la-align-horizontal-distribute-center-unit-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { transform: translateX(-1.65px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-align-horizontal-distribute-center-box-b {
  0% { x: 14px; y: 7px; width: 6px; height: 10px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { x: 15.4px; y: 7px; width: 3.2px; height: 10px; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { x: 14px; y: 7px; width: 6px; height: 10px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-distribute-center .la-align-horizontal-distribute-center__unit-a, .la-align-horizontal-distribute-center .la-align-horizontal-distribute-center__box-a, .la-align-horizontal-distribute-center .la-align-horizontal-distribute-center__unit-b, .la-align-horizontal-distribute-center .la-align-horizontal-distribute-center__box-b { animation: none !important; } }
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
      <g className="la-align-horizontal-distribute-center__unit-a">
        <rect className="la-align-horizontal-distribute-center__box-a" width="6" height="14" x="4" y="5" rx="2" />
        <path d="M7 22v-3" />
        <path d="M7 5V2" />
      </g>
      <g className="la-align-horizontal-distribute-center__unit-b">
        <rect className="la-align-horizontal-distribute-center__box-b" width="6" height="10" x="14" y="7" rx="2" />
        <path d="M17 22v-5" />
        <path d="M17 7V2" />
      </g>
    </svg>
  )
}

export default AlignHorizontalDistributeCenterIcon
