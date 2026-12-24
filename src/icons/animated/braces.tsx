import type { SVGProps } from 'react'

export interface BracesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Code goes in: the braces make room and three lines are typed between them, indented and all, then they snap shut
// on it: folded. They open again on an empty block.
const css = `
.la-braces .la-braces__fx-line-a, .la-braces .la-braces__fx-line-b, .la-braces .la-braces__fx-line-c { opacity: 0; }
.la-braces:hover .la-braces__left, .la-braces.la-on .la-braces__left { animation: la-braces-left 1.15s both; }
.la-braces:hover .la-braces__right, .la-braces.la-on .la-braces__right { animation: la-braces-right 1.15s both; }
.la-braces:hover .la-braces__fx-line-a, .la-braces.la-on .la-braces__fx-line-a { animation: la-braces-line-a 1.15s both; }
.la-braces:hover .la-braces__fx-line-b, .la-braces.la-on .la-braces__fx-line-b { animation: la-braces-line-b 1.15s both; }
.la-braces:hover .la-braces__fx-line-c, .la-braces.la-on .la-braces__fx-line-c { animation: la-braces-line-c 1.15s both; }
@keyframes la-braces-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.57%, 48.7% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.52%, 66.09% { transform: translateX(3.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86.96%, 100% { transform: none; }
}
@keyframes la-braces-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.57%, 48.7% { transform: translateX(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.52%, 66.09% { transform: translateX(-3.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86.96%, 100% { transform: none; }
}
@keyframes la-braces-line-a {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: steps(1, end); }
  6.96% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: linear; }
  16.52% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  55.65%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-braces-line-b {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: steps(1, end); }
  18.26% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: linear; }
  30.43% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  54.78%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-braces-line-c {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: steps(1, end); }
  32.17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: linear; }
  40% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  55.65%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-braces .la-braces__left, .la-braces .la-braces__right, .la-braces .la-braces__fx-line-a, .la-braces .la-braces__fx-line-b, .la-braces .la-braces__fx-line-c { animation: none !important; } }
`

export function BracesIcon({ size = 24, animate, className, ...props }: BracesIconProps) {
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
      className={`la-braces${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-braces__left" d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" />
      <path className="la-braces__right" d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
      <path className="la-braces__fx-line-a" pathLength={1} d="M8.5 8h4" />
      <path className="la-braces__fx-line-b" pathLength={1} d="M10.5 12h4.8" />
      <path className="la-braces__fx-line-c" pathLength={1} d="M8.5 16h2.5" />
    </svg>
  )
}

export default BracesIcon
