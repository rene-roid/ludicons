import type { SVGProps } from 'react'

export interface SquareLetterNIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typed (shared by the square-letters): the N key pops up to its full height, showing its thick front edge,
// waits a beat for the finger, and is struck home: it slams flush, the whole key dips and comes to rest.
// The front edge is three __fx copies of the square's bottom edge, stacked from the foot up to the face's lower lip.
const css = `
.la-square-letter-n .la-square-letter-n__fx-foot, .la-square-letter-n .la-square-letter-n__fx-mid, .la-square-letter-n .la-square-letter-n__fx-lip { opacity: 0; }
.la-square-letter-n:hover .la-square-letter-n__key, .la-square-letter-n.la-on .la-square-letter-n__key { animation: la-square-letter-n-key .9s both; }
.la-square-letter-n:hover .la-square-letter-n__cap, .la-square-letter-n.la-on .la-square-letter-n__cap { animation: la-square-letter-n-cap .9s both; }
.la-square-letter-n:hover .la-square-letter-n__glyph, .la-square-letter-n.la-on .la-square-letter-n__glyph { animation: la-square-letter-n-glyph .9s both; }
.la-square-letter-n:hover .la-square-letter-n__fx-foot, .la-square-letter-n.la-on .la-square-letter-n__fx-foot { animation: la-square-letter-n-front .9s both; }
.la-square-letter-n:hover .la-square-letter-n__fx-mid, .la-square-letter-n.la-on .la-square-letter-n__fx-mid { animation: la-square-letter-n-front .9s both, la-square-letter-n-mid .9s both; }
.la-square-letter-n:hover .la-square-letter-n__fx-lip, .la-square-letter-n.la-on .la-square-letter-n__fx-lip { animation: la-square-letter-n-front .9s both, la-square-letter-n-lip .9s both; }
@keyframes la-square-letter-n-key {
  0%, 46.9% { transform: none; animation-timing-function: linear; }
  47%, 62% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-square-letter-n-cap {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  18%, 40% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 100% { transform: none; }
}
@keyframes la-square-letter-n-glyph {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  18%, 40% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 100% { transform: none; }
}
@keyframes la-square-letter-n-mid {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  18%, 40% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 100% { transform: none; }
}
@keyframes la-square-letter-n-lip {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  18%, 40% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 100% { transform: none; }
}
@keyframes la-square-letter-n-front {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1%, 46.9% { opacity: 1; animation-timing-function: steps(1, end); }
  47%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-letter-n .la-square-letter-n__key, .la-square-letter-n .la-square-letter-n__cap, .la-square-letter-n .la-square-letter-n__glyph, .la-square-letter-n .la-square-letter-n__fx-foot, .la-square-letter-n .la-square-letter-n__fx-mid, .la-square-letter-n .la-square-letter-n__fx-lip { animation: none !important; } }
`

export function SquareLetterNIcon({ size = 24, animate, className, ...props }: SquareLetterNIconProps) {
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
      className={`la-square-letter-n${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-letter-n__key">
        <path className="la-square-letter-n__fx-foot" d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2" />
        <path className="la-square-letter-n__fx-mid" d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2" />
        <path className="la-square-letter-n__fx-lip" d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2" />
        <rect className="la-square-letter-n__cap" x="3" y="3" width="18" height="18" rx="2" />
        <g className="la-square-letter-n__glyph">
          <path d="M9 16V8.576a.496.496 0 0 1 .937-.243l4.126 7.43A.496.496 0 0 0 15 15.52V8" />
        </g>
      </g>
    </svg>
  )
}

export default SquareLetterNIcon
