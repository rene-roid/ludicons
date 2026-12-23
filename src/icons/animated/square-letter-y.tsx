import type { SVGProps } from 'react'

export interface SquareLetterYIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typed (shared by the square-letters): the Y key pops up to its full height, showing its thick front edge,
// waits a beat for the finger, and is struck home: it slams flush, the whole key dips and comes to rest.
// The front edge is three __fx copies of the square's bottom edge, stacked from the foot up to the face's lower lip.
const css = `
.la-square-letter-y .la-square-letter-y__fx-foot, .la-square-letter-y .la-square-letter-y__fx-mid, .la-square-letter-y .la-square-letter-y__fx-lip { opacity: 0; }
.la-square-letter-y:hover .la-square-letter-y__key, .la-square-letter-y.la-on .la-square-letter-y__key { animation: la-square-letter-y-key .9s both; }
.la-square-letter-y:hover .la-square-letter-y__cap, .la-square-letter-y.la-on .la-square-letter-y__cap { animation: la-square-letter-y-cap .9s both; }
.la-square-letter-y:hover .la-square-letter-y__glyph, .la-square-letter-y.la-on .la-square-letter-y__glyph { animation: la-square-letter-y-glyph .9s both; }
.la-square-letter-y:hover .la-square-letter-y__fx-foot, .la-square-letter-y.la-on .la-square-letter-y__fx-foot { animation: la-square-letter-y-front .9s both; }
.la-square-letter-y:hover .la-square-letter-y__fx-mid, .la-square-letter-y.la-on .la-square-letter-y__fx-mid { animation: la-square-letter-y-front .9s both, la-square-letter-y-mid .9s both; }
.la-square-letter-y:hover .la-square-letter-y__fx-lip, .la-square-letter-y.la-on .la-square-letter-y__fx-lip { animation: la-square-letter-y-front .9s both, la-square-letter-y-lip .9s both; }
@keyframes la-square-letter-y-key {
  0%, 46.9% { transform: none; animation-timing-function: linear; }
  47%, 62% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-square-letter-y-cap {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  18%, 40% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 100% { transform: none; }
}
@keyframes la-square-letter-y-glyph {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  18%, 40% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 100% { transform: none; }
}
@keyframes la-square-letter-y-mid {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  18%, 40% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 100% { transform: none; }
}
@keyframes la-square-letter-y-lip {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  18%, 40% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 100% { transform: none; }
}
@keyframes la-square-letter-y-front {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1%, 46.9% { opacity: 1; animation-timing-function: steps(1, end); }
  47%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-letter-y .la-square-letter-y__key, .la-square-letter-y .la-square-letter-y__cap, .la-square-letter-y .la-square-letter-y__glyph, .la-square-letter-y .la-square-letter-y__fx-foot, .la-square-letter-y .la-square-letter-y__fx-mid, .la-square-letter-y .la-square-letter-y__fx-lip { animation: none !important; } }
`

export function SquareLetterYIcon({ size = 24, animate, className, ...props }: SquareLetterYIconProps) {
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
      className={`la-square-letter-y${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-letter-y__key">
        <path className="la-square-letter-y__fx-foot" d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2" />
        <path className="la-square-letter-y__fx-mid" d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2" />
        <path className="la-square-letter-y__fx-lip" d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2" />
        <rect className="la-square-letter-y__cap" width="18" height="18" x="3" y="3" rx="2" />
        <g className="la-square-letter-y__glyph">
          <path d="m9 8 3 4 3-4" />
          <path d="M12 12v4" />
        </g>
      </g>
    </svg>
  )
}

export default SquareLetterYIcon
