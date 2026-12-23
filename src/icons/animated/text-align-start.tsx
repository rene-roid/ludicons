import type { SVGProps } from 'react'

export interface TextAlignStartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typing left-aligned text: the lines are cleared to the left edge, and a caret runs out from it and types them again,
// line after line.
const css = `
.la-text-align-start .la-text-align-start__fx-caret { opacity: 0; }
.la-text-align-start:hover .la-text-align-start__line-1, .la-text-align-start.la-on .la-text-align-start__line-1 { animation: la-text-align-start-line-1 1.15s both; }
.la-text-align-start:hover .la-text-align-start__line-2, .la-text-align-start.la-on .la-text-align-start__line-2 { animation: la-text-align-start-line-2 1.15s both; }
.la-text-align-start:hover .la-text-align-start__line-3, .la-text-align-start.la-on .la-text-align-start__line-3 { animation: la-text-align-start-line-3 1.15s both; }
.la-text-align-start:hover .la-text-align-start__fx-caret, .la-text-align-start.la-on .la-text-align-start__fx-caret { animation: la-text-align-start-caret 1.15s steps(1, end) both; }
@keyframes la-text-align-start-line-1 {
  0% { opacity: 1; stroke-dasharray: 19 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  14% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -17.99; animation-timing-function: steps(1, end); }
  14.1%, 19.9% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -17.99; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: 5.94 60; stroke-dashoffset: -12.06; animation-timing-function: steps(1, end); }
  26% { opacity: 1; stroke-dasharray: 12.06 60; stroke-dashoffset: -5.94; animation-timing-function: steps(1, end); }
  32%, 100% { opacity: 1; stroke-dasharray: 19 60; stroke-dashoffset: 0; }
}
@keyframes la-text-align-start-line-2 {
  0% { opacity: 1; stroke-dasharray: 13 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  14% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -11.99; animation-timing-function: steps(1, end); }
  14.1%, 39.9% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -11.99; animation-timing-function: steps(1, end); }
  40% { opacity: 1; stroke-dasharray: 3.96 60; stroke-dashoffset: -8.04; animation-timing-function: steps(1, end); }
  46% { opacity: 1; stroke-dasharray: 8.04 60; stroke-dashoffset: -3.96; animation-timing-function: steps(1, end); }
  52%, 100% { opacity: 1; stroke-dasharray: 13 60; stroke-dashoffset: 0; }
}
@keyframes la-text-align-start-line-3 {
  0% { opacity: 1; stroke-dasharray: 15 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  14% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -13.99; animation-timing-function: steps(1, end); }
  14.1%, 59.9% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -13.99; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: 4.62 60; stroke-dashoffset: -9.38; animation-timing-function: steps(1, end); }
  66% { opacity: 1; stroke-dasharray: 9.38 60; stroke-dashoffset: -4.62; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 1; stroke-dasharray: 15 60; stroke-dashoffset: 0; }
}
@keyframes la-text-align-start-caret {
  0%, 13.9% { opacity: 0; transform: translate(3px, 5px); }
  14% { opacity: 1; transform: translate(3px, 5px); }
  20% { opacity: 1; transform: translate(8.94px, 5px); }
  26% { opacity: 1; transform: translate(15.06px, 5px); }
  32% { opacity: 1; transform: translate(21px, 5px); }
  36% { opacity: 1; transform: translate(3px, 12px); }
  40% { opacity: 1; transform: translate(6.96px, 12px); }
  46% { opacity: 1; transform: translate(11.04px, 12px); }
  52% { opacity: 1; transform: translate(15px, 12px); }
  56% { opacity: 1; transform: translate(3px, 19px); }
  60% { opacity: 1; transform: translate(7.62px, 19px); }
  66% { opacity: 1; transform: translate(12.38px, 19px); }
  72% { opacity: 1; transform: translate(17px, 19px); }
  80%, 100% { opacity: 0; transform: translate(17px, 19px); }
}
@media (prefers-reduced-motion: reduce) { .la-text-align-start .la-text-align-start__line-1, .la-text-align-start .la-text-align-start__line-2, .la-text-align-start .la-text-align-start__line-3, .la-text-align-start .la-text-align-start__fx-caret { animation: none !important; } }
`

export function TextAlignStartIcon({ size = 24, animate, className, ...props }: TextAlignStartIconProps) {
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
      className={`la-text-align-start${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-text-align-start__line-1" d="M21 5H3" />
      <path className="la-text-align-start__line-2" d="M15 12H3" />
      <path className="la-text-align-start__line-3" d="M17 19H3" />
      <path className="la-text-align-start__fx-caret" d="M0-2.8v5.6" />
    </svg>
  )
}

export default TextAlignStartIcon
