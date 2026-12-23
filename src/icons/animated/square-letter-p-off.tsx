import { useId, type SVGProps } from 'react'

export interface SquareLetterPOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The P key is shut off: the slash draws back into its corner, the cuts heal behind it, and the freed key pops up to
// its full height like square-letter-p; before a finger can type it the slash strikes back down through it and
// drives it home flush, and the whole sign dips under the blow and comes to rest.
// While the slash is away a whole key (__fx-whole) stands in for the cut one. It is masked by a band on the lower left
// of the slash that shrinks and grows on the slash's own dash, so the cuts open and heal exactly where the slash is.
const css = `
.la-square-letter-p-off .la-square-letter-p-off__fx-whole, .la-square-letter-p-off .la-square-letter-p-off__fx-front { opacity: 0; }
.la-square-letter-p-off:hover .la-square-letter-p-off__sign, .la-square-letter-p-off.la-on .la-square-letter-p-off__sign { animation: la-square-letter-p-off-dip 1s both; }
.la-square-letter-p-off:hover .la-square-letter-p-off__cut, .la-square-letter-p-off.la-on .la-square-letter-p-off__cut { animation: la-square-letter-p-off-cut 1s steps(1, end) both; }
.la-square-letter-p-off:hover .la-square-letter-p-off__fx-whole, .la-square-letter-p-off.la-on .la-square-letter-p-off__fx-whole { animation: la-square-letter-p-off-whole 1s steps(1, end) both; }
.la-square-letter-p-off:hover .la-square-letter-p-off__fx-front, .la-square-letter-p-off.la-on .la-square-letter-p-off__fx-front { animation: la-square-letter-p-off-front 1s steps(1, end) both; }
.la-square-letter-p-off:hover .la-square-letter-p-off__gate, .la-square-letter-p-off.la-on .la-square-letter-p-off__gate { animation: la-square-letter-p-off-gate 1s steps(1, end) both; }
.la-square-letter-p-off:hover .la-square-letter-p-off__slash, .la-square-letter-p-off.la-on .la-square-letter-p-off__slash { animation: la-square-letter-p-off-slash 1s both; }
.la-square-letter-p-off:hover .la-square-letter-p-off__cap, .la-square-letter-p-off.la-on .la-square-letter-p-off__cap { animation: la-square-letter-p-off-cap 1s both; }
.la-square-letter-p-off:hover .la-square-letter-p-off__glyph, .la-square-letter-p-off.la-on .la-square-letter-p-off__glyph { animation: la-square-letter-p-off-glyph 1s both; }
.la-square-letter-p-off:hover .la-square-letter-p-off__mid, .la-square-letter-p-off.la-on .la-square-letter-p-off__mid { animation: la-square-letter-p-off-mid 1s both; }
.la-square-letter-p-off:hover .la-square-letter-p-off__lip, .la-square-letter-p-off.la-on .la-square-letter-p-off__lip { animation: la-square-letter-p-off-lip 1s both; }
@keyframes la-square-letter-p-off-dip {
  0%, 53.9% { transform: none; animation-timing-function: linear; }
  54%, 67% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, .6, .4, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-square-letter-p-off-cut { 0% { opacity: 1; } .1% { opacity: 0; } 54%, 100% { opacity: 1; } }
@keyframes la-square-letter-p-off-whole { 0% { opacity: 0; } .1% { opacity: 1; } 54%, 100% { opacity: 0; } }
@keyframes la-square-letter-p-off-front { 0% { opacity: 0; } 12% { opacity: 1; } 54%, 100% { opacity: 0; } }
@keyframes la-square-letter-p-off-gate { 0% { opacity: 1; } 13% { opacity: 0; } 47%, 100% { opacity: 1; } }
@keyframes la-square-letter-p-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .8, .6); }
  14%, 46% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: linear; }
  54%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-square-letter-p-off-cap {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  28%, 47% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 100% { transform: none; }
}
@keyframes la-square-letter-p-off-glyph {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  28%, 47% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 100% { transform: none; }
}
@keyframes la-square-letter-p-off-mid {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  28%, 47% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 100% { transform: none; }
}
@keyframes la-square-letter-p-off-lip {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  28%, 47% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-letter-p-off .la-square-letter-p-off__sign, .la-square-letter-p-off .la-square-letter-p-off__cut, .la-square-letter-p-off .la-square-letter-p-off__fx-whole, .la-square-letter-p-off .la-square-letter-p-off__fx-front, .la-square-letter-p-off .la-square-letter-p-off__gate, .la-square-letter-p-off .la-square-letter-p-off__slash, .la-square-letter-p-off .la-square-letter-p-off__cap, .la-square-letter-p-off .la-square-letter-p-off__glyph, .la-square-letter-p-off .la-square-letter-p-off__mid, .la-square-letter-p-off .la-square-letter-p-off__lip { animation: none !important; } }
`

export function SquareLetterPOffIcon({ size = 24, animate, className, ...props }: SquareLetterPOffIconProps) {
  const id = `la-square-letter-p-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-square-letter-p-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the clear band along the slash's lower left side */}
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-square-letter-p-off__gate">
            <path className="la-square-letter-p-off__slash" pathLength={1} d="M20.94 23.06 .94 3.06" stroke="black" strokeWidth={3} strokeLinecap="butt" />
          </g>
        </mask>
      </defs>
      <g className="la-square-letter-p-off__sign">
        <g className="la-square-letter-p-off__cut">
          <path d="M12 12h1a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V9" />
          <path d="M15.343 21H5a2 2 0 0 1-2-2V8.657" />
          <path d="M3.586 3.586A2 2 0 0 1 5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-.586 1.414" />
          <path d="M9 14.657V16" />
        </g>
        <g mask={`url(#${id})`}>
          <path className="la-square-letter-p-off__fx-front" d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2" />
          <g className="la-square-letter-p-off__mid">
            <path className="la-square-letter-p-off__fx-front" d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2" />
          </g>
          <g className="la-square-letter-p-off__lip">
            <path className="la-square-letter-p-off__fx-front" d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2" />
          </g>
          <g className="la-square-letter-p-off__cap">
            <rect className="la-square-letter-p-off__fx-whole" width="18" height="18" x="3" y="3" rx="2" />
          </g>
          <g className="la-square-letter-p-off__glyph">
            <path className="la-square-letter-p-off__fx-whole" d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16" />
          </g>
        </g>
        <g className="la-square-letter-p-off__gate">
          <path className="la-square-letter-p-off__slash" pathLength={1} d="M22 22 2 2" />
        </g>
      </g>
    </svg>
  )
}

export default SquareLetterPOffIcon
