import { type SVGProps } from 'react'

export interface TextCursorInputIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typing: the cursor moves along the field in three short steps, leaving a line of text behind it, waits a moment,
// and runs back over the text to where it was. The field stays open around it.
const css = `
.la-text-cursor-input .la-text-cursor-input__fx-edge-a, .la-text-cursor-input .la-text-cursor-input__fx-edge-b, .la-text-cursor-input .la-text-cursor-input__fx-text { opacity: 0; }
.la-text-cursor-input:hover .la-text-cursor-input__cursor, .la-text-cursor-input.la-on .la-text-cursor-input__cursor { animation: la-text-cursor-input-cursor 1s both; }
.la-text-cursor-input:hover .la-text-cursor-input__right, .la-text-cursor-input.la-on .la-text-cursor-input__right { animation: la-text-cursor-input-right 1s both; }
.la-text-cursor-input:hover .la-text-cursor-input__fx-edge-a, .la-text-cursor-input.la-on .la-text-cursor-input__fx-edge-a, .la-text-cursor-input:hover .la-text-cursor-input__fx-edge-b, .la-text-cursor-input.la-on .la-text-cursor-input__fx-edge-b { animation: la-text-cursor-input-edge-a 1s both; }
.la-text-cursor-input:hover .la-text-cursor-input__type, .la-text-cursor-input.la-on .la-text-cursor-input__type { animation: la-text-cursor-input-type 1s both; }
.la-text-cursor-input:hover .la-text-cursor-input__fx-text, .la-text-cursor-input.la-on .la-text-cursor-input__fx-text { animation: la-text-cursor-input-text 1s both; }
@keyframes la-text-cursor-input-cursor {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  15%, 21% { transform: translate(2px, 0px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30%, 36% { transform: translate(4px, 0px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  45%, 62% { transform: translate(6px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-text-cursor-input-right {
  0%, 6% { stroke-dasharray: 24.38 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  15%, 21% { stroke-dasharray: 20.38 99; stroke-dashoffset: -2; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30%, 36% { stroke-dasharray: 16.38 99; stroke-dashoffset: -4; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  45%, 62% { stroke-dasharray: 12.38 99; stroke-dashoffset: -6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { stroke-dasharray: 24.38 99; stroke-dashoffset: 0; }
}
@keyframes la-text-cursor-input-edge-a {
  0%, 6% { opacity: 1; stroke-dasharray: 0.01 99; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  15%, 21% { opacity: 1; stroke-dasharray: 2 99; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30%, 36% { opacity: 1; stroke-dasharray: 4 99; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  45%, 62% { opacity: 1; stroke-dasharray: 6 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { opacity: 1; stroke-dasharray: 0.01 99; }
}
@keyframes la-text-cursor-input-type {
  0%, 6% { stroke-width: 0px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15%, 79% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93% { stroke-width: 0px; animation-timing-function: steps(1, end); }
  96.2%, 100% { stroke-width: 2px; }
}
@keyframes la-text-cursor-input-text {
  0%, 6% { opacity: 1; stroke-dasharray: 0.01 99; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  15%, 21% { opacity: 1; stroke-dasharray: 1.6 99; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30%, 36% { opacity: 1; stroke-dasharray: 3.6 99; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  45%, 62% { opacity: 1; stroke-dasharray: 5.6 99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; stroke-dasharray: 0.01 99; animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; stroke-dasharray: .01 99; }
}
@media (prefers-reduced-motion: reduce) { .la-text-cursor-input .la-text-cursor-input__cursor, .la-text-cursor-input .la-text-cursor-input__right, .la-text-cursor-input .la-text-cursor-input__fx-edge-a, .la-text-cursor-input .la-text-cursor-input__fx-edge-b, .la-text-cursor-input .la-text-cursor-input__type, .la-text-cursor-input .la-text-cursor-input__fx-text { animation: none !important; } }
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
      <path d="M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1" />
      <path className="la-text-cursor-input__right" d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7" />
      <path className="la-text-cursor-input__fx-edge-a" d="M5 8h7" />
      <path className="la-text-cursor-input__fx-edge-b" d="M5 16h7" />
      <g className="la-text-cursor-input__type">
        <path className="la-text-cursor-input__fx-text" d="M6.2 12h6" />
      </g>
      <g className="la-text-cursor-input__cursor">
        <path d="M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6" />
        <path d="M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1" />
        <path d="M9 6v12" />
      </g>
    </svg>
  )
}

export default TextCursorInputIcon
