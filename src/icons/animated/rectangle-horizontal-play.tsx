import type { SVGProps } from 'react'

export interface RectangleHorizontalPlayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Play, on a wide screen: square-play's kick with the whole width to run in: the triangle is cocked back to the left,
// squashed against its flat side, shoots across the screen the way it points, holds a beat by the far edge and eases back.
const css = `
.la-rectangle-horizontal-play .la-rectangle-horizontal-play__play { transform-box: view-box; transform-origin: 10px 12px; }
.la-rectangle-horizontal-play:hover .la-rectangle-horizontal-play__play, .la-rectangle-horizontal-play.la-on .la-rectangle-horizontal-play__play { animation: la-rectangle-horizontal-play-kick 1s both; }
@keyframes la-rectangle-horizontal-play-kick {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28%, 33% { transform: translateX(-4px) scaleX(.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 58% { transform: translateX(3px); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rectangle-horizontal-play .la-rectangle-horizontal-play__play { animation: none !important; } }
`

export function RectangleHorizontalPlayIcon({ size = 24, animate, className, ...props }: RectangleHorizontalPlayIconProps) {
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
      className={`la-rectangle-horizontal-play${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-rectangle-horizontal-play__play">
        <path d="M15.033 11.44a.65.65 0 0 1 0 1.12l-4.065 2.352a.65.65 0 0 1-.968-.56V9.648a.65.65 0 0 1 .967-.56z" />
      </g>
      <rect x="2" y="5" width="20" height="14" rx="2" />
    </svg>
  )
}

export default RectangleHorizontalPlayIcon
