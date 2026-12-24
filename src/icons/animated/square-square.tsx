import { type SVGProps, useId } from 'react'

export interface SquareSquareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Boxes in boxes: the little box is pressed, turns solid and comes at you, growing until it has become the big one; then it opens from
// the middle, and inside it there is, of course, another little box, coming up from far away to where the first one was.
// The ink is a stand-in; the hole that opens in it is a mask, and the new box grows with its line, as things do when they come nearer.
const css = `
.la-square-square .la-square-square__fx-ink { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-square-square .la-square-square__hole { transform: scale(0); transform-box: view-box; transform-origin: 12px 12px; }
.la-square-square .la-square-square__small { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-square:hover .la-square-square__small, .la-square-square.la-on .la-square-square__small { animation: la-square-square-small 1.2s both, la-square-square-small-show 1.2s both; }
.la-square-square:hover .la-square-square__fx-ink, .la-square-square.la-on .la-square-square__fx-ink { animation: la-square-square-ink-show 1.2s both, la-square-square-ink 1.2s both; }
.la-square-square:hover .la-square-square__hole, .la-square-square.la-on .la-square-square__hole { animation: la-square-square-hole 1.2s both; }
@keyframes la-square-square-small {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13%, 15% { transform: scale(.78); animation-timing-function: steps(1, end); }
  48% { transform: scale(.05); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-square-square-small-show {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  15% { opacity: 0; animation-timing-function: steps(1, end); }
  49%, 100% { opacity: 1; }
}
@keyframes la-square-square-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15% { opacity: 1; animation-timing-function: steps(1, end); }
  92%, 100% { opacity: 0; }
}
@keyframes la-square-square-ink {
  0%, 15% { transform: scale(.39); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  40%, 100% { transform: none; }
}
@keyframes la-square-square-hole {
  0%, 45% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  78%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-square .la-square-square__small, .la-square-square .la-square-square__fx-ink, .la-square-square .la-square-square__hole { animation: none !important; } }
`

export function SquareSquareIcon({ size = 24, animate, className, ...props }: SquareSquareIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-square-square${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-square-square-open-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-square-square__hole" x="4" y="4" width="16" height="16" rx="1" fill="#000" stroke="none" />
        </mask>
      </defs>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <g mask={`url(#la-square-square-open-${uid})`}>
        <rect className="la-square-square__fx-ink" x="2" y="2" width="20" height="20" rx="3" fill="currentColor" stroke="none" />
      </g>
      <rect className="la-square-square__small" x="8" y="8" width="8" height="8" rx="1" />
    </svg>
  )
}

export default SquareSquareIcon
