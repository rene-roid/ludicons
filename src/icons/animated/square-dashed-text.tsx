import type { SVGProps } from 'react'

export interface SquareDashedTextIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rewritten: a caret appears after the last word, deletes the text a line at a time, then types all three lines back
// in, a word per keystroke, dropping to the next line as each one is full. The dashed box is the text box and holds still.
// Every step is a jump, like real typing; the lines are cut by dashes that always end a gap short of the caret.
const css = `
.la-square-dashed-text .la-square-dashed-text__fx-caret { opacity: 0; }
.la-square-dashed-text:hover .la-square-dashed-text__line-1, .la-square-dashed-text.la-on .la-square-dashed-text__line-1 { animation: la-square-dashed-text-line-1 1.2s linear both; }
.la-square-dashed-text:hover .la-square-dashed-text__line-2, .la-square-dashed-text.la-on .la-square-dashed-text__line-2 { animation: la-square-dashed-text-line-2 1.2s linear both; }
.la-square-dashed-text:hover .la-square-dashed-text__line-3, .la-square-dashed-text.la-on .la-square-dashed-text__line-3 { animation: la-square-dashed-text-line-3 1.2s linear both; }
.la-square-dashed-text:hover .la-square-dashed-text__fx-caret, .la-square-dashed-text.la-on .la-square-dashed-text__fx-caret { animation: la-square-dashed-text-caret 1.2s linear both; }
@keyframes la-square-dashed-text-line-1 {
  0% { opacity: 1; stroke-dasharray: 8.5 30; animation-timing-function: steps(1, end); }
  19.2% { opacity: 1; stroke-dasharray: 5 30; animation-timing-function: steps(1, end); }
  25.8% { opacity: 0; stroke-dasharray: 3 30; animation-timing-function: steps(1, end); }
  32.5% { opacity: 1; stroke-dasharray: 3 30; animation-timing-function: steps(1, end); }
  38.2% { opacity: 1; stroke-dasharray: 5.5 30; animation-timing-function: steps(1, end); }
  43.8% { opacity: 1; stroke-dasharray: 8.5 30; animation-timing-function: steps(1, end); }
  100% { opacity: 1; stroke-dasharray: 8.5 30; }
}
@keyframes la-square-dashed-text-line-2 {
  0% { opacity: 1; stroke-dasharray: 10.5 30; animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; stroke-dasharray: 5 30; animation-timing-function: steps(1, end); }
  19.2% { opacity: 0; stroke-dasharray: 3 30; animation-timing-function: steps(1, end); }
  49.5% { opacity: 1; stroke-dasharray: 3 30; animation-timing-function: steps(1, end); }
  55.2% { opacity: 1; stroke-dasharray: 5 30; animation-timing-function: steps(1, end); }
  60.8% { opacity: 1; stroke-dasharray: 8 30; animation-timing-function: steps(1, end); }
  66.5% { opacity: 1; stroke-dasharray: 10.5 30; animation-timing-function: steps(1, end); }
  100% { opacity: 1; stroke-dasharray: 10.5 30; }
}
@keyframes la-square-dashed-text-line-3 {
  0% { opacity: 1; stroke-dasharray: 6.5 30; animation-timing-function: steps(1, end); }
  12.5% { opacity: 0; stroke-dasharray: 3 30; animation-timing-function: steps(1, end); }
  72.2% { opacity: 1; stroke-dasharray: 3 30; animation-timing-function: steps(1, end); }
  77.8% { opacity: 1; stroke-dasharray: 6.5 30; animation-timing-function: steps(1, end); }
  100% { opacity: 1; stroke-dasharray: 6.5 30; }
}
@keyframes la-square-dashed-text-caret {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: translate(7.4px, 8px); animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; transform: translate(6.4px, 4px); animation-timing-function: steps(1, end); }
  19.2% { opacity: 1; transform: translate(6.4px, 0px); animation-timing-function: steps(1, end); }
  25.8% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: steps(1, end); }
  32.5% { opacity: 1; transform: translate(4.4px, 0px); animation-timing-function: steps(1, end); }
  38.2% { opacity: 1; transform: translate(6.9px, 0px); animation-timing-function: steps(1, end); }
  43.8% { opacity: 1; transform: translate(0px, 4px); animation-timing-function: steps(1, end); }
  49.5% { opacity: 1; transform: translate(4.4px, 4px); animation-timing-function: steps(1, end); }
  55.2% { opacity: 1; transform: translate(6.4px, 4px); animation-timing-function: steps(1, end); }
  60.8% { opacity: 1; transform: translate(9.4px, 4px); animation-timing-function: steps(1, end); }
  66.5% { opacity: 1; transform: translate(0px, 8px); animation-timing-function: steps(1, end); }
  72.2% { opacity: 1; transform: translate(4.4px, 8px); animation-timing-function: steps(1, end); }
  77.8% { opacity: 1; transform: translate(7.4px, 8px); animation-timing-function: steps(1, end); }
  89.3% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dashed-text .la-square-dashed-text__line-1, .la-square-dashed-text .la-square-dashed-text__line-2, .la-square-dashed-text .la-square-dashed-text__line-3, .la-square-dashed-text .la-square-dashed-text__fx-caret { animation: none !important; } }
`

export function SquareDashedTextIcon({ size = 24, animate, className, ...props }: SquareDashedTextIconProps) {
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
      className={`la-square-dashed-text${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M5 3a2 2 0 0 0-2 2" />
      <path d="M19 3a2 2 0 0 1 2 2" />
      <path d="M21 19a2 2 0 0 1-2 2" />
      <path d="M5 21a2 2 0 0 1-2-2" />
      <path d="M9 3h1" />
      <path d="M14 3h1" />
      <path d="M9 21h1" />
      <path d="M14 21h1" />
      <path d="M3 9v1" />
      <path d="M3 14v1" />
      <path d="M21 9v1" />
      <path d="M21 14v1" />
      <path className="la-square-dashed-text__line-1" d="M7 8h8" />
      <path className="la-square-dashed-text__line-2" d="M7 12h10" />
      <path className="la-square-dashed-text__line-3" d="M7 16h6" />
      <path className="la-square-dashed-text__fx-caret" strokeWidth={1.75} d="M8 6.75v2.5" />
    </svg>
  )
}

export default SquareDashedTextIcon
