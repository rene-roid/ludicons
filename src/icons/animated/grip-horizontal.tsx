import type { SVGProps } from 'react'

export interface GripHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dragging the handle: its dots are hauled left in a bunch, the left pair leading and the others catching up, then
// dragged to the right with the right pair leading, and let go to spread out again.
const css = `
.la-grip-horizontal:hover .la-grip-horizontal__left, .la-grip-horizontal.la-on .la-grip-horizontal__left { animation: la-grip-horizontal-left 1.2s both; }
.la-grip-horizontal:hover .la-grip-horizontal__middle, .la-grip-horizontal.la-on .la-grip-horizontal__middle { animation: la-grip-horizontal-middle 1.2s both; }
.la-grip-horizontal:hover .la-grip-horizontal__right, .la-grip-horizontal.la-on .la-grip-horizontal__right { animation: la-grip-horizontal-right 1.2s both; }
@keyframes la-grip-horizontal-left {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  26%, 52% { transform: translate(-2.5px, 0px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  74%, 80% { transform: translate(5.5px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-grip-horizontal-middle {
  0%, 11% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  31%, 47% { transform: translate(-4px, 0px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  69%, 77% { transform: translate(4px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-grip-horizontal-right {
  0%, 16% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  36%, 42% { transform: translate(-5.5px, 0px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  64%, 74% { transform: translate(2.5px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-grip-horizontal .la-grip-horizontal__left, .la-grip-horizontal .la-grip-horizontal__middle, .la-grip-horizontal .la-grip-horizontal__right { animation: none !important; } }
`

export function GripHorizontalIcon({ size = 24, animate, className, ...props }: GripHorizontalIconProps) {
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
      className={`la-grip-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-grip-horizontal__left">
        <circle cx="5" cy="9" r="1" />
        <circle cx="5" cy="15" r="1" />
      </g>
      <g className="la-grip-horizontal__middle">
        <circle cx="12" cy="9" r="1" />
        <circle cx="12" cy="15" r="1" />
      </g>
      <g className="la-grip-horizontal__right">
        <circle cx="19" cy="9" r="1" />
        <circle cx="19" cy="15" r="1" />
      </g>
    </svg>
  )
}

export default GripHorizontalIcon
