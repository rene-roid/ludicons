import { type SVGProps } from 'react'

export interface SquareCodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Compiled: the two angle brackets draw apart, then close together into one piece, a solid diamond; it holds a beat,
// then hollows out as they open back into code.
const css = `
.la-square-code .la-square-code__fx-core { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-code .la-square-code__fx-core { opacity: 0; }
.la-square-code:hover .la-square-code__left, .la-square-code.la-on .la-square-code__left { animation: la-square-code-left 0.96s both; }
.la-square-code:hover .la-square-code__right, .la-square-code.la-on .la-square-code__right { animation: la-square-code-right 0.96s both; }
.la-square-code:hover .la-square-code__fx-core, .la-square-code.la-on .la-square-code__fx-core { animation: la-square-code-core 0.96s both; }
@keyframes la-square-code-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16.67%, 21.88% { transform: translate(-0.8px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36.46%, 62.5% { transform: translate(2px, 0px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96.88%, 100% { transform: none; }
}
@keyframes la-square-code-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16.67%, 21.88% { transform: translate(0.8px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36.46%, 62.5% { transform: translate(-2px, 0px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96.88%, 100% { transform: none; }
}
@keyframes la-square-code-core {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  36.67%, 62.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.25% { opacity: 1; transform: scale(.05); animation-timing-function: steps(1, end); }
  81.46%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-code .la-square-code__left, .la-square-code .la-square-code__right, .la-square-code .la-square-code__fx-core { animation: none !important; } }
`

export function SquareCodeIcon({ size = 24, animate, className, ...props }: SquareCodeIconProps) {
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
      className={`la-square-code${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-square-code__fx-core" d="m12 9 3 3-3 3-3-3z" fill="currentColor" />
      <path className="la-square-code__left" d="m10 9-3 3 3 3" />
      <path className="la-square-code__right" d="m14 15 3-3-3-3" />
    </svg>
  )
}

export default SquareCodeIcon
