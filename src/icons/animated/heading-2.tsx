import type { SVGProps } from 'react'

export interface Heading2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Plain text made a level 2 heading: the H sinks to body size with a line of text running on behind it, then
// the text is pulled in and the H stands up at its own size, bold, and the 2 is written in beside it.
const css = `
.la-heading-2 .la-heading-2__fx-text { opacity: 0; }
.la-heading-2 .la-heading-2__h { transform-box: view-box; transform-origin: 4px 18px; }
.la-heading-2:hover .la-heading-2__h, .la-heading-2.la-on .la-heading-2__h { animation: la-heading-2-h 1s both; }
.la-heading-2:hover .la-heading-2__fx-text, .la-heading-2.la-on .la-heading-2__fx-text { animation: la-heading-2-text 1s both; }
.la-heading-2:hover .la-heading-2__number, .la-heading-2.la-on .la-heading-2__number { animation: la-heading-2-number 1s both; }
@keyframes la-heading-2-h {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  18%, 30% { transform: scale(.5); stroke-width: 3.6; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 78% { transform: translateX(-1.12px) scale(1.14); stroke-width: 3.16; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  100% { transform: none; stroke-width: 2; }
}
@keyframes la-heading-2-text {
  0% { opacity: 0; stroke-dasharray: .001 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  12% { opacity: 1; stroke-dasharray: .1 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22%, 25% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31% { opacity: 1; stroke-dasharray: .1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  31.4%, 100% { opacity: 0; stroke-dasharray: .001 2; stroke-dashoffset: 0; }
}
@keyframes la-heading-2-number {
  0% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11% { opacity: 1; stroke-width: 2; stroke-dasharray: .001 2; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  11.4% { opacity: 0; stroke-width: 2.8; stroke-dasharray: .001 2; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  40% { opacity: 1; stroke-width: 2.6; stroke-dasharray: .2 2; stroke-dashoffset: -.85; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 78% { opacity: 1; stroke-width: 2.6; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  100% { opacity: 1; stroke-width: 2; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-heading-2 .la-heading-2__h, .la-heading-2 .la-heading-2__fx-text, .la-heading-2 .la-heading-2__number { animation: none !important; } }
`

export function Heading2Icon({ size = 24, animate, className, ...props }: Heading2IconProps) {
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
      className={`la-heading-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-heading-2__h">
        <path d="M4 12h8" />
        <path d="M4 18V6" />
        <path d="M12 18V6" />
      </g>
      <path className="la-heading-2__fx-text" pathLength={1} d="M12 15h9" />
      <path className="la-heading-2__number" pathLength={1} d="M21 18h-4c0-4 4-3 4-6 0-1.5-2-2.5-4-1" />
    </svg>
  )
}

export default Heading2Icon
