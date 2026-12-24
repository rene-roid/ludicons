import { type SVGProps } from 'react'

export interface GripIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Picked up by the handle: the nine dots are drawn together as if gripped, dragged a little way up and across as one
// block, and let go: they glide home and spread out again.
const css = `
.la-grip:hover .la-grip__dot-top-middle, .la-grip.la-on .la-grip__dot-top-middle { animation: la-grip-dot-top-middle 0.98s both; }
.la-grip:hover .la-grip__dot-top-right, .la-grip.la-on .la-grip__dot-top-right { animation: la-grip-dot-top-right 0.98s both; }
.la-grip:hover .la-grip__dot-top-left, .la-grip.la-on .la-grip__dot-top-left { animation: la-grip-dot-top-left 0.98s both; }
.la-grip:hover .la-grip__dot-middle-middle, .la-grip.la-on .la-grip__dot-middle-middle { animation: la-grip-dot-middle-middle 0.98s both; }
.la-grip:hover .la-grip__dot-middle-right, .la-grip.la-on .la-grip__dot-middle-right { animation: la-grip-dot-middle-right 0.98s both; }
.la-grip:hover .la-grip__dot-middle-left, .la-grip.la-on .la-grip__dot-middle-left { animation: la-grip-dot-middle-left 0.98s both; }
.la-grip:hover .la-grip__dot-bottom-middle, .la-grip.la-on .la-grip__dot-bottom-middle { animation: la-grip-dot-bottom-middle 0.98s both; }
.la-grip:hover .la-grip__dot-bottom-right, .la-grip.la-on .la-grip__dot-bottom-right { animation: la-grip-dot-bottom-right 0.98s both; }
.la-grip:hover .la-grip__dot-bottom-left, .la-grip.la-on .la-grip__dot-bottom-left { animation: la-grip-dot-bottom-left 0.98s both; }
@keyframes la-grip-dot-top-middle {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 30.61% { transform: translate(0px, 2.52px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.06%, 59.18% { transform: translate(3.5px, -0.98px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; }
}
@keyframes la-grip-dot-top-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 30.61% { transform: translate(-2.52px, 2.52px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.06%, 59.18% { transform: translate(0.98px, -0.98px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; }
}
@keyframes la-grip-dot-top-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 30.61% { transform: translate(2.52px, 2.52px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.06%, 59.18% { transform: translate(6.02px, -0.98px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; }
}
@keyframes la-grip-dot-middle-middle {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 30.61% { transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.06%, 59.18% { transform: translate(3.5px, -3.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; }
}
@keyframes la-grip-dot-middle-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 30.61% { transform: translate(-2.52px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.06%, 59.18% { transform: translate(0.98px, -3.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; }
}
@keyframes la-grip-dot-middle-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 30.61% { transform: translate(2.52px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.06%, 59.18% { transform: translate(6.02px, -3.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; }
}
@keyframes la-grip-dot-bottom-middle {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 30.61% { transform: translate(0px, -2.52px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.06%, 59.18% { transform: translate(3.5px, -6.02px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; }
}
@keyframes la-grip-dot-bottom-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 30.61% { transform: translate(-2.52px, -2.52px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.06%, 59.18% { transform: translate(0.98px, -6.02px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; }
}
@keyframes la-grip-dot-bottom-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.49%, 30.61% { transform: translate(2.52px, -2.52px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.06%, 59.18% { transform: translate(6.02px, -6.02px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-grip .la-grip__dot-top-middle, .la-grip .la-grip__dot-top-right, .la-grip .la-grip__dot-top-left, .la-grip .la-grip__dot-middle-middle, .la-grip .la-grip__dot-middle-right, .la-grip .la-grip__dot-middle-left, .la-grip .la-grip__dot-bottom-middle, .la-grip .la-grip__dot-bottom-right, .la-grip .la-grip__dot-bottom-left { animation: none !important; } }
`

export function GripIcon({ size = 24, animate, className, ...props }: GripIconProps) {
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
      className={`la-grip${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-grip__dot-top-middle" cx="12" cy="5" r="1" />
      <circle className="la-grip__dot-top-right" cx="19" cy="5" r="1" />
      <circle className="la-grip__dot-top-left" cx="5" cy="5" r="1" />
      <circle className="la-grip__dot-middle-middle" cx="12" cy="12" r="1" />
      <circle className="la-grip__dot-middle-right" cx="19" cy="12" r="1" />
      <circle className="la-grip__dot-middle-left" cx="5" cy="12" r="1" />
      <circle className="la-grip__dot-bottom-middle" cx="12" cy="19" r="1" />
      <circle className="la-grip__dot-bottom-right" cx="19" cy="19" r="1" />
      <circle className="la-grip__dot-bottom-left" cx="5" cy="19" r="1" />
    </svg>
  )
}

export default GripIcon
