import { type SVGProps } from 'react'

export interface SquareTerminalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A command is typed, as in terminal: the line pulls together into a cursor, which blinks once and types itself
// out again after the prompt, and the answer prints in one long line below it, stays a moment and runs off.
const css = `
.la-square-terminal .la-square-terminal__fx-output { opacity: 0; }
.la-square-terminal:hover .la-square-terminal__line, .la-square-terminal.la-on .la-square-terminal__line { animation: la-square-terminal-line 1.1s both; }
.la-square-terminal:hover .la-square-terminal__fx-output, .la-square-terminal.la-on .la-square-terminal__fx-output { animation: la-square-terminal-fx-output 1.1s both; }
@keyframes la-square-terminal-line {
  0% { opacity: 1; stroke-dasharray: 4.2 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { opacity: 1; stroke-dasharray: 1.1 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  22% { opacity: 0; stroke-dasharray: 1.1 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  30%, 34% { opacity: 1; stroke-dasharray: 1.1 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  41%, 44% { opacity: 1; stroke-dasharray: 2.6 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  52%, 100% { opacity: 1; stroke-dasharray: 4.2 99; stroke-dashoffset: 0; }
}
@keyframes la-square-terminal-fx-output {
  0% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: steps(1, end); }
  52% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70%, 77% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  94% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.98; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, 1, 1); }
  98% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.98; stroke-width: 0px; animation-timing-function: steps(1, end); }
  98.1%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -.98; stroke-width: 0px; }
}
@media (prefers-reduced-motion: reduce) { .la-square-terminal .la-square-terminal__line, .la-square-terminal .la-square-terminal__fx-output { animation: none !important; } }
`

export function SquareTerminalIcon({ size = 24, animate, className, ...props }: SquareTerminalIconProps) {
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
      className={`la-square-terminal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="m7 11 2-2-2-2" />
      <path className="la-square-terminal__line" d="M11 13h4" />
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <path className="la-square-terminal__fx-output" pathLength={1} d="M7 17h10" />
    </svg>
  )
}

export default SquareTerminalIcon
