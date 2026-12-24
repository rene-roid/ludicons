import { type SVGProps, useId } from 'react'

export interface ScrollIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A treasure map! The bottom roll winds up the paper until the scroll is closed, holds a beat, and then it runs
// back down, and there is a trail on it, one step, two steps, three steps, and an X marks the spot, struck down in
// two strokes. Then the ink fades back into the paper. A mask riding with the roll cuts both paper edges where
// they go into it.
const css = `
.la-scroll .la-scroll__fx-cut, .la-scroll .la-scroll__fx-edge, .la-scroll .la-scroll__fx-step-1, .la-scroll .la-scroll__fx-step-2, .la-scroll .la-scroll__fx-step-3, .la-scroll .la-scroll__fx-x-1, .la-scroll .la-scroll__fx-x-2, .la-scroll .la-scroll__fx-roll { opacity: 0; }
.la-scroll:hover .la-scroll__body, .la-scroll.la-on .la-scroll__body { animation: la-scroll-body 1.5s both; }
.la-scroll:hover .la-scroll__fx-edge, .la-scroll.la-on .la-scroll__fx-edge { animation: la-scroll-show-edge 1.5s both; }
.la-scroll:hover .la-scroll__fx-cut, .la-scroll.la-on .la-scroll__fx-cut { animation: la-scroll-show-cut 1.5s both; }
.la-scroll:hover .la-scroll__fx-roll, .la-scroll.la-on .la-scroll__fx-roll { animation: la-scroll-show-roll 1.5s both; }
.la-scroll:hover .la-scroll__fx-step-1, .la-scroll.la-on .la-scroll__fx-step-1 { animation: la-scroll-show-step-1 1.5s both; }
.la-scroll:hover .la-scroll__fx-step-2, .la-scroll.la-on .la-scroll__fx-step-2 { animation: la-scroll-show-step-2 1.5s both; }
.la-scroll:hover .la-scroll__fx-step-3, .la-scroll.la-on .la-scroll__fx-step-3 { animation: la-scroll-show-step-3 1.5s both; }
.la-scroll:hover .la-scroll__fx-x-1, .la-scroll.la-on .la-scroll__fx-x-1 { animation: la-scroll-show-x-1 1.5s both; }
.la-scroll:hover .la-scroll__fx-x-2, .la-scroll.la-on .la-scroll__fx-x-2 { animation: la-scroll-show-x-2 1.5s both; }
@keyframes la-scroll-body {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.067% { opacity: 0; animation-timing-function: steps(1, end); }
  66.133%, 100% { opacity: 1; }
}
@keyframes la-scroll-show-edge {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.067% { opacity: 1; animation-timing-function: steps(1, end); }
  66.133%, 100% { opacity: 0; }
}
@keyframes la-scroll-show-cut {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.067% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  24.933% { opacity: 1; transform: translateY(-10px); animation-timing-function: linear; }
  31.533% { opacity: 1; transform: translateY(-10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  66.133%, 100% { opacity: 0; transform: none; }
}
@keyframes la-scroll-show-roll {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  0.067% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  24.933% { opacity: 1; transform: translateY(-10px); animation-timing-function: linear; }
  31.533% { opacity: 1; transform: translateY(-10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  66.133%, 100% { opacity: 0; transform: none; }
}
@keyframes la-scroll-show-step-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  46.667% { opacity: 1; animation-timing-function: steps(1, end); }
  84.667%, 100% { opacity: 0; }
}
@keyframes la-scroll-show-step-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  52% { opacity: 1; animation-timing-function: steps(1, end); }
  86.667%, 100% { opacity: 0; }
}
@keyframes la-scroll-show-step-3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  57.333% { opacity: 1; animation-timing-function: steps(1, end); }
  88.667%, 100% { opacity: 0; }
}
@keyframes la-scroll-show-x-1 {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  63.333% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  68% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: linear; }
  88.667% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  94.667% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  94.733%, 100% { opacity: 0; stroke-dasharray: .1 2; }
}
@keyframes la-scroll-show-x-2 {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  69.333% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  74% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: linear; }
  88.667% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  94.667% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  94.733%, 100% { opacity: 0; stroke-dasharray: .1 2; }
}
@media (prefers-reduced-motion: reduce) { .la-scroll .la-scroll__body, .la-scroll .la-scroll__fx-edge, .la-scroll .la-scroll__fx-cut, .la-scroll .la-scroll__fx-roll, .la-scroll .la-scroll__fx-step-1, .la-scroll .la-scroll__fx-step-2, .la-scroll .la-scroll__fx-step-3, .la-scroll .la-scroll__fx-x-1, .la-scroll .la-scroll__fx-x-2 { animation: none !important; } }
`

export function ScrollIcon({ size = 24, animate, className, ...props }: ScrollIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-scroll${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-scroll-page-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-scroll__fx-cut" fill="#000" stroke="none" d="M0 19h12v-2h12v24H0z" />
        </mask>
      </defs>
      <g mask={`url(#la-scroll-page-${uid})`}>
        <path d="M19 17V5a2 2 0 0 0-2-2H4" />
        <path className="la-scroll__fx-edge" d="M6 19V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
      </g>
      <path className="la-scroll__fx-step-1" d="m9.2 7.3.8-.5" />
      <path className="la-scroll__fx-step-2" d="M12.8 6.3h.9" />
      <path className="la-scroll__fx-step-3" d="m15.9 8.5-.3.9" />
      <path className="la-scroll__fx-x-1" pathLength={1} d="m13.8 10.7-3.3 3.3" />
      <path className="la-scroll__fx-x-2" pathLength={1} d="m10.5 10.7 3.3 3.3" />
      <path className="la-scroll__body" d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
      <path className="la-scroll__fx-roll" d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0" />
    </svg>
  )
}

export default ScrollIcon
