import type { SVGProps } from 'react'

export interface TextCursorInputIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typing into the field: the cursor blinks, then jumps along the field a letter at a time with the text appearing
// behind it, blinks at the end of the word, and the word is sent: it vanishes and the cursor is home. While it types,
// a whole field stands in for the two halves, so the word sits in a closed box and the outline does not read as an E
// with the text.
const css = `
.la-text-cursor-input .la-text-cursor-input__fx-field, .la-text-cursor-input .la-text-cursor-input__fx-text { opacity: 0; }
.la-text-cursor-input:hover .la-text-cursor-input__halves, .la-text-cursor-input.la-on .la-text-cursor-input__halves { animation: la-text-cursor-input-halves 1.3s steps(1, end) both; }
.la-text-cursor-input:hover .la-text-cursor-input__fx-field, .la-text-cursor-input.la-on .la-text-cursor-input__fx-field { animation: la-text-cursor-input-field 1.3s steps(1, end) both; }
.la-text-cursor-input:hover .la-text-cursor-input__cursor, .la-text-cursor-input.la-on .la-text-cursor-input__cursor { animation: la-text-cursor-input-move 1.3s both, la-text-cursor-input-blink 1.3s steps(1, end) both; }
.la-text-cursor-input:hover .la-text-cursor-input__fx-text, .la-text-cursor-input.la-on .la-text-cursor-input__fx-text { animation: la-text-cursor-input-text 1.3s steps(1, end) both, la-text-cursor-input-type 1.3s both; }
@keyframes la-text-cursor-input-halves {
  0% { opacity: 1; }
  16% { opacity: 0; }
  78%, 100% { opacity: 1; }
}
@keyframes la-text-cursor-input-field {
  0% { opacity: 0; }
  16% { opacity: 1; }
  78%, 100% { opacity: 0; }
}
@keyframes la-text-cursor-input-move {
  0%, 16% { transform: none; animation-timing-function: steps(4, start); }
  52%, 78% { transform: translateX(8px); animation-timing-function: steps(1, start); }
  78.1%, 100% { transform: none; }
}
@keyframes la-text-cursor-input-blink {
  0% { opacity: 1; }
  5% { opacity: 0; }
  12% { opacity: 1; }
  61% { opacity: 0; }
  68% { opacity: 1; }
  86% { opacity: 0; }
  93%, 100% { opacity: 1; }
}
@keyframes la-text-cursor-input-text {
  0% { opacity: 0; }
  16% { opacity: 1; }
  78%, 100% { opacity: 0; }
}
@keyframes la-text-cursor-input-type {
  0%, 16% { stroke-dasharray: 9 20; stroke-dashoffset: 8; animation-timing-function: steps(4, start); }
  52%, 100% { stroke-dasharray: 9 20; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-text-cursor-input .la-text-cursor-input__halves, .la-text-cursor-input .la-text-cursor-input__fx-field, .la-text-cursor-input .la-text-cursor-input__cursor, .la-text-cursor-input .la-text-cursor-input__fx-text { animation: none !important; } }
`

export function TextCursorInputIcon({ size = 24, animate, className, ...props }: TextCursorInputIconProps) {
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
      className={`la-text-cursor-input${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-text-cursor-input__halves">
        <path d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7" />
        <path d="M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1" />
      </g>
      <rect className="la-text-cursor-input__fx-field" x="2" y="8" width="20" height="8" rx="2" />
      <path className="la-text-cursor-input__fx-text" strokeWidth={2.5} strokeLinecap="butt" d="M5 12h9" />
      <g className="la-text-cursor-input__cursor">
        <path d="M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6" />
        <path d="M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1" />
        <path d="M9 6v12" />
      </g>
    </svg>
  )
}

export default TextCursorInputIcon
