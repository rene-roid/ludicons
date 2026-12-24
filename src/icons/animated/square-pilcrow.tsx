import type { SVGProps } from 'react'

export interface SquarePilcrowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// New paragraph: the mark lies down and becomes one: its two stems swing over flat into two lines of text, and the bowl is reeled in
// until only the short first line is left, indented as it should be. It can be read for a beat, then it all stands up again.
// Both stems turn together about the middle of the box, a quarter turn, which lands them exactly on the lines.
const css = `
.la-square-pilcrow .la-square-pilcrow__stems { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-pilcrow:hover .la-square-pilcrow__stems, .la-square-pilcrow.la-on .la-square-pilcrow__stems { animation: la-square-pilcrow-stems 1.2s both; }
.la-square-pilcrow:hover .la-square-pilcrow__bowl, .la-square-pilcrow.la-on .la-square-pilcrow__bowl { animation: la-square-pilcrow-bowl 1.2s both; }
@keyframes la-square-pilcrow-stems {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24.17%, 58.33% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.67%, 100% { transform: none; }
}
@keyframes la-square-pilcrow-bowl {
  0%, 5.83% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.17%, 60% { transform: translateY(1px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.61; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.17%, 100% { transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-pilcrow .la-square-pilcrow__stems, .la-square-pilcrow .la-square-pilcrow__bowl { animation: none !important; } }
`

export function SquarePilcrowIcon({ size = 24, animate, className, ...props }: SquarePilcrowIconProps) {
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
      className={`la-square-pilcrow${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-pilcrow__bowl" pathLength={1} d="M12 12H9.5a2.5 2.5 0 0 1 0-5H17" />
      <g className="la-square-pilcrow__stems">
        <path d="M12 7v10" />
        <path d="M16 7v10" />
      </g>
    </svg>
  )
}

export default SquarePilcrowIcon
