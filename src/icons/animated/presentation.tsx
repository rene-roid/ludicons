import type { SVGProps } from 'react'

export interface PresentationIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On screen: the columns of a chart grow on the slide one after another, each taller than the last, hold for a beat and go down again
// in the same order.
const css = `
.la-presentation .la-presentation__fx-a, .la-presentation .la-presentation__fx-b, .la-presentation .la-presentation__fx-c { opacity: 0; }
.la-presentation:hover .la-presentation__fx-a, .la-presentation.la-on .la-presentation__fx-a { animation: la-presentation-fx-a 1s both; }
.la-presentation:hover .la-presentation__fx-b, .la-presentation.la-on .la-presentation__fx-b { animation: la-presentation-fx-b 1s both; }
.la-presentation:hover .la-presentation__fx-c, .la-presentation.la-on .la-presentation__fx-c { animation: la-presentation-fx-c 1s both; }
@keyframes la-presentation-fx-a {
  0% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  2% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  25%, 59% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  76% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; }
}
@keyframes la-presentation-fx-b {
  0% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  13% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  36%, 67% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  84% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; }
}
@keyframes la-presentation-fx-c {
  0% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  24% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  47%, 75% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  92% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-presentation .la-presentation__fx-a, .la-presentation .la-presentation__fx-b, .la-presentation .la-presentation__fx-c { animation: none !important; } }
`

export function PresentationIcon({ size = 24, animate, className, ...props }: PresentationIconProps) {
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
      className={`la-presentation${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2 3h20" />
      <path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
      <path d="m7 21 5-5 5 5" />
      <path className="la-presentation__fx-a" pathLength={1} strokeWidth={2.6} d="M8 12.4v-2.2" />
      <path className="la-presentation__fx-b" pathLength={1} strokeWidth={2.6} d="M12 12.4v-4" />
      <path className="la-presentation__fx-c" pathLength={1} strokeWidth={2.6} d="M16 12.4V6.6" />
    </svg>
  )
}

export default PresentationIcon
