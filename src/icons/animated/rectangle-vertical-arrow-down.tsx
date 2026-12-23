import { useId } from 'react'
import type { SVGProps } from 'react'

export interface RectangleVerticalArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Downloaded: the arrow drops through the bottom of the screen and lands in the phone, which fills up solid from the bottom and
// shows a tick; then the screen clears from the top and the next arrow comes down.
const css = `
.la-rectangle-vertical-arrow-down .la-rectangle-vertical-arrow-down__fx-ink { opacity: 0; }
.la-rectangle-vertical-arrow-down .la-rectangle-vertical-arrow-down__fx-ink { transform-box: view-box; transform-origin: 12px 21.5px; }
.la-rectangle-vertical-arrow-down:hover .la-rectangle-vertical-arrow-down__arrow, .la-rectangle-vertical-arrow-down.la-on .la-rectangle-vertical-arrow-down__arrow { animation: la-rectangle-vertical-arrow-down-drop 1.3s both; }
.la-rectangle-vertical-arrow-down:hover .la-rectangle-vertical-arrow-down__fx-ink, .la-rectangle-vertical-arrow-down.la-on .la-rectangle-vertical-arrow-down__fx-ink { animation: la-rectangle-vertical-arrow-down-ink-on 1.3s both, la-rectangle-vertical-arrow-down-fill 1.3s both; }
.la-rectangle-vertical-arrow-down:hover .la-rectangle-vertical-arrow-down__tick, .la-rectangle-vertical-arrow-down.la-on .la-rectangle-vertical-arrow-down__tick { animation: la-rectangle-vertical-arrow-down-show 1.3s both; }
@keyframes la-rectangle-vertical-arrow-down-drop {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  10% { transform: translate(0px, -1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22% { transform: translate(0px, 12.5px); animation-timing-function: steps(1, end); }
  82% { transform: translate(0px, -15px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-rectangle-vertical-arrow-down-ink-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; animation-timing-function: steps(1, end); }
  85% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-rectangle-vertical-arrow-down-fill {
  0%, 20% { transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  46%, 72% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85%, 100% { transform: scaleY(0); }
}
@keyframes la-rectangle-vertical-arrow-down-show {
  0%, 48% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  58%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-rectangle-vertical-arrow-down .la-rectangle-vertical-arrow-down__arrow, .la-rectangle-vertical-arrow-down .la-rectangle-vertical-arrow-down__fx-ink, .la-rectangle-vertical-arrow-down .la-rectangle-vertical-arrow-down__tick { animation: none !important; } }
`

export function RectangleVerticalArrowDownIcon({ size = 24, animate, className, ...props }: RectangleVerticalArrowDownIconProps) {
  const id = `la-rectangle-vertical-arrow-down-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-rectangle-vertical-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-screen`}><rect x="5" y="3" width="14" height="18" /></clipPath>
        <mask id={`${id}-done`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-rectangle-vertical-arrow-down__tick" pathLength={1} d="m8.8 12.3 2.3 2.3 4.2-4.9" stroke="#000" />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-screen)`}>
        <g className="la-rectangle-vertical-arrow-down__arrow">
          <path d="M12 15V9" />
          <path d="m15 12-3 3-3-3" />
        </g>
      </g>
      <g mask={`url(#${id}-done)`}>
        <path className="la-rectangle-vertical-arrow-down__fx-ink" d="M5.5 2.5h13v19h-13z" fill="currentColor" stroke="none" />
      </g>
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
    </svg>
  )
}

export default RectangleVerticalArrowDownIcon
