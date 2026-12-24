import type { SVGProps } from 'react'

export interface DiagramFlowHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sorting office: the first box fires off a ball with a kick, to the top; the next one goes to the bottom; then one
// for each at once. Every box lights up solid as its ball lands in it.
const css = `
.la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-src, .la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-solid-u, .la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-solid-d, .la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-up, .la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-down { opacity: 0; }
.la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-up-in { offset-path: path("M5 12h3.5A3.5 3.5 0 0 0 12 8.5 3.5 3.5 0 0 1 15.5 5H17.5"); offset-rotate: 0deg; }
.la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-down-in { offset-path: path("M5 12h3.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 0 3.5 3.5H17.5"); offset-rotate: 0deg; }
.la-diagram-flow-horizontal:hover .la-diagram-flow-horizontal__source, .la-diagram-flow-horizontal.la-on .la-diagram-flow-horizontal__source { animation: la-diagram-flow-horizontal-source 1.15s both; }
.la-diagram-flow-horizontal:hover .la-diagram-flow-horizontal__fx-src, .la-diagram-flow-horizontal.la-on .la-diagram-flow-horizontal__fx-src { animation: la-diagram-flow-horizontal-fx-src 1.15s steps(1, end) both; }
.la-diagram-flow-horizontal:hover .la-diagram-flow-horizontal__fx-up, .la-diagram-flow-horizontal.la-on .la-diagram-flow-horizontal__fx-up { animation: la-diagram-flow-horizontal-fx-up 1.15s steps(1, end) both; }
.la-diagram-flow-horizontal:hover .la-diagram-flow-horizontal__fx-up-in, .la-diagram-flow-horizontal.la-on .la-diagram-flow-horizontal__fx-up-in { animation: la-diagram-flow-horizontal-fx-up-in 1.15s both; }
.la-diagram-flow-horizontal:hover .la-diagram-flow-horizontal__fx-down, .la-diagram-flow-horizontal.la-on .la-diagram-flow-horizontal__fx-down { animation: la-diagram-flow-horizontal-fx-down 1.15s steps(1, end) both; }
.la-diagram-flow-horizontal:hover .la-diagram-flow-horizontal__fx-down-in, .la-diagram-flow-horizontal.la-on .la-diagram-flow-horizontal__fx-down-in { animation: la-diagram-flow-horizontal-fx-down-in 1.15s both; }
.la-diagram-flow-horizontal:hover .la-diagram-flow-horizontal__top, .la-diagram-flow-horizontal.la-on .la-diagram-flow-horizontal__top { animation: la-diagram-flow-horizontal-top 1.15s both; }
.la-diagram-flow-horizontal:hover .la-diagram-flow-horizontal__bottom, .la-diagram-flow-horizontal.la-on .la-diagram-flow-horizontal__bottom { animation: la-diagram-flow-horizontal-bottom 1.15s both; }
.la-diagram-flow-horizontal:hover .la-diagram-flow-horizontal__fx-solid-u, .la-diagram-flow-horizontal.la-on .la-diagram-flow-horizontal__fx-solid-u { animation: la-diagram-flow-horizontal-fx-solid-u 1.15s steps(1, end) both; }
.la-diagram-flow-horizontal:hover .la-diagram-flow-horizontal__fx-solid-d, .la-diagram-flow-horizontal.la-on .la-diagram-flow-horizontal__fx-solid-d { animation: la-diagram-flow-horizontal-fx-solid-d 1.15s steps(1, end) both; }
@keyframes la-diagram-flow-horizontal-source {
  0% { transform: none; animation-timing-function: steps(1, end); }
  6.09% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.43% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.87% { transform: none; animation-timing-function: steps(1, end); }
  24.35% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.7% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.13% { transform: none; animation-timing-function: steps(1, end); }
  42.61% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.96% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.39%, 100% { transform: none; }
}
@keyframes la-diagram-flow-horizontal-fx-src {
  0% { opacity: 0; }
  2.61% { opacity: 1; }
  17.39% { opacity: 0; }
  20.87% { opacity: 1; }
  35.65% { opacity: 0; }
  39.13% { opacity: 1; }
  53.91%, 100% { opacity: 0; }
}
@keyframes la-diagram-flow-horizontal-fx-up {
  0% { opacity: 0; }
  8.7% { opacity: 1; }
  29.57% { opacity: 0; }
  45.22% { opacity: 1; }
  66.09%, 100% { opacity: 0; }
}
@keyframes la-diagram-flow-horizontal-fx-up-in {
  0% { offset-distance: 0%; animation-timing-function: steps(1, end); }
  6.09% { offset-distance: 0%; animation-timing-function: cubic-bezier(.45, 0, .7, .7); }
  29.57% { offset-distance: 100%; animation-timing-function: steps(1, end); }
  29.65% { offset-distance: 0%; animation-timing-function: steps(1, end); }
  42.61% { offset-distance: 0%; animation-timing-function: cubic-bezier(.45, 0, .7, .7); }
  66.09% { offset-distance: 100%; animation-timing-function: steps(1, end); }
  66.17%, 100% { offset-distance: 0%; }
}
@keyframes la-diagram-flow-horizontal-fx-down {
  0% { opacity: 0; }
  26.96% { opacity: 1; }
  47.83% { opacity: 0; }
  45.22% { opacity: 1; }
  66.09%, 100% { opacity: 0; }
}
@keyframes la-diagram-flow-horizontal-fx-down-in {
  0% { offset-distance: 0%; animation-timing-function: steps(1, end); }
  24.35% { offset-distance: 0%; animation-timing-function: cubic-bezier(.45, 0, .7, .7); }
  47.83% { offset-distance: 100%; animation-timing-function: steps(1, end); }
  47.91% { offset-distance: 0%; animation-timing-function: steps(1, end); }
  42.61% { offset-distance: 0%; animation-timing-function: cubic-bezier(.45, 0, .7, .7); }
  66.09% { offset-distance: 100%; animation-timing-function: steps(1, end); }
  66.17%, 100% { offset-distance: 0%; }
}
@keyframes la-diagram-flow-horizontal-top {
  0% { transform: none; animation-timing-function: steps(1, end); }
  27.39% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.74% { transform: translateX(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.43% { transform: none; animation-timing-function: steps(1, end); }
  63.91% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.26% { transform: translateX(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.91%, 100% { transform: none; }
}
@keyframes la-diagram-flow-horizontal-bottom {
  0% { transform: none; animation-timing-function: steps(1, end); }
  45.65% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: translateX(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.7% { transform: none; animation-timing-function: steps(1, end); }
  63.91% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.26% { transform: translateX(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.91%, 100% { transform: none; }
}
@keyframes la-diagram-flow-horizontal-fx-solid-u {
  0% { opacity: 0; }
  27.39% { opacity: 1; }
  40.43% { opacity: 0; }
  63.91% { opacity: 1; }
  83.91%, 100% { opacity: 0; }
}
@keyframes la-diagram-flow-horizontal-fx-solid-d {
  0% { opacity: 0; }
  45.65% { opacity: 1; }
  58.7% { opacity: 0; }
  63.91% { opacity: 1; }
  83.91%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-diagram-flow-horizontal .la-diagram-flow-horizontal__source, .la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-src, .la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-up, .la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-up-in, .la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-down, .la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-down-in, .la-diagram-flow-horizontal .la-diagram-flow-horizontal__top, .la-diagram-flow-horizontal .la-diagram-flow-horizontal__bottom, .la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-solid-u, .la-diagram-flow-horizontal .la-diagram-flow-horizontal__fx-solid-d { animation: none !important; } }
`

export function DiagramFlowHorizontalIcon({ size = 24, animate, className, ...props }: DiagramFlowHorizontalIconProps) {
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
      className={`la-diagram-flow-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M8 12h.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 0 3.5 3.5h.5" />
      <path d="M8.5 12A3.5 3.5 0 0 0 12 8.5 3.5 3.5 0 0 1 15.5 5h.5" />
      <g fill="currentColor" stroke="none">
        <g className="la-diagram-flow-horizontal__fx-up"><circle className="la-diagram-flow-horizontal__fx-up-in" r="2.7" /></g>
        <g className="la-diagram-flow-horizontal__fx-down"><circle className="la-diagram-flow-horizontal__fx-down-in" r="2.7" /></g>
      </g>
      <g className="la-diagram-flow-horizontal__bottom">
        <rect x="16" y="16" width="6" height="6" rx="1" />
        <rect className="la-diagram-flow-horizontal__fx-solid-d" x="16" y="16" width="6" height="6" rx="1" fill="currentColor" />
      </g>
      <g className="la-diagram-flow-horizontal__top">
        <rect x="16" y="2" width="6" height="6" rx="1" />
        <rect className="la-diagram-flow-horizontal__fx-solid-u" x="16" y="2" width="6" height="6" rx="1" fill="currentColor" />
      </g>
      <g className="la-diagram-flow-horizontal__source">
        <rect x="2" y="9" width="6" height="6" rx="1" />
        <rect className="la-diagram-flow-horizontal__fx-src" x="2" y="9" width="6" height="6" rx="1" fill="currentColor" />
      </g>
    </svg>
  )
}

export default DiagramFlowHorizontalIcon
