import { type SVGProps, useId } from 'react'

export interface SliceIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Clean cut: the knife is drawn back along its edge and slashes down, and what it cuts falls open in two halves, one on
// either side of the blade; they close up again behind it.
const css = `
.la-slice { overflow: visible; }
.la-slice .la-slice__fx-half { opacity: 0; }
.la-slice:hover .la-slice__knife, .la-slice.la-on .la-slice__knife { animation: la-slice-knife 1.0s both; }
.la-slice:hover .la-slice__fx-half, .la-slice.la-on .la-slice__fx-half { animation: la-slice-piece 1.0s both; }
.la-slice:hover .la-slice__upper, .la-slice.la-on .la-slice__upper { animation: la-slice-upper 1.0s both; }
.la-slice:hover .la-slice__lower, .la-slice.la-on .la-slice__lower { animation: la-slice-lower 1.0s both; }
@keyframes la-slice-knife {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 25% { transform: translate(3px, -3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36% { transform: translate(-.8px, .8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56%, 100% { transform: none; }
}
@keyframes la-slice-piece {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  31% { opacity: 1; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 0; }
}
@keyframes la-slice-upper {
  0%, 31% { transform: translate(6.5px, 6.5px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  50%, 66% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96% { transform: translate(6.5px, 6.5px); animation-timing-function: steps(1, end); }
  97%, 100% { transform: none; }
}
@keyframes la-slice-lower {
  0%, 31% { transform: translate(-6.5px, -6.5px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  50%, 66% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96% { transform: translate(-6.5px, -6.5px); animation-timing-function: steps(1, end); }
  97%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-slice .la-slice__knife, .la-slice .la-slice__fx-half, .la-slice .la-slice__upper, .la-slice .la-slice__lower { animation: none !important; } }
`

export function SliceIcon({ size = 24, animate, className, ...props }: SliceIconProps) {
  const id = `la-slice-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-slice${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-above`}>
          <path d="M-1 -1H19.6L-1 19.6z" />
        </clipPath>
        <clipPath id={`${id}-below`}>
          <path d="M25 25V7L7 25z" />
        </clipPath>
      </defs>
      <g fill="currentColor" stroke="none">
        <g clipPath={`url(#${id}-above)`}>
          <g className="la-slice__upper">
            <path className="la-slice__fx-half" d="M4.5 3H15.6L3 15.6V4.5A1.5 1.5 0 0 1 4.5 3" />
          </g>
        </g>
        <g clipPath={`url(#${id}-below)`}>
          <g className="la-slice__lower">
            <path className="la-slice__fx-half" d="M19.5 21H11L21 11v8.5a1.5 1.5 0 0 1-1.5 1.5" />
          </g>
        </g>
      </g>
      <path className="la-slice__knife" d="M11 16.586V19a1 1 0 0 1-1 1H2L18.37 3.63a1 1 0 1 1 3 3l-9.663 9.663a1 1 0 0 1-1.414 0L8 14" />
    </svg>
  )
}

export default SliceIcon
