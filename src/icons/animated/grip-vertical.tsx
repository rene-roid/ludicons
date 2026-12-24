import { type SVGProps } from 'react'

export interface GripVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Picked up by the handle: the six dots are drawn together as if gripped, dragged a little way up as one block, and
// let go: they glide home and spread out again.
const css = `
.la-grip-vertical:hover .la-grip-vertical__dot-middle-left, .la-grip-vertical.la-on .la-grip-vertical__dot-middle-left { animation: la-grip-vertical-dot-middle-left 0.98s both; }
.la-grip-vertical:hover .la-grip-vertical__dot-top-left, .la-grip-vertical.la-on .la-grip-vertical__dot-top-left { animation: la-grip-vertical-dot-top-left 0.98s both; }
.la-grip-vertical:hover .la-grip-vertical__dot-bottom-left, .la-grip-vertical.la-on .la-grip-vertical__dot-bottom-left { animation: la-grip-vertical-dot-bottom-left 0.98s both; }
.la-grip-vertical:hover .la-grip-vertical__dot-middle-right, .la-grip-vertical.la-on .la-grip-vertical__dot-middle-right { animation: la-grip-vertical-dot-middle-right 0.98s both; }
.la-grip-vertical:hover .la-grip-vertical__dot-top-right, .la-grip-vertical.la-on .la-grip-vertical__dot-top-right { animation: la-grip-vertical-dot-top-right 0.98s both; }
.la-grip-vertical:hover .la-grip-vertical__dot-bottom-right, .la-grip-vertical.la-on .la-grip-vertical__dot-bottom-right { animation: la-grip-vertical-dot-bottom-right 0.98s both; }
@keyframes la-grip-vertical-dot-middle-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 30.61% { transform: translate(1.08px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.06%, 59.18% { transform: translate(1.08px, -4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; }
}
@keyframes la-grip-vertical-dot-top-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 30.61% { transform: translate(1.08px, 2.52px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.06%, 59.18% { transform: translate(1.08px, -1.48px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; }
}
@keyframes la-grip-vertical-dot-bottom-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 30.61% { transform: translate(1.08px, -2.52px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.06%, 59.18% { transform: translate(1.08px, -6.52px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; }
}
@keyframes la-grip-vertical-dot-middle-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 30.61% { transform: translate(-1.08px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.06%, 59.18% { transform: translate(-1.08px, -4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; }
}
@keyframes la-grip-vertical-dot-top-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 30.61% { transform: translate(-1.08px, 2.52px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.06%, 59.18% { transform: translate(-1.08px, -1.48px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; }
}
@keyframes la-grip-vertical-dot-bottom-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 30.61% { transform: translate(-1.08px, -2.52px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.06%, 59.18% { transform: translate(-1.08px, -6.52px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-grip-vertical .la-grip-vertical__dot-middle-left, .la-grip-vertical .la-grip-vertical__dot-top-left, .la-grip-vertical .la-grip-vertical__dot-bottom-left, .la-grip-vertical .la-grip-vertical__dot-middle-right, .la-grip-vertical .la-grip-vertical__dot-top-right, .la-grip-vertical .la-grip-vertical__dot-bottom-right { animation: none !important; } }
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
      <circle className="la-grip-vertical__dot-middle-left" cx="9" cy="12" r="1" />
      <circle className="la-grip-vertical__dot-top-left" cx="9" cy="5" r="1" />
      <circle className="la-grip-vertical__dot-bottom-left" cx="9" cy="19" r="1" />
      <circle className="la-grip-vertical__dot-middle-right" cx="15" cy="12" r="1" />
      <circle className="la-grip-vertical__dot-top-right" cx="15" cy="5" r="1" />
      <circle className="la-grip-vertical__dot-bottom-right" cx="15" cy="19" r="1" />
    </svg>
  )
}

export default GripVerticalIcon
