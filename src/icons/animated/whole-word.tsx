import { type SVGProps } from 'react'

export interface WholeWordIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Match whole word: the bracket closes up under the first letter, tries the second one, and then opens out under the whole word. Its two ends
// are stand-ins, and the line between them is a dash that follows them.
const css = `
.la-whole-word .la-whole-word__fx-end-l, .la-whole-word .la-whole-word__fx-end-r, .la-whole-word .la-whole-word__fx-line { opacity: 0; }
.la-whole-word:hover .la-whole-word__bracket, .la-whole-word.la-on .la-whole-word__bracket { animation: la-whole-word-bracket 0.9s both; }
.la-whole-word:hover .la-whole-word__fx-end-l, .la-whole-word.la-on .la-whole-word__fx-end-l { animation: la-whole-word-end-l 0.9s both; }
.la-whole-word:hover .la-whole-word__fx-end-r, .la-whole-word.la-on .la-whole-word__fx-end-r { animation: la-whole-word-end-r 0.9s both; }
.la-whole-word:hover .la-whole-word__fx-line, .la-whole-word.la-on .la-whole-word__fx-line { animation: la-whole-word-line 0.9s both; }
@keyframes la-whole-word-bracket {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.11% { opacity: 0; animation-timing-function: steps(1, end); }
  94.44%, 100% { opacity: 1; }
}
@keyframes la-whole-word-end-l {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1.11% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 30% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.89%, 58.89% { opacity: 1; transform: translateX(10px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  84.44% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  94.44%, 100% { opacity: 0; transform: none; }
}
@keyframes la-whole-word-end-r {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1.11% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 30% { opacity: 1; transform: translateX(-10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.89%, 58.89% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  84.44% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  94.44%, 100% { opacity: 0; transform: none; }
}
@keyframes la-whole-word-line {
  0% { opacity: 0; stroke-dasharray: 18 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  1.11% { opacity: 1; stroke-dasharray: 18 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 30% { opacity: 1; stroke-dasharray: 8 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.89%, 58.89% { opacity: 1; stroke-dasharray: 8 60; stroke-dashoffset: -10; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  84.44% { opacity: 1; stroke-dasharray: 18 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.44%, 100% { opacity: 0; stroke-dasharray: 18 60; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-whole-word .la-whole-word__bracket, .la-whole-word .la-whole-word__fx-end-l, .la-whole-word .la-whole-word__fx-end-r, .la-whole-word .la-whole-word__fx-line { animation: none !important; } }
`

export function WholeWordIcon({ size = 24, animate, className, ...props }: WholeWordIconProps) {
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
      className={`la-whole-word${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="7" cy="12" r="3" />
      <path d="M10 9v6" />
      <circle cx="17" cy="12" r="3" />
      <path d="M14 7v8" />
      <path className="la-whole-word__bracket" d="M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1" />
      <path className="la-whole-word__fx-end-l" d="M2 17v1c0 .5.5 1 1 1" />
      <path className="la-whole-word__fx-end-r" d="M22 17v1c0 .5-.5 1-1 1" />
      <path className="la-whole-word__fx-line" d="M3 19h18" />
    </svg>
  )
}

export default WholeWordIcon
