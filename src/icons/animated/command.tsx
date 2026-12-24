import { type SVGProps } from 'react'

export interface CommandIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The command runs: a gap races along the single line of the symbol, once round all its four loops, and each
// loop it has been through lights up solid; when all four are lit they hold for a beat, then go out together.
const css = `
.la-command .la-command__fx-one, .la-command .la-command__fx-two, .la-command .la-command__fx-three { opacity: 0; }
.la-command .la-command__fx-one { transform-origin: 18px 18px; }
.la-command .la-command__fx-two { transform-origin: 6px 18px; }
.la-command .la-command__fx-three { transform-origin: 6px 6px; }
.la-command .la-command__fx-four { transform-origin: 18px 6px; }
.la-command .la-command__fx-one, .la-command .la-command__fx-two, .la-command .la-command__fx-three, .la-command .la-command__fx-four { opacity: 0; transform-box: view-box; }
.la-command:hover .la-command__line, .la-command.la-on .la-command__line { animation: la-command-line 0.96s both; }
.la-command:hover .la-command__fx-one, .la-command.la-on .la-command__fx-one { animation: la-command-one 0.96s both; }
.la-command:hover .la-command__fx-two, .la-command.la-on .la-command__fx-two { animation: la-command-two 0.96s both; }
.la-command:hover .la-command__fx-three, .la-command.la-on .la-command__fx-three { animation: la-command-three 0.96s both; }
.la-command:hover .la-command__fx-four, .la-command.la-on .la-command__fx-four { animation: la-command-four 0.96s both; }
@keyframes la-command-line {
  0% { stroke-dasharray: 1.05 0; stroke-dashoffset: 0; animation-timing-function: linear; }
  8.33% { stroke-dasharray: 0.93 0.07; stroke-dashoffset: -0.07; animation-timing-function: linear; }
  58.33% { stroke-dasharray: 0.93 0.07; stroke-dashoffset: -1.001; animation-timing-function: linear; }
  66.67% { stroke-dasharray: 1.05 0; stroke-dashoffset: -1.001; animation-timing-function: steps(1, end); }
  67.19%, 100% { stroke-dasharray: 1.05 0; stroke-dashoffset: 0; }
}
@keyframes la-command-one {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  20.83% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  79.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91.67% { opacity: 1; transform: scale(0.3); animation-timing-function: steps(1, end); }
  92.19%, 100% { opacity: 0; transform: none; }
}
@keyframes la-command-two {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  79.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91.67% { opacity: 1; transform: scale(0.3); animation-timing-function: steps(1, end); }
  92.19%, 100% { opacity: 0; transform: none; }
}
@keyframes la-command-three {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  45.83% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  79.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91.67% { opacity: 1; transform: scale(0.3); animation-timing-function: steps(1, end); }
  92.19%, 100% { opacity: 0; transform: none; }
}
@keyframes la-command-four {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  66.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  79.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91.67% { opacity: 1; transform: scale(0.3); animation-timing-function: steps(1, end); }
  92.19%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-command .la-command__line, .la-command .la-command__fx-one, .la-command .la-command__fx-two, .la-command .la-command__fx-three, .la-command .la-command__fx-four { animation: none !important; } }
`

export function CommandIcon({ size = 24, animate, className, ...props }: CommandIconProps) {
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
      className={`la-command${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g fill="currentColor" stroke="none">
        <path className="la-command__fx-one" d="M15 15h3a3 3 0 1 1-3 3z" />
        <path className="la-command__fx-two" d="M9 15v3a3 3 0 1 1-3-3z" />
        <path className="la-command__fx-three" d="M9 9H6a3 3 0 1 1 3-3z" />
        <path className="la-command__fx-four" d="M15 9V6a3 3 0 1 1 3 3z" />
      </g>
      <path className="la-command__line" pathLength={1} d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
    </svg>
  )
}

export default CommandIcon
