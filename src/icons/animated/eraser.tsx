import type { SVGProps } from 'react'

export interface EraserIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rubs a line out: the eraser is tipped up on its corner and scrubs along the line in two hard strokes, each one taking
// more of it away until the page is clean, then slides back to its place, leaving the line behind it.
const css = `
.la-eraser .la-eraser__fx-parts, .la-eraser .la-eraser__fx-line { opacity: 0; }
.la-eraser .la-eraser__body { transform-box: view-box; transform-origin: 8.6px 21px; }
.la-eraser:hover .la-eraser__whole, .la-eraser.la-on .la-eraser__whole { animation: la-eraser-swap 1.15s both; }
.la-eraser:hover .la-eraser__fx-parts, .la-eraser.la-on .la-eraser__fx-parts { animation: la-eraser-parts 1.15s both; }
.la-eraser:hover .la-eraser__body, .la-eraser.la-on .la-eraser__body { animation: la-eraser-rub 1.15s both; }
.la-eraser:hover .la-eraser__fx-line, .la-eraser.la-on .la-eraser__fx-line { animation: la-eraser-line 1.15s both; }
@keyframes la-eraser-swap {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .5%, 97% { opacity: 0; animation-timing-function: steps(1, end); }
  97.1%, 100% { opacity: 1; }
}
@keyframes la-eraser-parts {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .5%, 97% { opacity: 1; animation-timing-function: steps(1, end); }
  97.1%, 100% { opacity: 0; }
}
@keyframes la-eraser-rub {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14% { transform: translate(0.2px, 0px) rotate(-10deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27% { transform: translate(5.4px, 0px) rotate(-20deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37% { transform: translate(1px, 0px) rotate(-12deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  52%, 62% { transform: translate(7.2px, 0px) rotate(-24deg) scale(0.82); stroke-width: 2.44px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-eraser-line {
  0% { opacity: 0; stroke-dasharray: 1.05 3; animation-timing-function: steps(1, end); }
  .5%, 14% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27%, 40% { opacity: 1; stroke-dasharray: .5 3; animation-timing-function: cubic-bezier(.45, 0, .7, .7); }
  50% { opacity: 1; stroke-dasharray: .08 3; animation-timing-function: steps(1, end); }
  50.1%, 68.9% { opacity: 0; stroke-dasharray: .2 3; animation-timing-function: steps(1, end); }
  69% { opacity: 1; stroke-dasharray: .2 3; animation-timing-function: cubic-bezier(.2, .3, .5, 1); }
  90%, 97% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: steps(1, end); }
  97.1%, 100% { opacity: 0; stroke-dasharray: 1.05 3; }
}
@media (prefers-reduced-motion: reduce) { .la-eraser .la-eraser__whole, .la-eraser .la-eraser__fx-parts, .la-eraser .la-eraser__body, .la-eraser .la-eraser__fx-line { animation: none !important; } }
`

export function EraserIcon({ size = 24, animate, className, ...props }: EraserIconProps) {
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
      className={`la-eraser${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-eraser__whole">
        <path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21" />
        <path className="la-eraser__band" d="m5.082 11.09 8.828 8.828" />
      </g>
      {/* stand-ins: the eraser on its own and the line it rubs out */}
      <path className="la-eraser__fx-line" pathLength={1} d="M21 21H13" />
      <g className="la-eraser__body">
        <path className="la-eraser__fx-parts" d="M12.834 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21" />
        <path className="la-eraser__fx-parts" d="m5.082 11.09 8.828 8.828" />
      </g>
    </svg>
  )
}

export default EraserIcon
