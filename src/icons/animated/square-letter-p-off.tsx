import { type SVGProps, useId } from 'react'

export interface SquareLetterPOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Parking again, then not: the slash pulls back up into its top-left end and the frame and the P heal whole behind
// it; the freed P rises a little and waits, until the slash comes back down through it, sets it down in its place and
// cuts everything open again.
const css = `
.la-square-letter-p-off .la-square-letter-p-off__fx-whole { opacity: 0; }
.la-square-letter-p-off:hover .la-square-letter-p-off__fx-whole, .la-square-letter-p-off.la-on .la-square-letter-p-off__fx-whole { animation: la-square-letter-p-off-whole 1s both; }
.la-square-letter-p-off:hover .la-square-letter-p-off__letter, .la-square-letter-p-off.la-on .la-square-letter-p-off__letter { animation: la-square-letter-p-off-letter 1s both; }
.la-square-letter-p-off:hover .la-square-letter-p-off__slash, .la-square-letter-p-off.la-on .la-square-letter-p-off__slash { animation: la-square-letter-p-off-slash 1s both; }
@keyframes la-square-letter-p-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11% { opacity: 1; animation-timing-function: steps(1, end); }
  83%, 100% { opacity: 0; }
}
@keyframes la-square-letter-p-off-letter {
  0%, 19% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38%, 58% { transform: translate(0px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76%, 100% { transform: none; }
}
@keyframes la-square-letter-p-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  23.1% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  54% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: -0.96; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  82%, 100% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-letter-p-off .la-square-letter-p-off__fx-whole, .la-square-letter-p-off .la-square-letter-p-off__letter, .la-square-letter-p-off .la-square-letter-p-off__slash { animation: none !important; } }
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
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-square-letter-p-off__slash" pathLength={1} stroke="#000" strokeWidth={6} d="M22 22 2 2" />
        </mask>
      </defs>
      <path d="M15.343 21H5a2 2 0 0 1-2-2V8.657" />
      <path d="M3.586 3.586A2 2 0 0 1 5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-.586 1.414" />
      <g className="la-square-letter-p-off__letter">
        <path d="M12 12h1a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V9" />
        <path d="M9 14.657V16" />
      </g>
      <g className="la-square-letter-p-off__fx-whole" mask={`url(#${id}-gap)`}>
        <rect className="la-square-letter-p-off__fx-whole-frame" width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-square-letter-p-off__letter la-square-letter-p-off__fx-whole-p" d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16" />
      </g>
      <path className="la-square-letter-p-off__slash" pathLength={1} d="M22 22 2 2" />
    </svg>
  )
}

export default SquareLetterPOffIcon
