import { type SVGProps } from 'react'

export interface MarsStrokeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sign is drawn again in one bold stroke: the arrow is drawn in, ink runs once round the ring from where
// the arrow leaves it and out along the arrow, which it shoots into the corner, and the bar strikes across it.
const css = `
.la-mars-stroke .la-mars-stroke__fx-ink { opacity: 0; }
.la-mars-stroke:hover .la-mars-stroke__fx-ink, .la-mars-stroke.la-on .la-mars-stroke__fx-ink { animation: la-mars-stroke-ink 0.9s both; }
.la-mars-stroke:hover .la-mars-stroke__arm, .la-mars-stroke.la-on .la-mars-stroke__arm { animation: la-mars-stroke-arm 0.9s both; }
.la-mars-stroke:hover .la-mars-stroke__arm-head, .la-mars-stroke.la-on .la-mars-stroke__arm-head { animation: la-mars-stroke-arm-head 0.9s both; }
.la-mars-stroke:hover .la-mars-stroke__cut, .la-mars-stroke.la-on .la-mars-stroke__cut { animation: la-mars-stroke-bar 0.9s both, la-mars-stroke-weight 0.9s both; }
@keyframes la-mars-stroke-ink {
  0% { opacity: 0; stroke-width: 3.2px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  7.78% { opacity: 1; stroke-width: 3.2px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  53.33% { opacity: 1; stroke-width: 3.2px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  81.11% { opacity: 1; stroke-width: 3.2px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  97.89%, 100% { opacity: 0; stroke-width: 2px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; }
}
@keyframes la-mars-stroke-arm {
  0% { stroke-dasharray: 1.1 3; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  18.89%, 50.56% { stroke-dasharray: 1.1 3; stroke-dashoffset: -0.361; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  65%, 81.11% { stroke-dasharray: 1.1 3; stroke-dashoffset: 0; stroke-width: 3.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-dasharray: 1.1 3; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-mars-stroke-arm-head {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  18.89%, 50.56% { transform: translate(-2.8px, 2.8px); stroke-width: 2px; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  65%, 81.11% { transform: none; stroke-width: 3.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-mars-stroke-bar {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  10.11% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  62.22% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  73.33%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-mars-stroke-weight {
  0%, 55.56% { stroke-width: 2px; animation-timing-function: steps(1, end); }
  55.67%, 81.11% { stroke-width: 3.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-mars-stroke .la-mars-stroke__fx-ink, .la-mars-stroke .la-mars-stroke__arm, .la-mars-stroke .la-mars-stroke__arm-head, .la-mars-stroke .la-mars-stroke__cut { animation: none !important; } }
`

export function MarsStrokeIcon({ size = 24, animate, className, ...props }: MarsStrokeIconProps) {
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
      className={`la-mars-stroke${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-mars-stroke__cut" pathLength={1} d="m14 6 4 4" />
      <path className="la-mars-stroke__arm-head" d="M17 3h4v4" />
      <path className="la-mars-stroke__arm" pathLength={1} d="m21 3-7.75 7.75" />
      <circle cx="9" cy="15" r="6" />
      <path className="la-mars-stroke__fx-ink" pathLength={1} d="M13.243 10.757a6 6 0 0 1-8.486 8.486 6 6 0 0 1 8.486-8.486" />
    </svg>
  )
}

export default MarsStrokeIcon
