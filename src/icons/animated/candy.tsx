import { type SVGProps, useId } from 'react'

export interface CandyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sweet rolls over in its wrapper: its stripes run round it, and the two twisted ends turn with it and back again.
const css = `
.la-candy .la-candy__end-1 { transform-box: view-box; transform-origin: 16.5px 7.5px; }
.la-candy .la-candy__end-2 { transform-box: view-box; transform-origin: 7.5px 16.5px; }
.la-candy .la-candy__fx-stripes { opacity: 0; }
.la-candy:hover .la-candy__lines, .la-candy.la-on .la-candy__lines { animation: la-candy-lines 0.95s both; }
.la-candy:hover .la-candy__fx-stripes, .la-candy.la-on .la-candy__fx-stripes { animation: la-candy-fx-stripes 0.95s both; }
.la-candy:hover .la-candy__end-1, .la-candy.la-on .la-candy__end-1, .la-candy:hover .la-candy__end-2, .la-candy.la-on .la-candy__end-2 { animation: la-candy-end-1 0.95s both; }
@keyframes la-candy-lines {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  94.74%, 100% { opacity: 1; }
}
@keyframes la-candy-fx-stripes {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93.68% { opacity: 1; transform: translateX(-8px); animation-timing-function: steps(1, end); }
  94.74%, 100% { opacity: 0; transform: none; }
}
@keyframes la-candy-end-1 {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42.11% { transform: rotate(-20deg) scale(.84); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-candy .la-candy__lines, .la-candy .la-candy__fx-stripes, .la-candy .la-candy__end-1, .la-candy .la-candy__end-2 { animation: none !important; } }
`

export function CandyIcon({ size = 24, animate, className, ...props }: CandyIconProps) {
  const id = `la-candy-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-candy${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-sweet`}>
          <path d="M16.536 7.465a5 5 0 0 0-7.072 0l-2 2a5 5 0 0 0 0 7.07 5 5 0 0 0 7.072 0l2-2a5 5 0 0 0 0-7.07" />
        </clipPath>
      </defs>
      <g className="la-candy__lines">
        <path d="M10 7v10.9" />
        <path d="M14 6.1V17" />
      </g>
      <g clipPath={`url(#${id}-sweet)`}>
        <path className="la-candy__fx-stripes" d="M10 5v14M14 5v14M18 5v14M22 5v14M26 5v14" />
      </g>
      <path className="la-candy__end-1" d="M16 7V3a1 1 0 0 1 1.707-.707 2.5 2.5 0 0 0 2.152.717 1 1 0 0 1 1.131 1.131 2.5 2.5 0 0 0 .717 2.152A1 1 0 0 1 21 8h-4" />
      <path d="M16.536 7.465a5 5 0 0 0-7.072 0l-2 2a5 5 0 0 0 0 7.07 5 5 0 0 0 7.072 0l2-2a5 5 0 0 0 0-7.07" />
      <path className="la-candy__end-2" d="M8 17v4a1 1 0 0 1-1.707.707 2.5 2.5 0 0 0-2.152-.717 1 1 0 0 1-1.131-1.131 2.5 2.5 0 0 0-.717-2.152A1 1 0 0 1 3 16h4" />
    </svg>
  )
}

export default CandyIcon
