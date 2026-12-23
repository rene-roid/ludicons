import type { SVGProps } from 'react'

export interface TextAlignCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typing centred text: the lines are cleared to the middle, and a caret types them out again, each keystroke pushing the
// line outwards to both sides so that it stays centred.
const css = `
.la-text-align-center .la-text-align-center__fx-caret { opacity: 0; }
.la-text-align-center:hover .la-text-align-center__line-1, .la-text-align-center.la-on .la-text-align-center__line-1 { animation: la-text-align-center-line-1 1.15s both; }
.la-text-align-center:hover .la-text-align-center__line-2, .la-text-align-center.la-on .la-text-align-center__line-2 { animation: la-text-align-center-line-2 1.15s both; }
.la-text-align-center:hover .la-text-align-center__line-3, .la-text-align-center.la-on .la-text-align-center__line-3 { animation: la-text-align-center-line-3 1.15s both; }
.la-text-align-center:hover .la-text-align-center__fx-caret, .la-text-align-center.la-on .la-text-align-center__fx-caret { animation: la-text-align-center-caret 1.15s steps(1, end) both; }
@keyframes la-text-align-center-line-1 {
  0% { opacity: 1; stroke-dasharray: 19 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  14% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -8.995; animation-timing-function: steps(1, end); }
  14.1%, 19.9% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -8.995; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: 5.94 60; stroke-dashoffset: -6.03; animation-timing-function: steps(1, end); }
  26% { opacity: 1; stroke-dasharray: 12.06 60; stroke-dashoffset: -2.97; animation-timing-function: steps(1, end); }
  32%, 100% { opacity: 1; stroke-dasharray: 19 60; stroke-dashoffset: 0; }
}
@keyframes la-text-align-center-line-2 {
  0% { opacity: 1; stroke-dasharray: 11 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  14% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -4.995; animation-timing-function: steps(1, end); }
  14.1%, 39.9% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -4.995; animation-timing-function: steps(1, end); }
  40% { opacity: 1; stroke-dasharray: 3.3 60; stroke-dashoffset: -3.35; animation-timing-function: steps(1, end); }
  46% { opacity: 1; stroke-dasharray: 6.7 60; stroke-dashoffset: -1.65; animation-timing-function: steps(1, end); }
  52%, 100% { opacity: 1; stroke-dasharray: 11 60; stroke-dashoffset: 0; }
}
@keyframes la-text-align-center-line-3 {
  0% { opacity: 1; stroke-dasharray: 15 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  14% { opacity: 1; stroke-dasharray: 0.01 60; stroke-dashoffset: -6.995; animation-timing-function: steps(1, end); }
  14.1%, 59.9% { opacity: 0; stroke-dasharray: 0.01 60; stroke-dashoffset: -6.995; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: 4.62 60; stroke-dashoffset: -4.69; animation-timing-function: steps(1, end); }
  66% { opacity: 1; stroke-dasharray: 9.38 60; stroke-dashoffset: -2.31; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 1; stroke-dasharray: 15 60; stroke-dashoffset: 0; }
}
@keyframes la-text-align-center-caret {
  0%, 13.9% { opacity: 0; transform: translate(12px, 5px); }
  14% { opacity: 1; transform: translate(12px, 5px); }
  20% { opacity: 1; transform: translate(14.97px, 5px); }
  26% { opacity: 1; transform: translate(18.03px, 5px); }
  32% { opacity: 1; transform: translate(21px, 5px); }
  36% { opacity: 1; transform: translate(12px, 12px); }
  40% { opacity: 1; transform: translate(13.65px, 12px); }
  46% { opacity: 1; transform: translate(15.35px, 12px); }
  52% { opacity: 1; transform: translate(17px, 12px); }
  56% { opacity: 1; transform: translate(12px, 19px); }
  60% { opacity: 1; transform: translate(14.31px, 19px); }
  66% { opacity: 1; transform: translate(16.69px, 19px); }
  72% { opacity: 1; transform: translate(19px, 19px); }
  80%, 100% { opacity: 0; transform: translate(19px, 19px); }
}
@media (prefers-reduced-motion: reduce) { .la-text-align-center .la-text-align-center__line-1, .la-text-align-center .la-text-align-center__line-2, .la-text-align-center .la-text-align-center__line-3, .la-text-align-center .la-text-align-center__fx-caret { animation: none !important; } }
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
      <path className="la-text-align-center__line-1" d="M21 5H3" />
      <path className="la-text-align-center__line-2" d="M17 12H7" />
      <path className="la-text-align-center__line-3" d="M19 19H5" />
      <path className="la-text-align-center__fx-caret" d="M0-2.8v5.6" />
    </svg>
  )
}

export default TextAlignCenterIcon
