import type { SVGProps } from 'react'

export interface Undo2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unravelled and undone: the arrow is hauled back through its bend and the line spills out at the tail in a loose
// scribble; then it is let go, shoots back to the left and reels the whole scribble in, runs on a little and eases
// home.
const css = `
.la-undo-2 .la-undo-2__fx-thread { opacity: 0; }
.la-undo-2:hover .la-undo-2__line, .la-undo-2.la-on .la-undo-2__line { animation: la-undo-2-line 1.06s both; }
.la-undo-2:hover .la-undo-2__fx-thread, .la-undo-2.la-on .la-undo-2__fx-thread { animation: la-undo-2-thread 1.06s both; }
.la-undo-2:hover .la-undo-2__head, .la-undo-2.la-on .la-undo-2__head { animation: la-undo-2-head 1.06s both; }
@keyframes la-undo-2-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.19% { opacity: 0; animation-timing-function: steps(1, end); }
  90.57%, 100% { opacity: 1; }
}
@keyframes la-undo-2-thread {
  0% { opacity: 0; stroke-dasharray: 31.281px 100px; stroke-dashoffset: -3px; animation-timing-function: steps(1, end); }
  0.19% { opacity: 1; stroke-dasharray: 31.281px 100px; stroke-dashoffset: -3px; animation-timing-function: ease-in-out; }
  39.62%, 49.06% { opacity: 1; stroke-dasharray: 37.781px 100px; stroke-dashoffset: -10.5px; animation-timing-function: cubic-bezier(.6, 0, .9, .7); }
  69.81% { opacity: 1; stroke-dasharray: 31.281px 100px; stroke-dashoffset: -1.4px; animation-timing-function: ease-in-out; }
  90.57% { opacity: 1; stroke-dasharray: 31.281px 100px; stroke-dashoffset: -3px; animation-timing-function: steps(1, end); }
  90.66%, 100% { opacity: 0; stroke-dasharray: 31.281px 100px; stroke-dashoffset: -3px; }
}
@keyframes la-undo-2-head {
  0% { transform: none; animation-timing-function: ease-in-out; }
  39.62%, 49.06% { transform: translateX(7.5px); animation-timing-function: cubic-bezier(.6, 0, .9, .7); }
  69.81% { transform: translateX(-1.6px); animation-timing-function: ease-in-out; }
  90.57%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-undo-2 .la-undo-2__line, .la-undo-2 .la-undo-2__fx-thread, .la-undo-2 .la-undo-2__head { animation: none !important; } }
`

export function Undo2Icon({ size = 24, animate, className, ...props }: Undo2IconProps) {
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
      className={`la-undo-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-undo-2__head" d="M9 14 4 9l5-5" />
      <path className="la-undo-2__line" d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" />
      <path className="la-undo-2__fx-thread" d="M1 9H14.5A5.5 5.5 0 0 1 20 14.5 5.5 5.5 0 0 1 14.5 20H11C9.2 20 9.4 15.8 7.6 15.800S6.6 21.2 4.8 21.2 3.9 17.2 2.6 17.2" />
    </svg>
  )
}

export default Undo2Icon
