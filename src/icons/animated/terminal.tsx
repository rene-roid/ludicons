import type { SVGProps } from 'react'

export interface TerminalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A command: the line pulls together into a cursor, types two words after the prompt, waits a moment, and as the
// words run off it stretches out into the line again.
const css = `
.la-terminal .la-terminal__fx-cursor { opacity: 0; }
.la-terminal .la-terminal__fx-word-1 { opacity: 0; }
.la-terminal .la-terminal__fx-word-2 { opacity: 0; }
.la-terminal:hover .la-terminal__line, .la-terminal.la-on .la-terminal__line { animation: la-terminal-line 0.95s both; }
.la-terminal:hover .la-terminal__fx-cursor, .la-terminal.la-on .la-terminal__fx-cursor { animation: la-terminal-fx-cursor 0.95s both; }
.la-terminal:hover .la-terminal__fx-word-1, .la-terminal.la-on .la-terminal__fx-word-1 { animation: la-terminal-fx-word-1 0.95s both; }
.la-terminal:hover .la-terminal__fx-word-2, .la-terminal.la-on .la-terminal__fx-word-2 { animation: la-terminal-fx-word-2 0.95s both; }
@keyframes la-terminal-line {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-terminal-fx-cursor {
  0% { opacity: 1; stroke-dasharray: 8.4 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  15.79%, 20% { opacity: 1; stroke-dasharray: 1.4 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.37%, 29.47% { opacity: 1; stroke-dasharray: 1.4 99; stroke-dashoffset: -2.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.79%, 38.95% { opacity: 1; stroke-dasharray: 1.4 99; stroke-dashoffset: -4.4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.32%, 65.26% { opacity: 1; stroke-dasharray: 1.4 99; stroke-dashoffset: -6.6; animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  96.84% { opacity: 1; stroke-dasharray: 8 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 8 99; stroke-dashoffset: 0; }
}
@keyframes la-terminal-fx-word-1 {
  0% { opacity: 0; stroke-dasharray: 0.01 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: 0.01 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  34.74% { opacity: 1; stroke-dasharray: 2.2 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  63.16% { opacity: 1; stroke-dasharray: 2.2 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.68% { opacity: 1; stroke-dasharray: 2.2 99; stroke-dashoffset: -2.19; animation-timing-function: steps(1, end); }
  73.79% { opacity: 0; stroke-dasharray: 2.2 99; stroke-dashoffset: -2.19; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 2.2 99; stroke-dashoffset: -2.19; }
}
@keyframes la-terminal-fx-word-2 {
  0% { opacity: 0; stroke-dasharray: 0.01 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  39.47% { opacity: 1; stroke-dasharray: 0.01 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  47.37% { opacity: 1; stroke-dasharray: 1.6 99; stroke-dashoffset: 0; animation-timing-function: linear; }
  69.47% { opacity: 1; stroke-dasharray: 1.6 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; stroke-dasharray: 1.6 99; stroke-dashoffset: -1.59; animation-timing-function: steps(1, end); }
  80.11% { opacity: 0; stroke-dasharray: 1.6 99; stroke-dashoffset: -1.59; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.6 99; stroke-dashoffset: -1.59; }
}
@media (prefers-reduced-motion: reduce) { .la-terminal .la-terminal__line, .la-terminal .la-terminal__fx-cursor, .la-terminal .la-terminal__fx-word-1, .la-terminal .la-terminal__fx-word-2 { animation: none !important; } }
`

export function TerminalIcon({ size = 24, animate, className, ...props }: TerminalIconProps) {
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
      className={`la-terminal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-terminal__line" d="M12 19h8" />
      <path d="m4 17 6-6-6-6" />
      <path className="la-terminal__fx-cursor" pathLength={8} d="M12 19h8" />
      <path className="la-terminal__fx-word-1" d="M14 11h2.2" />
      <path className="la-terminal__fx-word-2" d="M19.4 11H21" />
    </svg>
  )
}

export default TerminalIcon
