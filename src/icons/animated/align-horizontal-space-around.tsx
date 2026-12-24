import type { SVGProps } from 'react'

export interface AlignHorizontalSpaceAroundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The same space on both sides: the two lines close in and the box slims down to keep equal gaps, then all three open
// out together.
const css = `
.la-align-horizontal-space-around:hover .la-align-horizontal-space-around__line-a, .la-align-horizontal-space-around.la-on .la-align-horizontal-space-around__line-a { animation: la-align-horizontal-space-around-line-a .9s both; }
.la-align-horizontal-space-around:hover .la-align-horizontal-space-around__box, .la-align-horizontal-space-around.la-on .la-align-horizontal-space-around__box { animation: la-align-horizontal-space-around-box .9s both; }
.la-align-horizontal-space-around:hover .la-align-horizontal-space-around__line-b, .la-align-horizontal-space-around.la-on .la-align-horizontal-space-around__line-b { animation: la-align-horizontal-space-around-line-b .9s both; }
@keyframes la-align-horizontal-space-around-line-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { transform: translateX(2.8px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-align-horizontal-space-around-box {
  0% { x: 9px; y: 7px; width: 6px; height: 10px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { x: 10.4px; y: 7px; width: 3.2px; height: 10px; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { x: 9px; y: 7px; width: 6px; height: 10px; }
}
@keyframes la-align-horizontal-space-around-line-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { transform: translateX(-2.8px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-space-around .la-align-horizontal-space-around__line-a, .la-align-horizontal-space-around .la-align-horizontal-space-around__box, .la-align-horizontal-space-around .la-align-horizontal-space-around__line-b { animation: none !important; } }
`

export function AlignHorizontalSpaceAroundIcon({ size = 24, animate, className, ...props }: AlignHorizontalSpaceAroundIconProps) {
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
      className={`la-align-horizontal-space-around${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-horizontal-space-around__box" width="6" height="10" x="9" y="7" rx="2" />
      <path className="la-align-horizontal-space-around__line-a" d="M4 22V2" />
      <path className="la-align-horizontal-space-around__line-b" d="M20 22V2" />
    </svg>
  )
}

export default AlignHorizontalSpaceAroundIcon
