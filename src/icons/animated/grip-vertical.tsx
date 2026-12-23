import type { SVGProps } from 'react'

export interface GripVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dragging the handle: its dots are hauled up in a bunch, the top pair leading and the others catching up, then
// dragged down to the other end with the bottom pair leading, and let go to spread out again.
const css = `
.la-grip-vertical:hover .la-grip-vertical__top, .la-grip-vertical.la-on .la-grip-vertical__top { animation: la-grip-vertical-top 1.2s both; }
.la-grip-vertical:hover .la-grip-vertical__middle, .la-grip-vertical.la-on .la-grip-vertical__middle { animation: la-grip-vertical-middle 1.2s both; }
.la-grip-vertical:hover .la-grip-vertical__bottom, .la-grip-vertical.la-on .la-grip-vertical__bottom { animation: la-grip-vertical-bottom 1.2s both; }
@keyframes la-grip-vertical-top {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  26%, 52% { transform: translate(0px, -2.5px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  74%, 80% { transform: translate(0px, 5.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-grip-vertical-middle {
  0%, 11% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  31%, 47% { transform: translate(0px, -4px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  69%, 77% { transform: translate(0px, 4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-grip-vertical-bottom {
  0%, 16% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  36%, 42% { transform: translate(0px, -5.5px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  64%, 74% { transform: translate(0px, 2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-grip-vertical .la-grip-vertical__top, .la-grip-vertical .la-grip-vertical__middle, .la-grip-vertical .la-grip-vertical__bottom { animation: none !important; } }
`

export function GripVerticalIcon({ size = 24, animate, className, ...props }: GripVerticalIconProps) {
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
      className={`la-grip-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-grip-vertical__top">
        <circle cx="9" cy="5" r="1" />
        <circle cx="15" cy="5" r="1" />
      </g>
      <g className="la-grip-vertical__middle">
        <circle cx="9" cy="12" r="1" />
        <circle cx="15" cy="12" r="1" />
      </g>
      <g className="la-grip-vertical__bottom">
        <circle cx="9" cy="19" r="1" />
        <circle cx="15" cy="19" r="1" />
      </g>
    </svg>
  )
}

export default GripVerticalIcon
