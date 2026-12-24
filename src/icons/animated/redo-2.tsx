import type { SVGProps } from 'react'

export interface Redo2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Do it again: the arrow is hauled back towards the bend, held for a beat, then let go: it shoots off to the right
// and the thread flies out behind it into the very tangle that undo-2 reeled in; it lies there for a beat, then it
// is pulled straight. The line, longer at both ends, is an __fx- copy with a dash as its visible part. The other
// half of undo-2.
const css = `
.la-redo-2 .la-redo-2__fx-thread { opacity: 0; }
.la-redo-2:hover .la-redo-2__line, .la-redo-2.la-on .la-redo-2__line { animation: la-redo-2-line 1.18s both; }
.la-redo-2:hover .la-redo-2__fx-thread, .la-redo-2.la-on .la-redo-2__fx-thread { animation: la-redo-2-show-thread 1.18s both; }
.la-redo-2:hover .la-redo-2__head, .la-redo-2.la-on .la-redo-2__head { animation: la-redo-2-head 1.18s both; }
@keyframes la-redo-2-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.169% { opacity: 0; animation-timing-function: steps(1, end); }
  95.763%, 100% { opacity: 1; }
}
@keyframes la-redo-2-show-thread {
  0% { opacity: 0; stroke-dasharray: 31.281px 100px; stroke-dashoffset: -3px; animation-timing-function: steps(1, end); }
  0.169% { opacity: 1; stroke-dasharray: 31.281px 100px; stroke-dashoffset: -3px; animation-timing-function: ease-in-out; }
  32.203% { opacity: 1; stroke-dasharray: 23.781px 100px; stroke-dashoffset: -10.5px; animation-timing-function: linear; }
  40.678% { opacity: 1; stroke-dasharray: 23.781px 100px; stroke-dashoffset: -10.5px; animation-timing-function: cubic-bezier(.6, 0, .8, .7); }
  55.932% { opacity: 1; stroke-dasharray: 39.6px 100px; stroke-dashoffset: -1.4px; animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  69.492% { opacity: 1; stroke-dasharray: 45.3px 100px; stroke-dashoffset: -3px; animation-timing-function: linear; }
  77.966% { opacity: 1; stroke-dasharray: 45.3px 100px; stroke-dashoffset: -3px; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  95.763% { opacity: 1; stroke-dasharray: 31.281px 100px; stroke-dashoffset: -3px; animation-timing-function: steps(1, end); }
  95.847%, 100% { opacity: 0; stroke-dasharray: 31.281px 100px; stroke-dashoffset: -3px; }
}
@keyframes la-redo-2-head {
  0% { transform: none; animation-timing-function: ease-in-out; }
  32.203% { transform: translateX(-7.5px); animation-timing-function: linear; }
  40.678% { transform: translateX(-7.5px); animation-timing-function: cubic-bezier(.6, 0, .8, .7); }
  55.932% { transform: translateX(1.6px); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  69.492%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-redo-2 .la-redo-2__line, .la-redo-2 .la-redo-2__fx-thread, .la-redo-2 .la-redo-2__head { animation: none !important; } }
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
      <path className="la-redo-2__fx-thread" d="M23 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13C14.8 20 14.6 15.8 16.4 15.8S17.4 21.2 19.2 21.2 20.1 17.2 21.4 17.2" />
    </svg>
  )
}

export default Redo2Icon
