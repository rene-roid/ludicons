import type { SVGProps } from 'react'

export interface GripIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dragging the handle: its dots are hauled in a bunch into the top right corner, the corner dot leading and the
// rest catching up, then dragged across to the bottom left and let go to spread out again.
const css = `
.la-grip:hover .la-grip__dot-top-middle, .la-grip.la-on .la-grip__dot-top-middle { animation: la-grip-dot-top-middle 1.2s both; }
.la-grip:hover .la-grip__dot-top-right, .la-grip.la-on .la-grip__dot-top-right { animation: la-grip-dot-top-right 1.2s both; }
.la-grip:hover .la-grip__dot-top-left, .la-grip.la-on .la-grip__dot-top-left { animation: la-grip-dot-top-left 1.2s both; }
.la-grip:hover .la-grip__dot-middle-middle, .la-grip.la-on .la-grip__dot-middle-middle { animation: la-grip-dot-middle-middle 1.2s both; }
.la-grip:hover .la-grip__dot-middle-right, .la-grip.la-on .la-grip__dot-middle-right { animation: la-grip-dot-middle-right 1.2s both; }
.la-grip:hover .la-grip__dot-middle-left, .la-grip.la-on .la-grip__dot-middle-left { animation: la-grip-dot-middle-left 1.2s both; }
.la-grip:hover .la-grip__dot-bottom-middle, .la-grip.la-on .la-grip__dot-bottom-middle { animation: la-grip-dot-bottom-middle 1.2s both; }
.la-grip:hover .la-grip__dot-bottom-right, .la-grip.la-on .la-grip__dot-bottom-right { animation: la-grip-dot-bottom-right 1.2s both; }
.la-grip:hover .la-grip__dot-bottom-left, .la-grip.la-on .la-grip__dot-bottom-left { animation: la-grip-dot-bottom-left 1.2s both; }
@keyframes la-grip-dot-top-middle {
  0%, 9% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  29%, 51% { transform: translate(4px, -2.5px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  73%, 79.4% { transform: translate(-4px, 5.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-grip-dot-top-right {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  26%, 54% { transform: translate(2.5px, -2.5px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  76%, 81.2% { transform: translate(-5.5px, 5.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-grip-dot-top-left {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  32%, 48% { transform: translate(5.5px, -2.5px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  70%, 77.6% { transform: translate(-2.5px, 5.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-grip-dot-middle-middle {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  32%, 48% { transform: translate(4px, -4px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  70%, 77.6% { transform: translate(-4px, 4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-grip-dot-middle-right {
  0%, 9% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  29%, 51% { transform: translate(2.5px, -4px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  73%, 79.4% { transform: translate(-5.5px, 4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-grip-dot-middle-left {
  0%, 15% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  35%, 45% { transform: translate(5.5px, -4px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  67%, 75.8% { transform: translate(-2.5px, 4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-grip-dot-bottom-middle {
  0%, 15% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  35%, 45% { transform: translate(4px, -5.5px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  67%, 75.8% { transform: translate(-4px, 2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-grip-dot-bottom-right {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  32%, 48% { transform: translate(2.5px, -5.5px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  70%, 77.6% { transform: translate(-5.5px, 2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-grip-dot-bottom-left {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38%, 42% { transform: translate(5.5px, -5.5px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  64%, 74% { transform: translate(-2.5px, 2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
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
