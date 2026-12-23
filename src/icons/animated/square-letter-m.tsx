import type { SVGProps } from 'react'

export interface SquareLetterMIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typed (shared by the square-letters): the M key pops up to its full height, showing its thick front edge,
// waits a beat for the finger, and is struck home: it slams flush, the whole key dips and comes to rest.
// The front edge is three __fx copies of the square's bottom edge, stacked from the foot up to the face's lower lip.
const css = `
.la-square-letter-m .la-square-letter-m__fx-foot, .la-square-letter-m .la-square-letter-m__fx-mid, .la-square-letter-m .la-square-letter-m__fx-lip { opacity: 0; }
.la-square-letter-m:hover .la-square-letter-m__key, .la-square-letter-m.la-on .la-square-letter-m__key { animation: la-square-letter-m-key .9s both; }
.la-square-letter-m:hover .la-square-letter-m__cap, .la-square-letter-m.la-on .la-square-letter-m__cap { animation: la-square-letter-m-cap .9s both; }
.la-square-letter-m:hover .la-square-letter-m__glyph, .la-square-letter-m.la-on .la-square-letter-m__glyph { animation: la-square-letter-m-glyph .9s both; }
.la-square-letter-m:hover .la-square-letter-m__fx-foot, .la-square-letter-m.la-on .la-square-letter-m__fx-foot { animation: la-square-letter-m-front .9s both; }
.la-square-letter-m:hover .la-square-letter-m__fx-mid, .la-square-letter-m.la-on .la-square-letter-m__fx-mid { animation: la-square-letter-m-front .9s both, la-square-letter-m-mid .9s both; }
.la-square-letter-m:hover .la-square-letter-m__fx-lip, .la-square-letter-m.la-on .la-square-letter-m__fx-lip { animation: la-square-letter-m-front .9s both, la-square-letter-m-lip .9s both; }
@keyframes la-square-letter-m-key {
  0%, 46.9% { transform: none; animation-timing-function: linear; }
  47%, 62% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-square-letter-m-cap {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  18%, 40% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 100% { transform: none; }
}
@keyframes la-square-letter-m-glyph {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  18%, 40% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 100% { transform: none; }
}
@keyframes la-square-letter-m-mid {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  18%, 40% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 100% { transform: none; }
}
@keyframes la-square-letter-m-lip {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  18%, 40% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47%, 100% { transform: none; }
}
@keyframes la-square-letter-m-front {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1%, 46.9% { opacity: 1; animation-timing-function: steps(1, end); }
  47%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-letter-m .la-square-letter-m__key, .la-square-letter-m .la-square-letter-m__cap, .la-square-letter-m .la-square-letter-m__glyph, .la-square-letter-m .la-square-letter-m__fx-foot, .la-square-letter-m .la-square-letter-m__fx-mid, .la-square-letter-m .la-square-letter-m__fx-lip { animation: none !important; } }
`

export function SquareLetterMIcon({ size = 24, animate, className, ...props }: SquareLetterMIconProps) {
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
      className={`la-square-letter-m${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-square-letter-m__key">
        <path className="la-square-letter-m__fx-foot" d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2" />
        <path className="la-square-letter-m__fx-mid" d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2" />
        <path className="la-square-letter-m__fx-lip" d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2" />
        <rect className="la-square-letter-m__cap" width="18" height="18" x="3" y="3" rx="2" />
        <g className="la-square-letter-m__glyph">
          <path d="M8 16.001v-7.5a.5.5 0 0 1 .9-.3l2.7 3.599a.5.5 0 0 0 .8 0l2.7-3.6a.5.5 0 0 1 .9.3v7.501" />
        </g>
      </g>
    </svg>
  )
}

export default SquareLetterMIcon
