import { type SVGProps } from 'react'

export interface Redo2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Do it again: the arrow is drawn back towards the bend, then shoots out past its place, pulling its tail up
// behind it, and the whole line glides home. The line is a longer stand-in cut to length by dash.
const css = `
.la-redo-2 .la-redo-2__fx-line { opacity: 0; }
.la-redo-2:hover .la-redo-2__head, .la-redo-2.la-on .la-redo-2__head { animation: la-redo-2-head 0.85s both; }
.la-redo-2:hover .la-redo-2__fx-line, .la-redo-2.la-on .la-redo-2__fx-line { animation: la-redo-2-fx-line 0.85s both; }
.la-redo-2:hover .la-redo-2__line, .la-redo-2.la-on .la-redo-2__line { animation: la-redo-2-line 0.85s both; }
@keyframes la-redo-2-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.06%, 30.59% { transform: translateX(-7.5px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  51.76%, 56.47% { transform: translateX(1.8px); animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  94.12%, 100% { transform: none; }
}
@keyframes la-redo-2-fx-line {
  0% { opacity: 1; stroke-dasharray: 31.28 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.06%, 30.59% { opacity: 1; stroke-dasharray: 23.78 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  51.76%, 56.47% { opacity: 1; stroke-dasharray: 30.58 60; stroke-dashoffset: -2.5; animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  94.12% { opacity: 1; stroke-dasharray: 31.28 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  94.71%, 100% { opacity: 0; stroke-dasharray: 31.28 60; stroke-dashoffset: 0; }
}
@keyframes la-redo-2-line {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  94.71%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-redo-2 .la-redo-2__head, .la-redo-2 .la-redo-2__fx-line, .la-redo-2 .la-redo-2__line { animation: none !important; } }
`

export function Redo2Icon({ size = 24, animate, className, ...props }: Redo2IconProps) {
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
      className={`la-redo-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-redo-2__head" d="m15 14 5-5-5-5" />
      <path className="la-redo-2__line" d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13" />
      <path className="la-redo-2__fx-line" d="M13 20H9.5A5.5 5.5 0 0 1 4 14.5 5.5 5.5 0 0 1 9.5 9H22" />
    </svg>
  )
}

export default Redo2Icon
