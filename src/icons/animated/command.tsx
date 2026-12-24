import { type SVGProps, useId } from 'react'

export interface CommandIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The command runs: a gap races along the single line of the symbol, once round all its four loops, and each loop it
// has been through fills up solid; when all four are lit they hold for a beat, then open up again from their middles.
const css = `
.la-command .la-command__fx-one { opacity: 0; transform-box: view-box; transform-origin: 18px 18px; }
.la-command .la-command__open-one { transform-box: view-box; transform-origin: 18px 18px; }
.la-command .la-command__fx-two { opacity: 0; transform-box: view-box; transform-origin: 6px 18px; }
.la-command .la-command__open-two { transform-box: view-box; transform-origin: 6px 18px; }
.la-command .la-command__fx-three { opacity: 0; transform-box: view-box; transform-origin: 6px 6px; }
.la-command .la-command__open-three { transform-box: view-box; transform-origin: 6px 6px; }
.la-command .la-command__fx-four { opacity: 0; transform-box: view-box; transform-origin: 18px 6px; }
.la-command .la-command__open-four { transform-box: view-box; transform-origin: 18px 6px; }
.la-command:hover .la-command__line, .la-command.la-on .la-command__line { animation: la-command-line 1.05s both; }
.la-command:hover .la-command__fx-one, .la-command.la-on .la-command__fx-one { animation: la-command-one 1.05s both; }
.la-command:hover .la-command__open-one, .la-command.la-on .la-command__open-one { animation: la-command-open-one 1.05s both; }
.la-command:hover .la-command__fx-two, .la-command.la-on .la-command__fx-two { animation: la-command-two 1.05s both; }
.la-command:hover .la-command__open-two, .la-command.la-on .la-command__open-two { animation: la-command-open-two 1.05s both; }
.la-command:hover .la-command__fx-three, .la-command.la-on .la-command__fx-three { animation: la-command-three 1.05s both; }
.la-command:hover .la-command__open-three, .la-command.la-on .la-command__open-three { animation: la-command-open-three 1.05s both; }
.la-command:hover .la-command__fx-four, .la-command.la-on .la-command__fx-four { animation: la-command-four 1.05s both; }
.la-command:hover .la-command__open-four, .la-command.la-on .la-command__open-four { animation: la-command-open-four 1.05s both; }
@keyframes la-command-line {
  0% { stroke-dasharray: 1.05 0; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  7.62% { stroke-dasharray: .93 .07; stroke-dashoffset: -.07; animation-timing-function: linear; }
  51.43% { stroke-dasharray: .93 .07; stroke-dashoffset: -1.001; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  59.05% { stroke-dasharray: 1.05 0; stroke-dashoffset: -1.001; animation-timing-function: steps(1, end); }
  59.24%, 100% { stroke-dasharray: 1.05 0; stroke-dashoffset: 0; }
}
@keyframes la-command-one {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  16.19% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  26.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  96.38%, 100% { opacity: 0; transform: none; }
}
@keyframes la-command-open-one {
  0%, 71.43% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  96.19%, 100% { transform: none; }
}
@keyframes la-command-two {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  28.57% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  39.05% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  96.38%, 100% { opacity: 0; transform: none; }
}
@keyframes la-command-open-two {
  0%, 71.43% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  96.19%, 100% { transform: none; }
}
@keyframes la-command-three {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  40% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  50.48% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  96.38%, 100% { opacity: 0; transform: none; }
}
@keyframes la-command-open-three {
  0%, 71.43% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  96.19%, 100% { transform: none; }
}
@keyframes la-command-four {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  49.52% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  60% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  96.38%, 100% { opacity: 0; transform: none; }
}
@keyframes la-command-open-four {
  0%, 71.43% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  96.19%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-command .la-command__line, .la-command .la-command__fx-one, .la-command .la-command__open-one, .la-command .la-command__fx-two, .la-command .la-command__open-two, .la-command .la-command__fx-three, .la-command .la-command__open-three, .la-command .la-command__fx-four, .la-command .la-command__open-four { animation: none !important; } }
`

export function CommandIcon({ size = 24, animate, className, ...props }: CommandIconProps) {
  const id = `la-command-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <circle className="la-command__open-one" cx="18" cy="18" r="4.3" />
            <circle className="la-command__open-two" cx="6" cy="18" r="4.3" />
            <circle className="la-command__open-three" cx="6" cy="6" r="4.3" />
            <circle className="la-command__open-four" cx="18" cy="6" r="4.3" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-ink)`}>
        <g fill="currentColor" stroke="none">
          <path className="la-command__fx-one" d="M15 15h3a3 3 0 1 1-3 3z" />
          <path className="la-command__fx-two" d="M9 15v3a3 3 0 1 1-3-3z" />
          <path className="la-command__fx-three" d="M9 9H6a3 3 0 1 1 3-3z" />
          <path className="la-command__fx-four" d="M15 9V6a3 3 0 1 1 3 3z" />
        </g>
      </g>
      <path className="la-command__line" pathLength={1} d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
    </svg>
  )
}

export default CommandIcon
