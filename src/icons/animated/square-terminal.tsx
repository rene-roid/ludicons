import { useId, type SVGProps } from 'react'

export interface SquareTerminalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Command run: the cursor blinks, a line of output prints out under the prompt, and the screen scrolls: prompt and
// output run up under the top of the window while a fresh prompt comes up from below, ready for the next command.
// The screen is masked to the inside of the frame; the fresh prompt is an `__fx` copy one scroll (14 units) below.
const css = `
.la-square-terminal .la-square-terminal__fx-output { opacity: 0; }
.la-square-terminal .la-square-terminal__fx-next { opacity: 0; }
.la-square-terminal:hover .la-square-terminal__screen, .la-square-terminal.la-on .la-square-terminal__screen { animation: la-square-terminal-scroll 1.2s both; }
.la-square-terminal:hover .la-square-terminal__cursor, .la-square-terminal.la-on .la-square-terminal__cursor { animation: la-square-terminal-blink 1.2s both; }
.la-square-terminal:hover .la-square-terminal__fx-output, .la-square-terminal.la-on .la-square-terminal__fx-output { animation: la-square-terminal-print 1.2s both; }
.la-square-terminal:hover .la-square-terminal__fx-next, .la-square-terminal.la-on .la-square-terminal__fx-next { animation: la-square-terminal-next 1.2s both; }
@keyframes la-square-terminal-scroll {
  0%, 54% { transform: none; animation-timing-function: cubic-bezier(.55, 0, .25, 1); }
  84% { transform: translateY(-14px); animation-timing-function: steps(1, end); }
  90%, 100% { transform: none; }
}
@keyframes la-square-terminal-blink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  7% { opacity: 0; animation-timing-function: steps(1, end); }
  17%, 100% { opacity: 1; }
}
@keyframes la-square-terminal-print {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  24% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  44% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  84%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-square-terminal-next {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-terminal .la-square-terminal__screen, .la-square-terminal .la-square-terminal__cursor, .la-square-terminal .la-square-terminal__fx-output, .la-square-terminal .la-square-terminal__fx-next { animation: none !important; } }
`

export function SquareTerminalIcon({ size = 24, animate, className, ...props }: SquareTerminalIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const windowId = `la-square-terminal-window-${uid}`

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
      <defs>
        <mask id={windowId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="4" y="5" width="16" height="14" fill="white" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${windowId})`}>
        <g className="la-square-terminal__screen">
          <path d="m7 11 2-2-2-2" />
          <path className="la-square-terminal__cursor" d="M11 13h4" />
          <path className="la-square-terminal__fx-output" pathLength={1} d="M7 17h10" />
          <path className="la-square-terminal__fx-next" d="m7 25 2-2-2-2M11 27h4" />
        </g>
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
    </svg>
  )
}

export default SquareTerminalIcon
