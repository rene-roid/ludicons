import type { SVGProps } from 'react'

export interface ComputerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typing a command: the cursor at the top of the screen blinks, then types a line, jumping along a character at a
// time as the text appears a character behind it, drops to the next line and types a shorter one, waits blinking, and on Enter
// the screen clears and the cursor is back home, blinking. The text lines are thinner __fx strokes (1.5) a unit
// apart from each other and inside the screen; each blink is held at least 70ms.
const css = `
.la-computer__fx-line-1, .la-computer__fx-line-2 { opacity: 0; }
.la-computer:hover .la-computer__cursor, .la-computer.la-on .la-computer__cursor { animation: la-computer-move 1.3s both, la-computer-blink 1.3s steps(1, end) both; }
.la-computer:hover .la-computer__fx-line-1, .la-computer.la-on .la-computer__fx-line-1 { animation: la-computer-type-1 1.3s both, la-computer-text 1.3s steps(1, end) both; }
.la-computer:hover .la-computer__fx-line-2, .la-computer.la-on .la-computer__fx-line-2 { animation: la-computer-type-2 1.3s both, la-computer-text 1.3s steps(1, end) both; }
@keyframes la-computer-move {
  0%, 10% { transform: none; animation-timing-function: steps(5, end); }
  32% { transform: translateX(7.5px); animation-timing-function: steps(1, end); }
  36% { transform: translate(0, 3.5px); animation-timing-function: steps(4, end); }
  52%, 70% { transform: translate(6px, 3.5px); animation-timing-function: steps(1, end); }
  70.1%, 100% { transform: none; }
}
@keyframes la-computer-blink {
  0% { opacity: 1; }
  4% { opacity: 0; }
  10% { opacity: 1; }
  57% { opacity: 0; }
  63% { opacity: 1; }
  80% { opacity: 0; }
  87%, 100% { opacity: 1; }
}
@keyframes la-computer-type-1 {
  0%, 10% { stroke-dasharray: 1.05 2; stroke-dashoffset: 1.6125; animation-timing-function: steps(5, end); }
  32%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-computer-type-2 {
  0%, 36% { stroke-dasharray: 1.05 2; stroke-dashoffset: 1.65; animation-timing-function: steps(4, end); }
  52%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-computer-text {
  0%, 10% { opacity: 0; }
  10.1%, 70% { opacity: 1; }
  70.1%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-computer .la-computer__cursor, .la-computer .la-computer__fx-line-1, .la-computer .la-computer__fx-line-2 { animation: none !important; } }
`

export function ComputerIcon({ size = 24, animate, className, ...props }: ComputerIconProps) {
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
      className={`la-computer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 18h6" />
      <path d="M6 18h.01" />
      <path className="la-computer__cursor" d="M8 6h1" />
      <rect x="2" y="14" width="20" height="8" rx="2" />
      <rect x="4" y="2" width="16" height="12" rx="2" />
      <path className="la-computer__fx-line-1" pathLength={1} strokeWidth={1.5} d="M8 6h5.25" />
      <path className="la-computer__fx-line-2" pathLength={1} strokeWidth={1.5} d="M8 9.5h3.75" />
    </svg>
  )
}

export default ComputerIcon
