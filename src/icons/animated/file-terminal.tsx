import { type SVGProps, useId } from 'react'

export interface FileTerminalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A command: three keys are typed after the prompt, and on enter the line scrolls up the page and a fresh prompt with
// its cursor comes up from below.
const css = `
.la-file-terminal .la-file-terminal__fx-key-1, .la-file-terminal .la-file-terminal__fx-key-2, .la-file-terminal .la-file-terminal__fx-key-3, .la-file-terminal .la-file-terminal__fx-next { opacity: 0; }
.la-file-terminal:hover .la-file-terminal__line, .la-file-terminal.la-on .la-file-terminal__line { animation: la-file-terminal-line 1s both; }
.la-file-terminal:hover .la-file-terminal__cursor, .la-file-terminal.la-on .la-file-terminal__cursor { animation: la-file-terminal-cursor 1s both; }
.la-file-terminal:hover .la-file-terminal__fx-key-1, .la-file-terminal.la-on .la-file-terminal__fx-key-1 { animation: la-file-terminal-fx-key-1 1s both; }
.la-file-terminal:hover .la-file-terminal__fx-key-2, .la-file-terminal.la-on .la-file-terminal__fx-key-2 { animation: la-file-terminal-fx-key-2 1s both; }
.la-file-terminal:hover .la-file-terminal__fx-key-3, .la-file-terminal.la-on .la-file-terminal__fx-key-3 { animation: la-file-terminal-fx-key-3 1s both; }
.la-file-terminal:hover .la-file-terminal__fx-next, .la-file-terminal.la-on .la-file-terminal__fx-next { animation: la-file-terminal-fx-next 1s both; }
@keyframes la-file-terminal-line {
  0%, 48% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95%, 99.9% { transform: translateY(-12px); animation-timing-function: steps(1, start); }
  100% { transform: none; }
}
@keyframes la-file-terminal-cursor {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  9% { stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; opacity: 1; animation-timing-function: steps(1, end); }
  9.1%, 99.9% { stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; opacity: 0; animation-timing-function: steps(1, start); }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-file-terminal-fx-key-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  99.9%, 100% { opacity: 0; }
}
@keyframes la-file-terminal-fx-key-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; animation-timing-function: steps(1, end); }
  99.9%, 100% { opacity: 0; }
}
@keyframes la-file-terminal-fx-key-3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30% { opacity: 1; animation-timing-function: steps(1, end); }
  99.9%, 100% { opacity: 0; }
}
@keyframes la-file-terminal-fx-next {
  0% { opacity: 0; transform: translateY(12px); animation-timing-function: steps(1, end); }
  48% { opacity: 1; transform: translateY(12px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-file-terminal .la-file-terminal__line, .la-file-terminal .la-file-terminal__cursor, .la-file-terminal .la-file-terminal__fx-key-1, .la-file-terminal .la-file-terminal__fx-key-2, .la-file-terminal .la-file-terminal__fx-key-3, .la-file-terminal .la-file-terminal__fx-next { animation: none !important; } }
`

export function FileTerminalIcon({ size = 24, animate, className, ...props }: FileTerminalIconProps) {
  const id = `la-file-terminal-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      <defs>
        <clipPath id={`${id}-screen`}>
          <path d="M5 9.9h14V21H5z" />
        </clipPath>
      </defs>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g clipPath={`url(#${id}-screen)`}>
        <g className="la-file-terminal__line">
          <path d="m8 16 2-2-2-2" />
          <path className="la-file-terminal__cursor" pathLength={1} d="M12 18h4" />
          <g fill="currentColor" stroke="none">
            <rect className="la-file-terminal__fx-key-1" x="12.1" y="11.8" width="1.5" height="4.4" rx=".3" />
            <rect className="la-file-terminal__fx-key-2" x="14.4" y="11.8" width="1.5" height="4.4" rx=".3" />
            <rect className="la-file-terminal__fx-key-3" x="16.7" y="11.8" width="1.5" height="4.4" rx=".3" />
          </g>
        </g>
        <path className="la-file-terminal__fx-next" d="m8 16 2-2-2-2M12 18h4" />
      </g>
    </svg>
  )
}

export default FileTerminalIcon
