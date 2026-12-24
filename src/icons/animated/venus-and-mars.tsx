import { type SVGProps } from 'react'

export interface VenusAndMarsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sign is drawn again in one bold stroke: ink runs from the foot of its cross up the stem and once round
// the ring; the arrow, drawn in, shoots out as the ink goes by, and the bar of the cross strikes through.
const css = `
.la-venus-and-mars .la-venus-and-mars__fx-ink { opacity: 0; }
.la-venus-and-mars:hover .la-venus-and-mars__fx-ink, .la-venus-and-mars.la-on .la-venus-and-mars__fx-ink { animation: la-venus-and-mars-ink 0.9s both; }
.la-venus-and-mars:hover .la-venus-and-mars__arm, .la-venus-and-mars.la-on .la-venus-and-mars__arm { animation: la-venus-and-mars-arm 0.9s both; }
.la-venus-and-mars:hover .la-venus-and-mars__arm-head, .la-venus-and-mars.la-on .la-venus-and-mars__arm-head { animation: la-venus-and-mars-arm-head 0.9s both; }
.la-venus-and-mars:hover .la-venus-and-mars__bar, .la-venus-and-mars.la-on .la-venus-and-mars__bar { animation: la-venus-and-mars-bar 0.9s both, la-venus-and-mars-weight 0.9s both; }
@keyframes la-venus-and-mars-ink {
  0% { opacity: 0; stroke-width: 3.2px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  10% { opacity: 1; stroke-width: 3.2px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  58.89% { opacity: 1; stroke-width: 3.2px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  81.11% { opacity: 1; stroke-width: 3.2px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  97.89%, 100% { opacity: 0; stroke-width: 2px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; }
}
@keyframes la-venus-and-mars-arm {
  0% { stroke-dasharray: 1.1 3; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  18.89%, 41.11% { stroke-dasharray: 1.1 3; stroke-dashoffset: -0.33; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  55.56%, 81.11% { stroke-dasharray: 1.1 3; stroke-dashoffset: 0; stroke-width: 3.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-dasharray: 1.1 3; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-venus-and-mars-arm-head {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  18.89%, 41.11% { transform: translate(-1.8px, 1.8px); stroke-width: 2px; animation-timing-function: cubic-bezier(.3, .6, .2, 1); }
  55.56%, 81.11% { transform: none; stroke-width: 3.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-venus-and-mars-bar {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  10.11% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  60% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  72.22%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-venus-and-mars-weight {
  0%, 55.56% { stroke-width: 2px; animation-timing-function: steps(1, end); }
  55.67%, 81.11% { stroke-width: 3.2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-venus-and-mars .la-venus-and-mars__fx-ink, .la-venus-and-mars .la-venus-and-mars__arm, .la-venus-and-mars .la-venus-and-mars__arm-head, .la-venus-and-mars .la-venus-and-mars__bar { animation: none !important; } }
`

export function VenusAndMarsIcon({ size = 24, animate, className, ...props }: VenusAndMarsIconProps) {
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
      className={`la-venus-and-mars${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-venus-and-mars__bar" pathLength={1} d="M10 20h4" />
      <path d="M12 16v6" />
      <path className="la-venus-and-mars__arm-head" d="M17 2h4v4" />
      <path className="la-venus-and-mars__arm" pathLength={1} d="m21 2-5.46 5.46" />
      <circle cx="12" cy="11" r="5" />
      <path className="la-venus-and-mars__fx-ink" pathLength={1} d="M12 22v-6a5 5 0 0 1 0-10 5 5 0 0 1 0 10" />
    </svg>
  )
}

export default VenusAndMarsIcon
