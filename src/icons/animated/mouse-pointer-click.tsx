import type { SVGProps } from 'react'

export interface MousePointerClickIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A click: the sparks fly off outward as the pointer draws back; it darts in, hits the spot and turns solid, and a
// fresh set of sparks bursts out from its tip.
const css = `
.la-mouse-pointer-click .la-mouse-pointer-click__fx-solid { opacity: 0; }
.la-mouse-pointer-click:hover .la-mouse-pointer-click__pointer, .la-mouse-pointer-click.la-on .la-mouse-pointer-click__pointer { animation: la-mouse-pointer-click-dart 1.05s both; }
.la-mouse-pointer-click:hover .la-mouse-pointer-click__fx-solid, .la-mouse-pointer-click.la-on .la-mouse-pointer-click__fx-solid { animation: la-mouse-pointer-click-click 1.05s steps(1, end) both; }
.la-mouse-pointer-click:hover .la-mouse-pointer-click__rays, .la-mouse-pointer-click.la-on .la-mouse-pointer-click__rays { animation: la-mouse-pointer-click-gate 1.05s steps(1, end) both; }
.la-mouse-pointer-click:hover .la-mouse-pointer-click__out, .la-mouse-pointer-click.la-on .la-mouse-pointer-click__out { animation: la-mouse-pointer-click-burst-out 1.05s both; }
.la-mouse-pointer-click:hover .la-mouse-pointer-click__in, .la-mouse-pointer-click.la-on .la-mouse-pointer-click__in { animation: la-mouse-pointer-click-burst-in 1.05s both; }
@keyframes la-mouse-pointer-click-dart {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 36% { transform: translate(2px, 2px); animation-timing-function: cubic-bezier(.7, 0, 1, .6); }
  44%, 58% { transform: translate(-1.6px, -1.6px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-mouse-pointer-click-click {
  0% { opacity: 0; }
  44% { opacity: 1; }
  59%, 100% { opacity: 0; }
}
@keyframes la-mouse-pointer-click-gate {
  0% { opacity: 1; }
  18.5% { opacity: 0; }
  44%, 100% { opacity: 1; }
}
@keyframes la-mouse-pointer-click-burst-out {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .8, .6); }
  20% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  44% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-mouse-pointer-click-burst-in {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .8, .6); }
  20% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  44% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-pointer-click .la-mouse-pointer-click__pointer, .la-mouse-pointer-click .la-mouse-pointer-click__fx-solid, .la-mouse-pointer-click .la-mouse-pointer-click__rays, .la-mouse-pointer-click .la-mouse-pointer-click__out, .la-mouse-pointer-click .la-mouse-pointer-click__in { animation: none !important; } }
`

export function MousePointerClickIcon({ size = 24, animate, className, ...props }: MousePointerClickIconProps) {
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
      className={`la-mouse-pointer-click${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-mouse-pointer-click__rays">
        <path className="la-mouse-pointer-click__in" pathLength={1} d="M14 4.1 12 6" />
        <path className="la-mouse-pointer-click__out" pathLength={1} d="m5.1 8-2.9-.8" />
        <path className="la-mouse-pointer-click__out" pathLength={1} d="m6 12-1.9 2" />
        <path className="la-mouse-pointer-click__in" pathLength={1} d="M7.2 2.2 8 5.1" />
      </g>
      <g className="la-mouse-pointer-click__pointer">
        <path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" />
        <path className="la-mouse-pointer-click__fx-solid" fill="currentColor" d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" />
      </g>
    </svg>
  )
}

export default MousePointerClickIcon
