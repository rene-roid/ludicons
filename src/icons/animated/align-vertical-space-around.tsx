import type { SVGProps } from 'react'

export interface AlignVerticalSpaceAroundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Making room on both sides: the two lines close in on the box and squeeze it thin, it heaves them back to where
// they belong, and relaxes in the middle with the same space on either side.
const css = `
.la-align-vertical-space-around:hover .la-align-vertical-space-around__box, .la-align-vertical-space-around.la-on .la-align-vertical-space-around__box { animation: la-align-vertical-space-around-box 1.15s both; }
.la-align-vertical-space-around:hover .la-align-vertical-space-around__line-a, .la-align-vertical-space-around.la-on .la-align-vertical-space-around__line-a { animation: la-align-vertical-space-around-line-a 1.15s both; }
.la-align-vertical-space-around:hover .la-align-vertical-space-around__line-b, .la-align-vertical-space-around.la-on .la-align-vertical-space-around__line-b { animation: la-align-vertical-space-around-line-b 1.15s both; }
@keyframes la-align-vertical-space-around-box {
  0%, 22% { x: 7px; y: 9px; width: 10px; height: 6px; animation-timing-function: linear; }
  30%, 44% { x: 4px; y: 10px; width: 16px; height: 4px; animation-timing-function: cubic-bezier(.3, .7, .3, 1); }
  60%, 66% { x: 8px; y: 4px; width: 8px; height: 16px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  92%, 100% { x: 7px; y: 9px; width: 10px; height: 6px; }
}
@keyframes la-align-vertical-space-around-line-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  22% { transform: translateY(5px); animation-timing-function: linear; }
  30%, 44% { transform: translateY(6px); animation-timing-function: cubic-bezier(.3, .7, .3, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-align-vertical-space-around-line-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  22% { transform: translateY(-5px); animation-timing-function: linear; }
  30%, 44% { transform: translateY(-6px); animation-timing-function: cubic-bezier(.3, .7, .3, 1); }
  60%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-align-vertical-space-around .la-align-vertical-space-around__box, .la-align-vertical-space-around .la-align-vertical-space-around__line-a, .la-align-vertical-space-around .la-align-vertical-space-around__line-b { animation: none !important; } }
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
