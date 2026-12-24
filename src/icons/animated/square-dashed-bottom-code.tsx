import { type SVGProps } from 'react'

export interface SquareDashedBottomCodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Compiled: the two angle brackets draw apart, then close together into one piece, a solid diamond; it holds a beat,
// then hollows out as they open back into code.
const css = `
.la-square-dashed-bottom-code .la-square-dashed-bottom-code__fx-core { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-dashed-bottom-code .la-square-dashed-bottom-code__fx-core { opacity: 0; }
.la-square-dashed-bottom-code:hover .la-square-dashed-bottom-code__left, .la-square-dashed-bottom-code.la-on .la-square-dashed-bottom-code__left { animation: la-square-dashed-bottom-code-left 0.96s both; }
.la-square-dashed-bottom-code:hover .la-square-dashed-bottom-code__right, .la-square-dashed-bottom-code.la-on .la-square-dashed-bottom-code__right { animation: la-square-dashed-bottom-code-right 0.96s both; }
.la-square-dashed-bottom-code:hover .la-square-dashed-bottom-code__fx-core, .la-square-dashed-bottom-code.la-on .la-square-dashed-bottom-code__fx-core { animation: la-square-dashed-bottom-code-core 0.96s both; }
@keyframes la-square-dashed-bottom-code-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16.67%, 21.88% { transform: translate(-0.8px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36.46%, 62.5% { transform: translate(2px, 0px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96.88%, 100% { transform: none; }
}
@keyframes la-square-dashed-bottom-code-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16.67%, 21.88% { transform: translate(0.8px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36.46%, 62.5% { transform: translate(-2px, 0px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96.88%, 100% { transform: none; }
}
@keyframes la-square-dashed-bottom-code-core {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  36.67%, 62.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.25% { opacity: 1; transform: scale(.05); animation-timing-function: steps(1, end); }
  81.46%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dashed-bottom-code .la-square-dashed-bottom-code__left, .la-square-dashed-bottom-code .la-square-dashed-bottom-code__right, .la-square-dashed-bottom-code .la-square-dashed-bottom-code__fx-core { animation: none !important; } }
`

export function SquareDashedBottomCodeIcon({ size = 24, animate, className, ...props }: SquareDashedBottomCodeIconProps) {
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
      className={`la-square-dashed-bottom-code${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M14 21h1" />
      <path d="M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2" />
      <path d="M9 21h1" />
      <path className="la-square-dashed-bottom-code__fx-core" d="m12 9.5 2 2.5-2 2.5-2-2.5z" fill="currentColor" />
      <path className="la-square-dashed-bottom-code__left" d="M10 9.5 8 12l2 2.5" />
      <path className="la-square-dashed-bottom-code__right" d="m14 9.5 2 2.5-2 2.5" />
    </svg>
  )
}

export default SquareDashedBottomCodeIcon
