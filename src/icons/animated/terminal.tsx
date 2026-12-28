import { type SVGProps } from 'react'

export interface TerminalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A command is typed: the line pulls together into a cursor, which blinks once and then types three words after
// the prompt, along the very line it stands on, until it is the full line again.
const css = `
.la-terminal:hover .la-terminal__line, .la-terminal.la-on .la-terminal__line { animation: la-terminal-line 0.95s both; }
@keyframes la-terminal-line {
  0% { opacity: 1; stroke-dasharray: 8.4 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18% { opacity: 1; stroke-dasharray: 1.2 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  28% { opacity: 0; stroke-dasharray: 1.2 99; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  38%, 46% { opacity: 1; stroke-dasharray: 1.2 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  54%, 58% { opacity: 1; stroke-dasharray: 3.4 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  66%, 71% { opacity: 1; stroke-dasharray: 5.8 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  84%, 100% { opacity: 1; stroke-dasharray: 8.4 99; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-terminal .la-terminal__line { animation: none !important; } }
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
    </svg>
  )
}

export default TerminalIcon
