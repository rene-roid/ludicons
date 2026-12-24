import type { SVGProps } from 'react'

export interface Heading4IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Plain text made a level 4 heading: the H sinks to body size with a line of text running on behind it, then
// the text is pulled in and the H stands up at its own size, bold, and the 4 is written in beside it.
const css = `
.la-heading-4 .la-heading-4__fx-text { opacity: 0; }
.la-heading-4 .la-heading-4__h { transform-box: view-box; transform-origin: 4px 18px; }
.la-heading-4:hover .la-heading-4__h, .la-heading-4.la-on .la-heading-4__h { animation: la-heading-4-h 1s both; }
.la-heading-4:hover .la-heading-4__fx-text, .la-heading-4.la-on .la-heading-4__fx-text { animation: la-heading-4-text 1s both; }
.la-heading-4:hover .la-heading-4__number1, .la-heading-4.la-on .la-heading-4__number1 { animation: la-heading-4-number1 1s both; }
.la-heading-4:hover .la-heading-4__number2, .la-heading-4.la-on .la-heading-4__number2 { animation: la-heading-4-number2 1s both; }
@keyframes la-heading-4-h {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  18%, 30% { transform: scale(.5); stroke-width: 3.6; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 78% { transform: translateX(-.56px) scale(1.07); stroke-width: 2.99; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  100% { transform: none; stroke-width: 2; }
}
@keyframes la-heading-4-text {
  0% { opacity: 0; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  12% { opacity: 1; stroke-dasharray: .1 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22%, 25% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31% { opacity: 1; stroke-dasharray: .1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  31.4%, 100% { opacity: 0; stroke-dasharray: .001 2; stroke-dashoffset: 0; }
}
@keyframes la-heading-4-number1 {
  0% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11% { opacity: 1; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  11.4% { opacity: 0; stroke-width: 2.8; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  40% { opacity: 1; stroke-width: 2.6; stroke-dasharray: .15 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 78% { opacity: 1; stroke-width: 2.6; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  100% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-heading-4-number2 {
  0% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11% { opacity: 1; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  11.4% { opacity: 0; stroke-width: 2.8; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; stroke-width: 2.6; stroke-dasharray: .15 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 78% { opacity: 1; stroke-width: 2.6; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  100% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-heading-4 .la-heading-4__h, .la-heading-4 .la-heading-4__fx-text, .la-heading-4 .la-heading-4__number1, .la-heading-4 .la-heading-4__number2 { animation: none !important; } }
`

export function Heading4Icon({ size = 24, animate, className, ...props }: Heading4IconProps) {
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
      className={`la-heading-4${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-heading-4__h">
        <path d="M4 12h8" />
        <path d="M4 18V6" />
        <path d="M12 18V6" />
      </g>
      <path className="la-heading-4__fx-text" pathLength={1} d="M12 15h9" />
      <path className="la-heading-4__number1" pathLength={1} d="M17 10v3a1 1 0 0 0 1 1h3" />
      <path className="la-heading-4__number2" pathLength={1} d="M21 10v8" />
    </svg>
  )
}

export default Heading4Icon
