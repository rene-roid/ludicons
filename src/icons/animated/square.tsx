import type { SVGProps } from 'react'

export interface SquareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tumbled: the block leans back, tips up onto its corner and topples over a quarter turn, landing flat on its next side with
// a thud that knocks it down a little before it eases home. While it stands on its corner it shrinks a touch (stroke
// width compensated) so the corners stay in the frame. After a quarter turn the outline is the same, so it ends at rest.
const css = `
.la-square .la-square__block { transform-box: view-box; transform-origin: 12px 12px; }
.la-square:hover .la-square__block, .la-square.la-on .la-square__block { animation: la-square-tumble 1s both; }
@keyframes la-square-tumble {
  0% { transform: none; stroke-width: 2px; animation-timing-function: ease-in-out; }
  22% { transform: rotate(-15deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  44% { transform: rotate(40deg) scale(.9); stroke-width: 2.22px; animation-timing-function: cubic-bezier(.4, .3, .9, .7); }
  60% { transform: translateY(1.6px) rotate(90deg); stroke-width: 2px; animation-timing-function: linear; }
  67% { transform: translateY(1.6px) rotate(90deg); stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90% { transform: rotate(90deg); stroke-width: 2px; animation-timing-function: steps(1, end); }
  99%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-square .la-square__block { animation: none !important; } }
`

export function SquareIcon({ size = 24, animate, className, ...props }: SquareIconProps) {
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
      className={`la-square${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-square__block" width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export default SquareIcon
