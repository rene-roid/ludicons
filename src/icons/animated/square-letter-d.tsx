import type { SVGProps } from 'react'

export interface SquareLetterDIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typed (shared by the square-letters): the D key pops up to its full height, showing its thick front edge,
// waits a beat for the finger, and is struck home: it slams flush, the whole key dips and comes to rest.
// The front edge is three __fx copies of the square's bottom edge, stacked from the foot up to the face's lower lip.
const css = `
.la-square-letter-d .la-square-letter-d__fx-foot, .la-square-letter-d .la-square-letter-d__fx-mid, .la-square-letter-d .la-square-letter-d__fx-lip { opacity: 0; }
.la-square-letter-d:hover .la-square-letter-d__key, .la-square-letter-d.la-on .la-square-letter-d__key { animation: la-square-letter-d-key .9s both; }
.la-square-letter-d:hover .la-square-letter-d__cap, .la-square-letter-d.la-on .la-square-letter-d__cap { animation: la-square-letter-d-cap .9s both; }
.la-square-letter-d:hover .la-square-letter-d__glyph, .la-square-letter-d.la-on .la-square-letter-d__glyph { animation: la-square-letter-d-glyph .9s both; }
.la-square-letter-d:hover .la-square-letter-d__fx-foot, .la-square-letter-d.la-on .la-square-letter-d__fx-foot { animation: la-square-letter-d-front .9s both; }
.la-square-letter-d:hover .la-square-letter-d__fx-mid, .la-square-letter-d.la-on .la-square-letter-d__fx-mid { animation: la-square-letter-d-front .9s both, la-square-letter-d-mid .9s both; }
.la-square-letter-d:hover .la-square-letter-d__fx-lip, .la-square-letter-d.la-on .la-square-letter-d__fx-lip { animation: la-square-letter-d-front .9s both, la-square-letter-d-lip .9s both; }
@keyframes la-square-letter-d-key {
  0%, 46.9% { transform: none; animation-timing-function: linear; }
  47%, 62% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-square-letter-d-cap {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  18%, 40% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 100% { transform: none; }
}
@keyframes la-square-letter-d-glyph {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  18%, 40% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 100% { transform: none; }
}
@keyframes la-square-letter-d-mid {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  18%, 40% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 100% { transform: none; }
}
@keyframes la-square-letter-d-lip {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  18%, 40% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 100% { transform: none; }
}
@keyframes la-square-letter-d-front {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1%, 46.9% { opacity: 1; animation-timing-function: steps(1, end); }
  47%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-letter-d .la-square-letter-d__key, .la-square-letter-d .la-square-letter-d__cap, .la-square-letter-d .la-square-letter-d__glyph, .la-square-letter-d .la-square-letter-d__fx-foot, .la-square-letter-d .la-square-letter-d__fx-mid, .la-square-letter-d .la-square-letter-d__fx-lip { animation: none !important; } }
`

export function SquareLetterDIcon({ size = 24, animate, className, ...props }: SquareLetterDIconProps) {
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
      className={`la-square-letter-d${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-letter-d__key">
        <path className="la-square-letter-d__fx-foot" d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2" />
        <path className="la-square-letter-d__fx-mid" d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2" />
        <path className="la-square-letter-d__fx-lip" d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2" />
        <rect className="la-square-letter-d__cap" width="18" height="18" x="3" y="3" rx="2" />
        <g className="la-square-letter-d__glyph">
          <path d="M12 8a4 4 0 0 1 0 8H9.412A.41.41 0 0 1 9 15.588V8.412A.41.41 0 0 1 9.412 8z" />
        </g>
      </g>
    </svg>
  )
}

export default SquareLetterDIcon
