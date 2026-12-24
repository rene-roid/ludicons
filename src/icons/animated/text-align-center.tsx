import { type SVGProps } from 'react'

export interface TextAlignCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// New words, same setting: the three lines change length twice as the text flows, always centred, and end at their
// own lengths. Stand-ins of the lines are cut to length by dash.
const css = `
.la-text-align-center .la-text-align-center__fx-line-1, .la-text-align-center .la-text-align-center__fx-line-2, .la-text-align-center .la-text-align-center__fx-line-3 { opacity: 0; }
.la-text-align-center:hover .la-text-align-center__lines, .la-text-align-center.la-on .la-text-align-center__lines { animation: la-text-align-center-lines 1s both; }
.la-text-align-center:hover .la-text-align-center__fx-line-1, .la-text-align-center.la-on .la-text-align-center__fx-line-1 { animation: la-text-align-center-line-1 1s both; }
.la-text-align-center:hover .la-text-align-center__fx-line-2, .la-text-align-center.la-on .la-text-align-center__fx-line-2 { animation: la-text-align-center-line-2 1s both; }
.la-text-align-center:hover .la-text-align-center__fx-line-3, .la-text-align-center.la-on .la-text-align-center__fx-line-3 { animation: la-text-align-center-line-3 1s both; }
@keyframes la-text-align-center-lines {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 1; }
}
@keyframes la-text-align-center-line-1 {
  0%, 1% { opacity: 1; stroke-dasharray: 18.1 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27%, 33% { opacity: 1; stroke-dasharray: 10 99; stroke-dashoffset: -4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57%, 64% { opacity: 1; stroke-dasharray: 14 99; stroke-dashoffset: -2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; stroke-dasharray: 18.1 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 0; stroke-dasharray: 18.1 99; stroke-dashoffset: 0; }
}
@keyframes la-text-align-center-line-2 {
  0%, 3.5% { opacity: 1; stroke-dasharray: 10 99; stroke-dashoffset: -4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.5%, 36.5% { opacity: 1; stroke-dasharray: 18.1 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.5%, 67.5% { opacity: 1; stroke-dasharray: 8 99; stroke-dashoffset: -5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.5% { opacity: 1; stroke-dasharray: 10 99; stroke-dashoffset: -4; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 0; stroke-dasharray: 10 99; stroke-dashoffset: -4; }
}
@keyframes la-text-align-center-line-3 {
  0%, 7% { opacity: 1; stroke-dasharray: 14 99; stroke-dashoffset: -2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 40% { opacity: 1; stroke-dasharray: 8 99; stroke-dashoffset: -5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 71% { opacity: 1; stroke-dasharray: 18.1 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97% { opacity: 1; stroke-dasharray: 14 99; stroke-dashoffset: -2; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 0; stroke-dasharray: 14 99; stroke-dashoffset: -2; }
}
@media (prefers-reduced-motion: reduce) { .la-text-align-center .la-text-align-center__lines, .la-text-align-center .la-text-align-center__fx-line-1, .la-text-align-center .la-text-align-center__fx-line-2, .la-text-align-center .la-text-align-center__fx-line-3 { animation: none !important; } }
`

export function TextAlignCenterIcon({ size = 24, animate, className, ...props }: TextAlignCenterIconProps) {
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
      className={`la-text-align-center${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-text-align-center__lines">
        <path d="M21 5H3" />
        <path d="M17 12H7" />
        <path d="M19 19H5" />
      </g>
      <path className="la-text-align-center__fx-line-1" d="M3 5h18" />
      <path className="la-text-align-center__fx-line-2" d="M3 12h18" />
      <path className="la-text-align-center__fx-line-3" d="M3 19h18" />
    </svg>
  )
}

export default TextAlignCenterIcon
