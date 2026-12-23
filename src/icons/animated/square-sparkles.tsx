import type { SVGProps } from 'react'

export interface SquareSparklesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Twinkling: the light passes from one sparkle to the other and back. The big one turns and dwindles to a glint as the
// small one flares up; then the small one dims again and the big one turns on round and bursts back, lit solid, before
// its light fades into its middle. The fill is an `__fx` copy under the outline; the frame holds still.
const css = `
.la-square-sparkles .la-square-sparkles__big { transform-box: view-box; transform-origin: 16px 8px; }
.la-square-sparkles .la-square-sparkles__small { transform-box: view-box; transform-origin: 9px 15px; }
.la-square-sparkles .la-square-sparkles__fx-lit { transform-box: view-box; transform-origin: 16px 8px; transform: scale(0); }
.la-square-sparkles:hover .la-square-sparkles__big, .la-square-sparkles.la-on .la-square-sparkles__big { animation: la-square-sparkles-big 1.15s both; }
.la-square-sparkles:hover .la-square-sparkles__small, .la-square-sparkles.la-on .la-square-sparkles__small { animation: la-square-sparkles-small 1.15s both; }
.la-square-sparkles:hover .la-square-sparkles__fx-lit, .la-square-sparkles.la-on .la-square-sparkles__fx-lit { animation: la-square-sparkles-lit 1.15s both; }
@keyframes la-square-sparkles-big {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  25%, 34% { transform: rotate(45deg) scale(.42); stroke-width: 3px; animation-timing-function: cubic-bezier(.3, .7, .3, 1); }
  56% { transform: rotate(90deg) scale(1); stroke-width: 2px; animation-timing-function: steps(1, end); }
  57%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-square-sparkles-small {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  25%, 34% { transform: scale(1.8); stroke-width: 1.4px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  54%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-square-sparkles-lit {
  0%, 33% { transform: scale(0); animation-timing-function: steps(1, start); }
  34%, 66% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  88%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-square-sparkles .la-square-sparkles__big, .la-square-sparkles .la-square-sparkles__small, .la-square-sparkles .la-square-sparkles__fx-lit { animation: none !important; } }
`

export function SquareSparklesIcon({ size = 24, animate, className, ...props }: SquareSparklesIconProps) {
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
      className={`la-square-sparkles${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6" />
      <g className="la-square-sparkles__small">
        <path d="M11 15H7" />
        <path d="M9 13v4" />
      </g>
      <g className="la-square-sparkles__big">
        <path className="la-square-sparkles__fx-lit" fill="currentColor" stroke="none" d="M15.41 2.49a.6.6 0 0 1 1.18 0l.63 3.334a1.2 1.2 0 0 0 .956.955l3.334.631a.6.6 0 0 1 0 1.18l-3.334.63a1.2 1.2 0 0 0-.955.956l-.631 3.334a.6.6 0 0 1-1.18 0l-.63-3.334a1.2 1.2 0 0 0-.956-.955L10.49 8.59a.6.6 0 0 1 0-1.18l3.334-.63a1.2 1.2 0 0 0 .955-.956z" />
        <path d="M15.41 2.49a.6.6 0 0 1 1.18 0l.63 3.334a1.2 1.2 0 0 0 .956.955l3.334.631a.6.6 0 0 1 0 1.18l-3.334.63a1.2 1.2 0 0 0-.955.956l-.631 3.334a.6.6 0 0 1-1.18 0l-.63-3.334a1.2 1.2 0 0 0-.956-.955L10.49 8.59a.6.6 0 0 1 0-1.18l3.334-.63a1.2 1.2 0 0 0 .955-.956z" />
      </g>
    </svg>
  )
}

export default SquareSparklesIcon
