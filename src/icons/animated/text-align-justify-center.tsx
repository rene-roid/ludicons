import type { SVGProps } from 'react'

export interface TextAlignJustifyCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typing justified text: the lines are cleared, a caret types the full ones to a ragged length and they snap out flush with
// both edges, and the short last one grows out of the middle.
const css = `
.la-text-align-justify-center .la-text-align-justify-center__fx-caret { opacity: 0; }
.la-text-align-justify-center:hover .la-text-align-justify-center__line-1, .la-text-align-justify-center.la-on .la-text-align-justify-center__line-1 { animation: la-text-align-justify-center-line-1 1.15s both; }
.la-text-align-justify-center:hover .la-text-align-justify-center__line-2, .la-text-align-justify-center.la-on .la-text-align-justify-center__line-2 { animation: la-text-align-justify-center-line-2 1.15s both; }
.la-text-align-justify-center:hover .la-text-align-justify-center__line-3, .la-text-align-justify-center.la-on .la-text-align-justify-center__line-3 { animation: la-text-align-justify-center-line-3 1.15s both; }
.la-text-align-justify-center:hover .la-text-align-justify-center__fx-caret, .la-text-align-justify-center.la-on .la-text-align-justify-center__fx-caret { animation: la-text-align-justify-center-caret 1.15s steps(1, end) both; }
@keyframes la-text-align-justify-center-line-1 {
  0% { opacity: 1; stroke-dasharray: 19 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  14% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  14.1%, 19.9% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: 5.4 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  26% { opacity: 1; stroke-dasharray: 12.24 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  32%, 100% { opacity: 1; stroke-dasharray: 19 60; stroke-dashoffset: 0; }
}
@keyframes la-text-align-justify-center-line-2 {
  0% { opacity: 1; stroke-dasharray: 19 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  14% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  14.1%, 39.9% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  40% { opacity: 1; stroke-dasharray: 5.4 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  46% { opacity: 1; stroke-dasharray: 9.9 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  52%, 100% { opacity: 1; stroke-dasharray: 19 60; stroke-dashoffset: 0; }
}
@keyframes la-text-align-justify-center-line-3 {
  0% { opacity: 1; stroke-dasharray: 11 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  14% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -4.995; animation-timing-function: steps(1, end); }
  14.1%, 59.9% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -4.995; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: 3.3 60; stroke-dashoffset: -3.35; animation-timing-function: steps(1, end); }
  66% { opacity: 1; stroke-dasharray: 6.7 60; stroke-dashoffset: -1.65; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 1; stroke-dasharray: 11 60; stroke-dashoffset: 0; }
}
@keyframes la-text-align-justify-center-caret {
  0%, 13.9% { opacity: 0; transform: translate(3px, 5px); }
  14% { opacity: 1; transform: translate(3px, 5px); }
  20% { opacity: 1; transform: translate(8.4px, 5px); }
  26% { opacity: 1; transform: translate(15.24px, 5px); }
  32% { opacity: 1; transform: translate(21px, 5px); }
  36% { opacity: 1; transform: translate(3px, 12px); }
  40% { opacity: 1; transform: translate(8.4px, 12px); }
  46% { opacity: 1; transform: translate(12.9px, 12px); }
  52% { opacity: 1; transform: translate(21px, 12px); }
  56% { opacity: 1; transform: translate(12px, 19px); }
  60% { opacity: 1; transform: translate(13.65px, 19px); }
  66% { opacity: 1; transform: translate(15.35px, 19px); }
  72% { opacity: 1; transform: translate(17px, 19px); }
  80%, 100% { opacity: 0; transform: translate(17px, 19px); }
}
@media (prefers-reduced-motion: reduce) { .la-text-align-justify-center .la-text-align-justify-center__line-1, .la-text-align-justify-center .la-text-align-justify-center__line-2, .la-text-align-justify-center .la-text-align-justify-center__line-3, .la-text-align-justify-center .la-text-align-justify-center__fx-caret { animation: none !important; } }
`

export function TextAlignJustifyCenterIcon({ size = 24, animate, className, ...props }: TextAlignJustifyCenterIconProps) {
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
      className={`la-text-align-justify-center${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-text-align-justify-center__line-1" d="M3 5h18" />
      <path className="la-text-align-justify-center__line-2" d="M3 12h18" />
      <path className="la-text-align-justify-center__line-3" d="M7 19h10" />
      <path className="la-text-align-justify-center__fx-caret" d="M0-2.8v5.6" />
    </svg>
  )
}

export default TextAlignJustifyCenterIcon
