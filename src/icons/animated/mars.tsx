import { type SVGProps } from 'react'

export interface MarsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sign is drawn again in one bold stroke: the arrow is drawn in, ink runs once round the ring from where
// the arrow leaves it and out along the arrow, which it shoots into the corner.
const css = `
.la-mars .la-mars__fx-ink { opacity: 0; }
.la-mars:hover .la-mars__fx-ink, .la-mars.la-on .la-mars__fx-ink { animation: la-mars-ink 0.9s both; }
.la-mars:hover .la-mars__arm, .la-mars.la-on .la-mars__arm { animation: la-mars-arm 0.9s both; }
.la-mars:hover .la-mars__arm-head, .la-mars.la-on .la-mars__arm-head { animation: la-mars-arm-head 0.9s both; }
@keyframes la-mars-ink {
  0% { opacity: 0; stroke-width: 3.4px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  7.78% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  53.33% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  81.11% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  97.89%, 100% { opacity: 0; stroke-width: 2px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; }
}
@keyframes la-mars-arm {
  0% { stroke-dasharray: 1.1 3; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  18.89%, 50.56% { stroke-dasharray: 1.1 3; stroke-dashoffset: -0.341; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  65%, 81.11% { stroke-dasharray: 1.1 3; stroke-dashoffset: 0; stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-dasharray: 1.1 3; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-mars-arm-head {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  18.89%, 50.56% { transform: translate(-2.3px, 2.3px); stroke-width: 2px; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  65%, 81.11% { transform: none; stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-mars .la-mars__fx-ink, .la-mars .la-mars__arm, .la-mars .la-mars__arm-head { animation: none !important; } }
`

export function MarsIcon({ size = 24, animate, className, ...props }: MarsIconProps) {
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
      className={`la-mars${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-mars__arm-head" d="M16 3h5v5" />
      <path className="la-mars__arm" pathLength={1} d="m21 3-6.75 6.75" />
      <circle cx="10" cy="14" r="6" />
      <path className="la-mars__fx-ink" pathLength={1} d="M14.243 9.757a6 6 0 0 1-8.486 8.486 6 6 0 0 1 8.486-8.486" />
    </svg>
  )
}

export default MarsIcon
