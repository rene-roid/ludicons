import { type SVGProps } from 'react'

export interface PhilippinePesoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sign is written: its two bars are pulled out and the P runs off, and right behind itself is written again
// in one bold sweep, up the stem and round the bowl, and the bars strike across it one after the other.
const css = `
.la-philippine-peso:hover .la-philippine-peso__sign, .la-philippine-peso.la-on .la-philippine-peso__sign { animation: la-philippine-peso-weight 0.9s both; }
.la-philippine-peso:hover .la-philippine-peso__p, .la-philippine-peso.la-on .la-philippine-peso__p { animation: la-philippine-peso-p 0.9s both; }
.la-philippine-peso:hover .la-philippine-peso__high, .la-philippine-peso.la-on .la-philippine-peso__high { animation: la-philippine-peso-high 0.9s both; }
.la-philippine-peso:hover .la-philippine-peso__low, .la-philippine-peso.la-on .la-philippine-peso__low { animation: la-philippine-peso-low 0.9s both; }
@keyframes la-philippine-peso-weight {
  0%, 24.44% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 81.11% { stroke-width: 2.9px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-width: 2px; }
}
@keyframes la-philippine-peso-p {
  0%, 5.56% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  55.56% { stroke-dasharray: 1.05 .5; stroke-dashoffset: -1.55; animation-timing-function: steps(1, end); }
  56.11%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@keyframes la-philippine-peso-high {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.22% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  12.33% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  51.11% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  63.33%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-philippine-peso-low {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.56% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  15.67% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  62.22% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  74.44%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-philippine-peso .la-philippine-peso__sign, .la-philippine-peso .la-philippine-peso__p, .la-philippine-peso .la-philippine-peso__high, .la-philippine-peso .la-philippine-peso__low { animation: none !important; } }
`

export function PhilippinePesoIcon({ size = 24, animate, className, ...props }: PhilippinePesoIconProps) {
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
      className={`la-philippine-peso${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-philippine-peso__sign">
        <path className="la-philippine-peso__low" pathLength={1} d="M4 12h16" />
        <path className="la-philippine-peso__high" pathLength={1} d="M4 8h16" />
        <path className="la-philippine-peso__p" pathLength={1} d="M6 20V5a1 1 0 0 1 1-1h5a6 6 0 0 1 0 12H6" />
      </g>
    </svg>
  )
}

export default PhilippinePesoIcon
