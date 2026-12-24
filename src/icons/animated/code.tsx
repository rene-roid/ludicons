import { type SVGProps } from 'react'

export interface CodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Code is written: the brackets close in and open up again, and three short lines are typed between them, one under
// another; they stay for a beat and run off the way they were typed.
const css = `
.la-code .la-code__fx-line-1, .la-code .la-code__fx-line-2, .la-code .la-code__fx-line-3 { opacity: 0; }
.la-code:hover .la-code__right, .la-code.la-on .la-code__right { animation: la-code-right 1.08s both; }
.la-code:hover .la-code__left, .la-code.la-on .la-code__left { animation: la-code-left 1.08s both; }
.la-code:hover .la-code__fx-line-1, .la-code.la-on .la-code__fx-line-1 { animation: la-code-line-1 1.08s both; }
.la-code:hover .la-code__fx-line-2, .la-code.la-on .la-code__fx-line-2 { animation: la-code-line-2 1.08s both; }
.la-code:hover .la-code__fx-line-3, .la-code.la-on .la-code__fx-line-3 { animation: la-code-line-3 1.08s both; }
@keyframes la-code-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67%, 18.52% { transform: translateX(-2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.74%, 100% { transform: none; }
}
@keyframes la-code-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67%, 18.52% { transform: translateX(2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.74%, 100% { transform: none; }
}
@keyframes la-code-line-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: steps(1, end); }
  24.07% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  36.11%, 66.67% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  81.48% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; animation-timing-function: steps(1, end); }
  81.67%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; }
}
@keyframes la-code-line-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  48.15%, 72.22% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  88.89% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; animation-timing-function: steps(1, end); }
  89.07%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; }
}
@keyframes la-code-line-3 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: steps(1, end); }
  45.37% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.93; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  55.56%, 79.63% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  92.59% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; animation-timing-function: steps(1, end); }
  92.78%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.95; }
}
@media (prefers-reduced-motion: reduce) { .la-code .la-code__right, .la-code .la-code__left, .la-code .la-code__fx-line-1, .la-code .la-code__fx-line-2, .la-code .la-code__fx-line-3 { animation: none !important; } }
`

export function CodeIcon({ size = 24, animate, className, ...props }: CodeIconProps) {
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
      className={`la-code${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-code__right" d="m16 18 6-6-6-6" />
      <path className="la-code__left" d="m8 6-6 6 6 6" />
      <path className="la-code__fx-line-1" pathLength={1} d="M10.5 8H14" />
      <path className="la-code__fx-line-2" pathLength={1} d="M9 12h6" />
      <path className="la-code__fx-line-3" pathLength={1} d="M10.5 16H13" />
    </svg>
  )
}

export default CodeIcon
