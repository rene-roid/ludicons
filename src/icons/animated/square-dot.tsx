import { type SVGProps } from 'react'

export interface SquareDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Selected: the dot is pressed in, swells into one big solid dot, holds for a beat, and draws back to its size.
const css = `
.la-square-dot .la-square-dot__dot, .la-square-dot .la-square-dot__fx-big { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-dot .la-square-dot__fx-big { opacity: 0; }
.la-square-dot:hover .la-square-dot__dot, .la-square-dot.la-on .la-square-dot__dot { animation: la-square-dot-dot 0.9s both; }
.la-square-dot:hover .la-square-dot__fx-big, .la-square-dot.la-on .la-square-dot__fx-big { animation: la-square-dot-big 0.9s both; }
@keyframes la-square-dot-dot {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.89% { transform: scale(0.5); animation-timing-function: steps(1, end); }
  33.33%, 100% { transform: none; }
}
@keyframes la-square-dot-big {
  0% { opacity: 0; transform: scale(0.18); animation-timing-function: steps(1, end); }
  18.89% { opacity: 1; transform: scale(0.18); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  46.67%, 64.44% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.67% { opacity: 1; transform: scale(0.34); animation-timing-function: steps(1, end); }
  96.89%, 100% { opacity: 0; transform: scale(0.34); }
}
@media (prefers-reduced-motion: reduce) { .la-square-dot .la-square-dot__dot, .la-square-dot .la-square-dot__fx-big { animation: none !important; } }
`

export function SquareDotIcon({ size = 24, animate, className, ...props }: SquareDotIconProps) {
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
      className={`la-square-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <circle className="la-square-dot__dot" cx="12" cy="12" r="1" />
      <circle className="la-square-dot__fx-big" cx="12" cy="12" r="5.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default SquareDotIcon
