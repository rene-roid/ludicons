import type { SVGProps } from 'react'

export interface AlignVerticalSpaceAroundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The same space on both sides: the two lines close in and the box slims down to keep equal gaps, then all three open
// out together.
const css = `
.la-align-vertical-space-around:hover .la-align-vertical-space-around__line-a, .la-align-vertical-space-around.la-on .la-align-vertical-space-around__line-a { animation: la-align-vertical-space-around-line-a .9s both; }
.la-align-vertical-space-around:hover .la-align-vertical-space-around__box, .la-align-vertical-space-around.la-on .la-align-vertical-space-around__box { animation: la-align-vertical-space-around-box .9s both; }
.la-align-vertical-space-around:hover .la-align-vertical-space-around__line-b, .la-align-vertical-space-around.la-on .la-align-vertical-space-around__line-b { animation: la-align-vertical-space-around-line-b .9s both; }
@keyframes la-align-vertical-space-around-line-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { transform: translateY(2.8px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-align-vertical-space-around-box {
  0% { x: 7px; y: 9px; width: 10px; height: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { x: 7px; y: 10.4px; width: 10px; height: 3.2px; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { x: 7px; y: 9px; width: 10px; height: 6px; }
}
@keyframes la-align-vertical-space-around-line-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 44% { transform: translateY(-2.8px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-align-vertical-space-around .la-align-vertical-space-around__line-a, .la-align-vertical-space-around .la-align-vertical-space-around__box, .la-align-vertical-space-around .la-align-vertical-space-around__line-b { animation: none !important; } }
`

export function AlignVerticalSpaceAroundIcon({ size = 24, animate, className, ...props }: AlignVerticalSpaceAroundIconProps) {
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
      className={`la-align-vertical-space-around${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-vertical-space-around__box" width="10" height="6" x="7" y="9" rx="2" />
      <path className="la-align-vertical-space-around__line-a" d="M22 4H2" />
      <path className="la-align-vertical-space-around__line-b" d="M22 20H2" />
    </svg>
  )
}

export default AlignVerticalSpaceAroundIcon
