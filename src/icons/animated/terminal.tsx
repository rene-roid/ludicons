import type { SVGProps } from 'react'

export interface TerminalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hello, world: the cursor blinks at the prompt, gets down to work and types a big friendly "hi" letter by letter, blinks
// while you read it, then backspaces over it and waits for you again.
const css = `
.la-terminal .la-terminal__fx-h, .la-terminal .la-terminal__fx-i { opacity: 0; }
.la-terminal:hover .la-terminal__cursor, .la-terminal.la-on .la-terminal__cursor { animation: la-terminal-cursor 1.2s both; }
.la-terminal:hover .la-terminal__fx-h, .la-terminal.la-on .la-terminal__fx-h { animation: la-terminal-fx-h 1.2s both; }
.la-terminal:hover .la-terminal__fx-i, .la-terminal.la-on .la-terminal__fx-i { animation: la-terminal-fx-i 1.2s both; }
@keyframes la-terminal-cursor {
  0% { opacity: 1; transform: none; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  5% { opacity: 0; transform: none; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  11.67% { opacity: 1; transform: translateX(1.5px); stroke-dasharray: .375 2; animation-timing-function: steps(1, end); }
  21.67% { opacity: 1; transform: translateX(7px); stroke-dasharray: .375 2; animation-timing-function: steps(1, end); }
  43.33% { opacity: 0; transform: translateX(7px); stroke-dasharray: .375 2; animation-timing-function: steps(1, end); }
  50.83% { opacity: 1; transform: translateX(7px); stroke-dasharray: .375 2; animation-timing-function: steps(1, end); }
  58.33% { opacity: 0; transform: translateX(7px); stroke-dasharray: .375 2; animation-timing-function: steps(1, end); }
  65% { opacity: 1; transform: translateX(7px); stroke-dasharray: .375 2; animation-timing-function: steps(1, end); }
  81.67% { opacity: 1; transform: translateX(1.5px); stroke-dasharray: .375 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.33% { opacity: 1; transform: none; stroke-dasharray: .375 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96.67%, 100% { opacity: 1; transform: none; stroke-dasharray: 1.05 2; }
}
@keyframes la-terminal-fx-h {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20.83% { opacity: 1; animation-timing-function: steps(1, end); }
  82.5%, 100% { opacity: 0; }
}
@keyframes la-terminal-fx-i {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  32.5% { opacity: 1; animation-timing-function: steps(1, end); }
  71.67%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-terminal .la-terminal__cursor, .la-terminal .la-terminal__fx-h, .la-terminal .la-terminal__fx-i { animation: none !important; } }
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
      <path d="m4 17 6-6-6-6" />
      <path className="la-terminal__cursor" pathLength={1} d="M12 19h8" />
      <path className="la-terminal__fx-h" d="M13.4 5v10M13.4 11.4a2.1 2.1 0 0 1 4.2 0V15" />
      <path className="la-terminal__fx-i" d="M21.2 9.6V15M21.2 5.8v.2" />
    </svg>
  )
}

export default TerminalIcon
