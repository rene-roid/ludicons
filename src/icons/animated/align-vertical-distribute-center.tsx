import type { SVGProps } from 'react'

export interface AlignVerticalDistributeCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Even spacing: the two boxes slim down and crowd together in the middle, then the lines carry them apart to equal
// distances and they fill out again.
const css = `
.la-align-vertical-distribute-center:hover .la-align-vertical-distribute-center__unit-a, .la-align-vertical-distribute-center.la-on .la-align-vertical-distribute-center__unit-a { animation: la-align-vertical-distribute-center-unit-a .9s both; }
.la-align-vertical-distribute-center:hover .la-align-vertical-distribute-center__box-a, .la-align-vertical-distribute-center.la-on .la-align-vertical-distribute-center__box-a { animation: la-align-vertical-distribute-center-box-a .9s both; }
.la-align-vertical-distribute-center:hover .la-align-vertical-distribute-center__unit-b, .la-align-vertical-distribute-center.la-on .la-align-vertical-distribute-center__unit-b { animation: la-align-vertical-distribute-center-unit-b .9s both; }
.la-align-vertical-distribute-center:hover .la-align-vertical-distribute-center__box-b, .la-align-vertical-distribute-center.la-on .la-align-vertical-distribute-center__box-b { animation: la-align-vertical-distribute-center-box-b .9s both; }
@keyframes la-align-vertical-distribute-center-unit-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { transform: translateY(1.65px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-align-vertical-distribute-center-box-a {
  0% { x: 7px; y: 4px; width: 10px; height: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { x: 7px; y: 5.4px; width: 10px; height: 3.2px; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { x: 7px; y: 4px; width: 10px; height: 6px; }
}
@keyframes la-align-vertical-distribute-center-unit-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { transform: translateY(-1.65px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-align-vertical-distribute-center-box-b {
  0% { x: 5px; y: 14px; width: 14px; height: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { x: 5px; y: 15.4px; width: 14px; height: 3.2px; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { x: 5px; y: 14px; width: 14px; height: 6px; }
}
@media (prefers-reduced-motion: reduce) { .la-align-vertical-distribute-center .la-align-vertical-distribute-center__unit-a, .la-align-vertical-distribute-center .la-align-vertical-distribute-center__box-a, .la-align-vertical-distribute-center .la-align-vertical-distribute-center__unit-b, .la-align-vertical-distribute-center .la-align-vertical-distribute-center__box-b { animation: none !important; } }
`

export function AlignVerticalDistributeCenterIcon({ size = 24, animate, className, ...props }: AlignVerticalDistributeCenterIconProps) {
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
      className={`la-align-vertical-distribute-center${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-align-vertical-distribute-center__unit-a">
        <rect className="la-align-vertical-distribute-center__box-a" width="10" height="6" x="7" y="4" rx="2" />
        <path d="M22 7h-5" />
        <path d="M7 7H2" />
      </g>
      <g className="la-align-vertical-distribute-center__unit-b">
        <rect className="la-align-vertical-distribute-center__box-b" width="14" height="6" x="5" y="14" rx="2" />
        <path d="M22 17h-3" />
        <path d="M5 17H2" />
      </g>
    </svg>
  )
}

export default AlignVerticalDistributeCenterIcon
