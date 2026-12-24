import { type SVGProps } from 'react'

export interface TextCursorIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Waiting for text: the curls of the I-beam draw in until only the bar is left, it blinks once like a caret, and the
// curls run out again.
const css = `
.la-text-cursor:hover .la-text-cursor__bar, .la-text-cursor.la-on .la-text-cursor__bar { animation: la-text-cursor-bar 0.9s both; }
.la-text-cursor:hover .la-text-cursor__foot, .la-text-cursor.la-on .la-text-cursor__foot, .la-text-cursor:hover .la-text-cursor__head, .la-text-cursor.la-on .la-text-cursor__head { animation: la-text-cursor-foot 0.9s both; }
.la-text-cursor:hover .la-text-cursor__caret, .la-text-cursor.la-on .la-text-cursor__caret { animation: la-text-cursor-caret 0.9s both; }
@keyframes la-text-cursor-bar {
  0% { stroke-dasharray: 26.67 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28.89%, 62.22% { stroke-dasharray: 12 99; stroke-dashoffset: -7.283; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96.67%, 100% { stroke-dasharray: 26.67 99; stroke-dashoffset: 0; }
}
@keyframes la-text-cursor-foot {
  0% { stroke-dasharray: 7.4 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28.89%, 62.22% { stroke-dasharray: 7.4 99; stroke-dashoffset: -7.25; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96.67%, 100% { stroke-dasharray: 7.4 99; stroke-dashoffset: 0; }
}
@keyframes la-text-cursor-caret {
  0%, 35.56% { opacity: 1; animation-timing-function: linear; }
  41.11%, 48.89% { opacity: .2; animation-timing-function: linear; }
  54.44%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-text-cursor .la-text-cursor__bar, .la-text-cursor .la-text-cursor__foot, .la-text-cursor .la-text-cursor__head, .la-text-cursor .la-text-cursor__caret { animation: none !important; } }
`

export function TextCursorIcon({ size = 24, animate, className, ...props }: TextCursorIconProps) {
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
      className={`la-text-cursor${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-text-cursor__caret">
        <path className="la-text-cursor__bar" d="M17 22h-1a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4h1" />
        <path className="la-text-cursor__foot" d="M7 22h1a4 4 0 0 0 4-4" />
        <path className="la-text-cursor__head" d="M7 2h1a4 4 0 0 1 4 4" />
      </g>
    </svg>
  )
}

export default TextCursorIcon
