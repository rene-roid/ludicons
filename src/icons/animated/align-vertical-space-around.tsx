import type { SVGProps } from 'react'

export interface AlignVerticalSpaceAroundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-vertical-space-around:hover .la-align-vertical-space-around__box, .la-align-vertical-space-around.la-on .la-align-vertical-space-around__box { animation: la-align-vertical-space-around-bounce 1s ease-in-out both; }
.la-align-vertical-space-around:hover .la-align-vertical-space-around__rail-a, .la-align-vertical-space-around.la-on .la-align-vertical-space-around__rail-a { animation: la-align-vertical-space-around-hit-a 1s ease-out both; }
.la-align-vertical-space-around:hover .la-align-vertical-space-around__rail-b, .la-align-vertical-space-around.la-on .la-align-vertical-space-around__rail-b { animation: la-align-vertical-space-around-hit-b 1s ease-out both; }
@keyframes la-align-vertical-space-around-bounce {
  0%, 100% { transform: none; }
  16% { transform: translateY(-3.5px); }
  42% { transform: translateY(3.5px); }
  64% { transform: translateY(-1.4px); }
  82% { transform: translateY(0.53px); }
}
@keyframes la-align-vertical-space-around-hit-a {
  0%, 13%, 27%, 100% { transform: none; }
  19% { transform: translateY(-0.8px); }
}
@keyframes la-align-vertical-space-around-hit-b {
  0%, 39%, 53%, 100% { transform: none; }
  45% { transform: translateY(0.8px); }
}
@media (prefers-reduced-motion: reduce) { .la-align-vertical-space-around .la-align-vertical-space-around__box, .la-align-vertical-space-around .la-align-vertical-space-around__rail-a, .la-align-vertical-space-around .la-align-vertical-space-around__rail-b { animation: none !important; } }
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
      <path className="la-align-vertical-space-around__rail-b" d="M22 20H2" />
      <path className="la-align-vertical-space-around__rail-a" d="M22 4H2" />
    </svg>
  )
}

export default AlignVerticalSpaceAroundIcon
