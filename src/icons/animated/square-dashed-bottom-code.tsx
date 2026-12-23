import type { SVGProps } from 'react'

export interface SquareDashedBottomCodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snapped shut (the code family's snap): the two angle brackets open wide like jaws and snap together until their open ends
// meet in one closed diamond, and with the same click the dashed bottom edge closes into a whole line. It holds, then the
// brackets ease apart and the edge breaks back into dashes.
// Each gap in the edge has a stand-in that grows out of the cap beside it.
const css = `
.la-square-dashed-bottom-code .la-square-dashed-bottom-code__left, .la-square-dashed-bottom-code .la-square-dashed-bottom-code__right { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-dashed-bottom-code .la-square-dashed-bottom-code__fx-gap { opacity: 0; }
.la-square-dashed-bottom-code:hover .la-square-dashed-bottom-code__left, .la-square-dashed-bottom-code.la-on .la-square-dashed-bottom-code__left { animation: la-square-dashed-bottom-code-left 1.1s both; }
.la-square-dashed-bottom-code:hover .la-square-dashed-bottom-code__right, .la-square-dashed-bottom-code.la-on .la-square-dashed-bottom-code__right { animation: la-square-dashed-bottom-code-right 1.1s both; }
.la-square-dashed-bottom-code:hover .la-square-dashed-bottom-code__fx-gap, .la-square-dashed-bottom-code.la-on .la-square-dashed-bottom-code__fx-gap { animation: la-square-dashed-bottom-code-seal 1.1s both; }
@keyframes la-square-dashed-bottom-code-left {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 26% { transform: translateX(-1.4px) scaleY(1.3); animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  36%, 54% { transform: translateX(2px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-square-dashed-bottom-code-right {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 26% { transform: translateX(1.4px) scaleY(1.3); animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  36%, 54% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-square-dashed-bottom-code-seal {
  0%, 32% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  33% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  42%, 56% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  86%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dashed-bottom-code .la-square-dashed-bottom-code__left, .la-square-dashed-bottom-code .la-square-dashed-bottom-code__right, .la-square-dashed-bottom-code .la-square-dashed-bottom-code__fx-gap { animation: none !important; } }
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
      <path className="la-square-dashed-bottom-code__left" d="M10 9.5 8 12l2 2.5" />
      <path d="M14 21h1" />
      <path className="la-square-dashed-bottom-code__right" d="m14 9.5 2 2.5-2 2.5" />
      <path d="M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2" />
      <path d="M9 21h1" />
      <path className="la-square-dashed-bottom-code__fx-gap" pathLength={1} d="M5 21h4" />
      <path className="la-square-dashed-bottom-code__fx-gap" pathLength={1} d="M10 21h4" />
      <path className="la-square-dashed-bottom-code__fx-gap" pathLength={1} d="M19 21h-4" />
    </svg>
  )
}

export default SquareDashedBottomCodeIcon
