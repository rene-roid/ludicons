import type { SVGProps } from 'react'

export interface SquareTextIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Someone edits the text: a caret backspaces all three lines, waits a moment in the empty box, then types them out again
// two letters at a time, jumping back to the margin for each new line, and blinks off.
// Everything runs in steps on one timeline, so the caret always sits one letter ahead of the ink.
const css = `
.la-square-text .la-square-text__fx-caret { opacity: 0; }
.la-square-text:hover .la-square-text__one, .la-square-text.la-on .la-square-text__one { animation: la-square-text-one 1.2s step-end both; }
.la-square-text:hover .la-square-text__two, .la-square-text.la-on .la-square-text__two { animation: la-square-text-two 1.2s step-end both; }
.la-square-text:hover .la-square-text__three, .la-square-text.la-on .la-square-text__three { animation: la-square-text-three 1.2s step-end both; }
.la-square-text:hover .la-square-text__fx-caret, .la-square-text.la-on .la-square-text__fx-caret { animation: la-square-text-caret 1.2s step-end both; }
@keyframes la-square-text-one {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
  26.5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.3; opacity: 1; }
  28.67% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.55; opacity: 1; }
  30.83% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; opacity: 1; }
  33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; opacity: 0; }
  43.08% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; opacity: 1; }
  46.58% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.55; opacity: 1; }
  50.08% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.3; opacity: 1; }
  53.58% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-square-text-two {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
  15.67% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.25; opacity: 1; }
  17.83% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.45; opacity: 1; }
  20% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.65; opacity: 1; }
  22.17% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.85; opacity: 1; }
  24.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; opacity: 0; }
  58.75% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.85; opacity: 1; }
  62.25% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.65; opacity: 1; }
  65.75% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.45; opacity: 1; }
  69.25% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.25; opacity: 1; }
  72.75% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-square-text-three {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
  9.17% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.383; opacity: 1; }
  11.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.717; opacity: 1; }
  13.5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; opacity: 0; }
  77.92% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.717; opacity: 1; }
  81.42% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.383; opacity: 1; }
  84.92% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-square-text-caret {
  0% { opacity: 0; }
  3.33% { transform: translate(9px, 8px); opacity: 1; }
  9.17% { transform: translate(7px, 8px); opacity: 1; }
  11.33% { transform: translate(5px, 8px); opacity: 1; }
  13.5% { transform: translate(11px, 4px); opacity: 1; }
  17.83% { transform: translate(9px, 4px); opacity: 1; }
  20% { transform: translate(7px, 4px); opacity: 1; }
  22.17% { transform: translate(5px, 4px); opacity: 1; }
  24.33% { transform: translate(11px, 0px); opacity: 1; }
  26.5% { transform: translate(9px, 0px); opacity: 1; }
  28.67% { transform: translate(7px, 0px); opacity: 1; }
  30.83% { transform: translate(5px, 0px); opacity: 1; }
  33% { transform: none; opacity: 1; }
  43.08% { transform: translate(5px, 0px); opacity: 1; }
  46.58% { transform: translate(7px, 0px); opacity: 1; }
  50.08% { transform: translate(9px, 0px); opacity: 1; }
  53.58% { transform: translate(0px, 4px); opacity: 1; }
  58.75% { transform: translate(5px, 4px); opacity: 1; }
  62.25% { transform: translate(7px, 4px); opacity: 1; }
  65.75% { transform: translate(9px, 4px); opacity: 1; }
  69.25% { transform: translate(11px, 4px); opacity: 1; }
  72.75% { transform: translate(0px, 8px); opacity: 1; }
  77.92% { transform: translate(5px, 8px); opacity: 1; }
  81.42% { transform: translate(7px, 8px); opacity: 1; }
  84.92% { transform: translate(9px, 8px); opacity: 1; }
  95.08% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-text .la-square-text__one, .la-square-text .la-square-text__two, .la-square-text .la-square-text__three, .la-square-text .la-square-text__fx-caret { animation: none !important; } }
`

export function SquareTextIcon({ size = 24, animate, className, ...props }: SquareTextIconProps) {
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
      className={`la-square-text${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-text__one" pathLength={1} d="M7 8h8" />
      <path className="la-square-text__two" pathLength={1} d="M7 12h10" />
      <path className="la-square-text__three" pathLength={1} d="M7 16h6" />
      <path className="la-square-text__fx-caret" d="M7 7v3" />
    </svg>
  )
}

export default SquareTextIcon
