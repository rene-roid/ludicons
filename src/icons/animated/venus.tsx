import { type SVGProps } from 'react'

export interface VenusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sign is drawn again in one bold stroke: ink runs from the foot of its cross up the stem and once round
// the ring, and the bar of the cross, which was pulled out, strikes through.
const css = `
.la-venus .la-venus__fx-ink { opacity: 0; }
.la-venus:hover .la-venus__fx-ink, .la-venus.la-on .la-venus__fx-ink { animation: la-venus-ink 0.9s both; }
.la-venus:hover .la-venus__bar, .la-venus.la-on .la-venus__bar { animation: la-venus-bar 0.9s both, la-venus-weight 0.9s both; }
@keyframes la-venus-ink {
  0% { opacity: 0; stroke-width: 3.4px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  10% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  58.89% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  81.11% { opacity: 1; stroke-width: 3.4px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  97.89%, 100% { opacity: 0; stroke-width: 2px; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; }
}
@keyframes la-venus-bar {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  10.11% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  60% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  72.22%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-venus-weight {
  0%, 55.56% { stroke-width: 2px; animation-timing-function: steps(1, end); }
  55.67%, 81.11% { stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-venus .la-venus__fx-ink, .la-venus .la-venus__bar { animation: none !important; } }
`

export function VenusIcon({ size = 24, animate, className, ...props }: VenusIconProps) {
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
      className={`la-venus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 15v7" />
      <path className="la-venus__bar" pathLength={1} d="M9 19h6" />
      <circle cx="12" cy="9" r="6" />
      <path className="la-venus__fx-ink" pathLength={1} d="M12 22v-7a6 6 0 0 1 0-12 6 6 0 0 1 0 12" />
    </svg>
  )
}

export default VenusIcon
