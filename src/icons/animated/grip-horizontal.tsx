import { type SVGProps } from 'react'

export interface GripHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Picked up by the handle: the six dots are drawn together as if gripped, dragged a little way up as one block, and
// let go: they glide home and spread out again.
const css = `
.la-grip-horizontal:hover .la-grip-horizontal__dot-top-middle, .la-grip-horizontal.la-on .la-grip-horizontal__dot-top-middle { animation: la-grip-horizontal-dot-top-middle 0.98s both; }
.la-grip-horizontal:hover .la-grip-horizontal__dot-top-right, .la-grip-horizontal.la-on .la-grip-horizontal__dot-top-right { animation: la-grip-horizontal-dot-top-right 0.98s both; }
.la-grip-horizontal:hover .la-grip-horizontal__dot-top-left, .la-grip-horizontal.la-on .la-grip-horizontal__dot-top-left { animation: la-grip-horizontal-dot-top-left 0.98s both; }
.la-grip-horizontal:hover .la-grip-horizontal__dot-bottom-middle, .la-grip-horizontal.la-on .la-grip-horizontal__dot-bottom-middle { animation: la-grip-horizontal-dot-bottom-middle 0.98s both; }
.la-grip-horizontal:hover .la-grip-horizontal__dot-bottom-right, .la-grip-horizontal.la-on .la-grip-horizontal__dot-bottom-right { animation: la-grip-horizontal-dot-bottom-right 0.98s both; }
.la-grip-horizontal:hover .la-grip-horizontal__dot-bottom-left, .la-grip-horizontal.la-on .la-grip-horizontal__dot-bottom-left { animation: la-grip-horizontal-dot-bottom-left 0.98s both; }
@keyframes la-grip-horizontal-dot-top-middle {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 30.61% { transform: translate(0px, 1.08px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.06%, 59.18% { transform: translate(0px, -2.92px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; }
}
@keyframes la-grip-horizontal-dot-top-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 30.61% { transform: translate(-2.52px, 1.08px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.06%, 59.18% { transform: translate(-2.52px, -2.92px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; }
}
@keyframes la-grip-horizontal-dot-top-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 30.61% { transform: translate(2.52px, 1.08px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.06%, 59.18% { transform: translate(2.52px, -2.92px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; }
}
@keyframes la-grip-horizontal-dot-bottom-middle {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 30.61% { transform: translate(0px, -1.08px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.06%, 59.18% { transform: translate(0px, -5.08px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; }
}
@keyframes la-grip-horizontal-dot-bottom-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 30.61% { transform: translate(-2.52px, -1.08px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.06%, 59.18% { transform: translate(-2.52px, -5.08px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; }
}
@keyframes la-grip-horizontal-dot-bottom-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 30.61% { transform: translate(2.52px, -1.08px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.06%, 59.18% { transform: translate(2.52px, -5.08px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-grip-horizontal .la-grip-horizontal__dot-top-middle, .la-grip-horizontal .la-grip-horizontal__dot-top-right, .la-grip-horizontal .la-grip-horizontal__dot-top-left, .la-grip-horizontal .la-grip-horizontal__dot-bottom-middle, .la-grip-horizontal .la-grip-horizontal__dot-bottom-right, .la-grip-horizontal .la-grip-horizontal__dot-bottom-left { animation: none !important; } }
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
      <circle className="la-grip-horizontal__dot-top-middle" cx="12" cy="9" r="1" />
      <circle className="la-grip-horizontal__dot-top-right" cx="19" cy="9" r="1" />
      <circle className="la-grip-horizontal__dot-top-left" cx="5" cy="9" r="1" />
      <circle className="la-grip-horizontal__dot-bottom-middle" cx="12" cy="15" r="1" />
      <circle className="la-grip-horizontal__dot-bottom-right" cx="19" cy="15" r="1" />
      <circle className="la-grip-horizontal__dot-bottom-left" cx="5" cy="15" r="1" />
    </svg>
  )
}

export default GripHorizontalIcon
