import type { SVGProps } from 'react'

export interface AlignHorizontalSpaceAroundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Making room on both sides: the two lines close in on the box and squeeze it thin, it heaves them back to where
// they belong, and relaxes in the middle with the same space on either side.
const css = `
.la-align-horizontal-space-around:hover .la-align-horizontal-space-around__box, .la-align-horizontal-space-around.la-on .la-align-horizontal-space-around__box { animation: la-align-horizontal-space-around-box 1.15s both; }
.la-align-horizontal-space-around:hover .la-align-horizontal-space-around__line-a, .la-align-horizontal-space-around.la-on .la-align-horizontal-space-around__line-a { animation: la-align-horizontal-space-around-line-a 1.15s both; }
.la-align-horizontal-space-around:hover .la-align-horizontal-space-around__line-b, .la-align-horizontal-space-around.la-on .la-align-horizontal-space-around__line-b { animation: la-align-horizontal-space-around-line-b 1.15s both; }
@keyframes la-align-horizontal-space-around-box {
  0%, 22% { x: 9px; y: 7px; width: 6px; height: 10px; animation-timing-function: linear; }
  30%, 44% { x: 10px; y: 4px; width: 4px; height: 16px; animation-timing-function: cubic-bezier(.3, .7, .3, 1); }
  60%, 66% { x: 4px; y: 8px; width: 16px; height: 8px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  92%, 100% { x: 9px; y: 7px; width: 6px; height: 10px; }
}
@keyframes la-align-horizontal-space-around-line-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  22% { transform: translateX(5px); animation-timing-function: linear; }
  30%, 44% { transform: translateX(6px); animation-timing-function: cubic-bezier(.3, .7, .3, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-align-horizontal-space-around-line-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  22% { transform: translateX(-5px); animation-timing-function: linear; }
  30%, 44% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.3, .7, .3, 1); }
  60%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-space-around .la-align-horizontal-space-around__box, .la-align-horizontal-space-around .la-align-horizontal-space-around__line-a, .la-align-horizontal-space-around .la-align-horizontal-space-around__line-b { animation: none !important; } }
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
