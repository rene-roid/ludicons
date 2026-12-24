import { type SVGProps } from 'react'

export interface TextAlignJustifyEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Justified: the lines draw in to ragged lengths, then are pulled out flush to both edges one after the other, the
// last one staying flush right. Stand-ins of the lines are cut to length by dash.
const css = `
.la-text-align-justify-end .la-text-align-justify-end__fx-line-1, .la-text-align-justify-end .la-text-align-justify-end__fx-line-2, .la-text-align-justify-end .la-text-align-justify-end__fx-line-3 { opacity: 0; }
.la-text-align-justify-end:hover .la-text-align-justify-end__lines, .la-text-align-justify-end.la-on .la-text-align-justify-end__lines { animation: la-text-align-justify-end-lines 1s both; }
.la-text-align-justify-end:hover .la-text-align-justify-end__fx-line-1, .la-text-align-justify-end.la-on .la-text-align-justify-end__fx-line-1 { animation: la-text-align-justify-end-line-1 1s both; }
.la-text-align-justify-end:hover .la-text-align-justify-end__fx-line-2, .la-text-align-justify-end.la-on .la-text-align-justify-end__fx-line-2 { animation: la-text-align-justify-end-line-2 1s both; }
.la-text-align-justify-end:hover .la-text-align-justify-end__fx-line-3, .la-text-align-justify-end.la-on .la-text-align-justify-end__fx-line-3 { animation: la-text-align-justify-end-line-3 1s both; }
@keyframes la-text-align-justify-end-lines {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 1; }
}
@keyframes la-text-align-justify-end-line-1 {
  0%, 1% { opacity: 1; stroke-dasharray: 18.1 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 40% { opacity: 1; stroke-dasharray: 9 99; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  79% { opacity: 1; stroke-dasharray: 18.1 99; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 0; stroke-dasharray: 18.1 99; }
}
@keyframes la-text-align-justify-end-line-2 {
  0%, 3.5% { opacity: 1; stroke-dasharray: 18.1 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.5%, 45.25% { opacity: 1; stroke-dasharray: 14 99; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  86% { opacity: 1; stroke-dasharray: 18.1 99; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 0; stroke-dasharray: 18.1 99; }
}
@keyframes la-text-align-justify-end-line-3 {
  0%, 7% { opacity: 1; stroke-dasharray: 10 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37%, 50.5% { opacity: 1; stroke-dasharray: 4 99; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  93% { opacity: 1; stroke-dasharray: 10 99; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 0; stroke-dasharray: 10 99; }
}
@media (prefers-reduced-motion: reduce) { .la-text-align-justify-end .la-text-align-justify-end__lines, .la-text-align-justify-end .la-text-align-justify-end__fx-line-1, .la-text-align-justify-end .la-text-align-justify-end__fx-line-2, .la-text-align-justify-end .la-text-align-justify-end__fx-line-3 { animation: none !important; } }
`

export function TextAlignJustifyEndIcon({ size = 24, animate, className, ...props }: TextAlignJustifyEndIconProps) {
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
      className={`la-text-align-justify-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-text-align-justify-end__lines">
        <path d="M3 5h18" />
        <path d="M3 12h18" />
        <path d="M11 19h10" />
      </g>
      <path className="la-text-align-justify-end__fx-line-1" d="M3 5h18" />
      <path className="la-text-align-justify-end__fx-line-2" d="M3 12h18" />
      <path className="la-text-align-justify-end__fx-line-3" d="M21 19H3" />
    </svg>
  )
}

export default TextAlignJustifyEndIcon
