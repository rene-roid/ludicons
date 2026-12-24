import type { SVGProps } from 'react'

export interface FileTerminalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A command and its answer: the cursor goes up to the prompt and three keys are struck, block, block, block; enter, the screen is
// cleared and the machine answers in big letters, O, K; then the prompt is back with its cursor blinking.
const css = `
.la-file-terminal__fx-key-1, .la-file-terminal__fx-key-2, .la-file-terminal__fx-key-3, .la-file-terminal__fx-o, .la-file-terminal__fx-k { opacity: 0; }
.la-file-terminal:hover .la-file-terminal__prompt, .la-file-terminal.la-on .la-file-terminal__prompt { animation: la-file-terminal-prompt 1.25s both; }
.la-file-terminal:hover .la-file-terminal__cursor, .la-file-terminal.la-on .la-file-terminal__cursor { animation: la-file-terminal-cursor 1.25s both; }
.la-file-terminal:hover .la-file-terminal__fx-key-1, .la-file-terminal.la-on .la-file-terminal__fx-key-1 { animation: la-file-terminal-key-1 1.25s both; }
.la-file-terminal:hover .la-file-terminal__fx-key-2, .la-file-terminal.la-on .la-file-terminal__fx-key-2 { animation: la-file-terminal-key-2 1.25s both; }
.la-file-terminal:hover .la-file-terminal__fx-key-3, .la-file-terminal.la-on .la-file-terminal__fx-key-3 { animation: la-file-terminal-key-3 1.25s both; }
.la-file-terminal:hover .la-file-terminal__fx-o, .la-file-terminal.la-on .la-file-terminal__fx-o { animation: la-file-terminal-o 1.25s both; }
.la-file-terminal:hover .la-file-terminal__fx-k, .la-file-terminal.la-on .la-file-terminal__fx-k { animation: la-file-terminal-k 1.25s both; }
@keyframes la-file-terminal-prompt {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  40% { opacity: 0; animation-timing-function: steps(1, end); }
  82% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-terminal-cursor {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6% { opacity: 0; animation-timing-function: steps(1, end); }
  87% { opacity: 1; animation-timing-function: steps(1, end); }
  92% { opacity: 0; animation-timing-function: steps(1, end); }
  96% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-terminal-key-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  40% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-file-terminal-key-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18% { opacity: 1; animation-timing-function: steps(1, end); }
  40% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-file-terminal-key-3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  26% { opacity: 1; animation-timing-function: steps(1, end); }
  40% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-file-terminal-o {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  46% { opacity: 1; animation-timing-function: steps(1, end); }
  82% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-file-terminal-k {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  53% { opacity: 1; animation-timing-function: steps(1, end); }
  82% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-file-terminal .la-file-terminal__prompt, .la-file-terminal .la-file-terminal__cursor, .la-file-terminal .la-file-terminal__fx-key-1, .la-file-terminal .la-file-terminal__fx-key-2, .la-file-terminal .la-file-terminal__fx-key-3, .la-file-terminal .la-file-terminal__fx-o, .la-file-terminal .la-file-terminal__fx-k { animation: none !important; } }
`

export function FileTerminalIcon({ size = 24, animate, className, ...props }: FileTerminalIconProps) {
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
      className={`la-file-terminal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path className="la-file-terminal__prompt" d="m8 16 2-2-2-2" />
      <path className="la-file-terminal__cursor" d="M12 18h4" />
      <g fill="currentColor" stroke="none">
        <rect className="la-file-terminal__fx-key-1" x="12.1" y="11.6" width="1.5" height="4.8" rx=".3" />
        <rect className="la-file-terminal__fx-key-2" x="14.5" y="11.6" width="1.5" height="4.8" rx=".3" />
        <rect className="la-file-terminal__fx-key-3" x="16.9" y="11.6" width="1.5" height="4.8" rx=".3" />
      </g>
      <rect className="la-file-terminal__fx-o" x="7" y="11.6" width="3.8" height="7" rx="1.9" strokeWidth={2.2} />
      <path className="la-file-terminal__fx-k" strokeWidth={2.2} d="M13.9 11.6v7M17.2 11.6 14 15.1l3.2 3.5" />
    </svg>
  )
}

export default FileTerminalIcon
