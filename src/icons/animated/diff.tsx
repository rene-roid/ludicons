import type { SVGProps } from 'react'

export interface DiffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Equal until something changes: the upright is pulled out and the two bars close up into an equals sign, then the upright stabs
// down through the top bar and knocks the lower one away: plus over minus, a difference.
const css = `
.la-diff:hover .la-diff__upright, .la-diff.la-on .la-diff__upright { animation: la-diff-upright 1.05s both; }
.la-diff:hover .la-diff__top, .la-diff.la-on .la-diff__top { animation: la-diff-top 1.05s both; }
.la-diff:hover .la-diff__minus, .la-diff.la-on .la-diff__minus { animation: la-diff-minus 1.05s both; }
@keyframes la-diff-upright {
  0% { stroke-dasharray: 14.1 40; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  22% { stroke-dasharray: .1 40; opacity: 1; animation-timing-function: steps(1, start); }
  22.1%, 52% { stroke-dasharray: .1 40; opacity: 0; animation-timing-function: steps(1, start); }
  52.1% { stroke-dasharray: .1 40; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  64%, 100% { stroke-dasharray: 14.1 40; opacity: 1; }
}
@keyframes la-diff-top {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 58% { transform: translateY(-1px); animation-timing-function: ease-out; }
  66%, 76% { transform: translateY(1px); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@keyframes la-diff-minus {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 61% { transform: translateY(-6px); animation-timing-function: cubic-bezier(.1, .7, .3, 1); }
  74%, 80% { transform: translateY(1.8px); animation-timing-function: ease-in-out; }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-diff .la-diff__upright, .la-diff .la-diff__top, .la-diff .la-diff__minus { animation: none !important; } }
`

export function DiffIcon({ size = 24, animate, className, ...props }: DiffIconProps) {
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
      className={`la-diff${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-diff__upright" d="M12 3v14" />
      <path className="la-diff__top" d="M5 10h14" />
      <path className="la-diff__minus" d="M5 21h14" />
    </svg>
  )
}

export default DiffIcon
