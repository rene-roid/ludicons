import type { SVGProps } from 'react'

export interface FileDiffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One change and everything is the other way round: the upright is pulled out of the plus, which lifts, and stabbed down through the bar
// below, so what was added is now removed and what was removed is added, in bold; then it leaps back up to where it was.
const css = `
.la-file-diff:hover .la-file-diff__upright, .la-file-diff.la-on .la-file-diff__upright { animation: la-file-diff-stab 1.05s both, la-file-diff-swell 1.05s both; }
.la-file-diff:hover .la-file-diff__lower, .la-file-diff.la-on .la-file-diff__lower { animation: la-file-diff-swell 1.05s both; }
.la-file-diff:hover .la-file-diff__upper, .la-file-diff.la-on .la-file-diff__upper { animation: la-file-diff-swell 1.05s both, la-file-diff-up 1.05s both; }
@keyframes la-file-diff-swell {
  0%, 34% { stroke-width: 2; animation-timing-function: steps(1, end); }
  34.1% { stroke-width: 3.4; animation-timing-function: linear; }
  58% { stroke-width: 3.4; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80%, 100% { stroke-width: 2; }
}
@keyframes la-file-diff-up {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18%, 60% { transform: translateY(-1.7px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-file-diff-stab {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18%, 22% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34%, 60% { transform: translateY(6.6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-file-diff .la-file-diff__upright, .la-file-diff .la-file-diff__lower, .la-file-diff .la-file-diff__upper { animation: none !important; } }
`

export function FileDiffIcon({ size = 24, animate, className, ...props }: FileDiffIconProps) {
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
      className={`la-file-diff${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path className="la-file-diff__upper" d="M9 10h6" />
      <path className="la-file-diff__upright" d="M12 13V7" />
      <path className="la-file-diff__lower" d="M9 17h6" />
    </svg>
  )
}

export default FileDiffIcon
