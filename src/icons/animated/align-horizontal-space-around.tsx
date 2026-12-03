import type { SVGProps } from 'react'

export interface AlignHorizontalSpaceAroundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-horizontal-space-around:hover .la-align-horizontal-space-around__box, .la-align-horizontal-space-around.la-on .la-align-horizontal-space-around__box { animation: la-align-horizontal-space-around-bounce 1s ease-in-out both; }
.la-align-horizontal-space-around:hover .la-align-horizontal-space-around__rail-a, .la-align-horizontal-space-around.la-on .la-align-horizontal-space-around__rail-a { animation: la-align-horizontal-space-around-hit-a 1s ease-out both; }
.la-align-horizontal-space-around:hover .la-align-horizontal-space-around__rail-b, .la-align-horizontal-space-around.la-on .la-align-horizontal-space-around__rail-b { animation: la-align-horizontal-space-around-hit-b 1s ease-out both; }
@keyframes la-align-horizontal-space-around-bounce {
  0%, 100% { transform: none; }
  16% { transform: translateX(-3.5px); }
  42% { transform: translateX(3.5px); }
  64% { transform: translateX(-1.4px); }
  82% { transform: translateX(0.53px); }
}
@keyframes la-align-horizontal-space-around-hit-a {
  0%, 13%, 27%, 100% { transform: none; }
  19% { transform: translateX(-0.8px); }
}
@keyframes la-align-horizontal-space-around-hit-b {
  0%, 39%, 53%, 100% { transform: none; }
  45% { transform: translateX(0.8px); }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-space-around .la-align-horizontal-space-around__box, .la-align-horizontal-space-around .la-align-horizontal-space-around__rail-a, .la-align-horizontal-space-around .la-align-horizontal-space-around__rail-b { animation: none !important; } }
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
      <path className="la-align-horizontal-space-around__rail-a" d="M4 22V2" />
      <path className="la-align-horizontal-space-around__rail-b" d="M20 22V2" />
    </svg>
  )
}

export default AlignHorizontalSpaceAroundIcon
