import type { SVGProps } from 'react'

export interface XIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Slash, slash: both strokes are drawn back into the top corners like two swords, then cut down across each other one after
// the other. Each blow knocks the mark the way it was struck.
const css = `
.la-x:hover .la-x__mark, .la-x.la-on .la-x__mark { animation: la-x-knock 1s both; }
.la-x:hover .la-x__first, .la-x.la-on .la-x__first { animation: la-x-first 1s both; }
.la-x:hover .la-x__second, .la-x.la-on .la-x__second { animation: la-x-second 1s both; }
@keyframes la-x-first {
  0% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  20%, 27% { transform: translate(4px, -4px); stroke-dasharray: 1.05 1.05; stroke-dashoffset: .72; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37%, 41% { transform: translate(-2px, 2px); stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  50%, 100% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-x-second {
  0% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  20%, 48% { transform: translate(-4px, -4px); stroke-dasharray: 1.05 1.05; stroke-dashoffset: .72; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58%, 100% { transform: none; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-x-knock {
  0%, 57% { transform: none; animation-timing-function: steps(1, start); }
  58%, 68% { transform: translate(2.5px, 2.5px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-x .la-x__mark, .la-x .la-x__first, .la-x .la-x__second { animation: none !important; } }
`

export function XIcon({ size = 24, animate, className, ...props }: XIconProps) {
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
      className={`la-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-x__mark">
        <path className="la-x__first" pathLength={1} d="M18 6 6 18" />
        <path className="la-x__second" pathLength={1} d="m6 6 12 12" />
      </g>
    </svg>
  )
}

export default XIcon
