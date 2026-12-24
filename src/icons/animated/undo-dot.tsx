import type { SVGProps } from 'react'

export interface UndoDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The spill never happened: while the arrow is drawn back over its arc, the dot bursts into a big ink blot with
// splashes; then the arrow is let go, leaps back, and the ink runs back together into a tidy little dot.
const css = `
.la-undo-dot .la-undo-dot__head { transform-box: view-box; transform-origin: 0 0; offset-anchor: 3px 13px; offset-rotate: auto -138.011deg; }
.la-undo-dot .la-undo-dot__fx-blot, .la-undo-dot .la-undo-dot__fx-drops { opacity: 0; }
.la-undo-dot .la-undo-dot__fx-blot { transform-box: view-box; transform-origin: 12px 17px; }
.la-undo-dot .la-undo-dot__fx-drops { transform-box: view-box; transform-origin: 12px 17px; }
.la-undo-dot:hover .la-undo-dot__fig, .la-undo-dot.la-on .la-undo-dot__fig { animation: la-undo-dot-fig 1.12s both; }
.la-undo-dot:hover .la-undo-dot__line, .la-undo-dot.la-on .la-undo-dot__line { animation: la-undo-dot-line 1.12s both; }
.la-undo-dot:hover .la-undo-dot__head, .la-undo-dot.la-on .la-undo-dot__head { animation: la-undo-dot-head 1.12s both; }
.la-undo-dot:hover .la-undo-dot__fx-blot, .la-undo-dot.la-on .la-undo-dot__fx-blot { animation: la-undo-dot-blot 1.12s both; }
.la-undo-dot:hover .la-undo-dot__fx-drops, .la-undo-dot.la-on .la-undo-dot__fx-drops { animation: la-undo-dot-drops 1.12s both; }
@keyframes la-undo-dot-fig {
  0%, 62.5% { transform: none; animation-timing-function: ease-out; }
  70.54% { transform: translate(-1.5px, 1.5px); animation-timing-function: ease-in-out; }
  91.07%, 100% { transform: none; }
}
@keyframes la-undo-dot-line {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; animation-timing-function: ease-in-out; }
  35.71%, 44.64% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.567; animation-timing-function: cubic-bezier(.6, 0, .8, .7); }
  64.29% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; animation-timing-function: steps(1, end); }
  64.38%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-undo-dot-head {
  0% { offset-path: path('M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13'); offset-distance: 100%; animation-timing-function: ease-in-out; }
  35.71%, 44.64% { offset-path: path('M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13'); offset-distance: 48%; animation-timing-function: cubic-bezier(.6, 0, .8, .7); }
  64.29%, 100% { offset-path: path('M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13'); offset-distance: 100%; }
}
@keyframes la-undo-dot-blot {
  0% { opacity: 0; transform: scale(.24); animation-timing-function: steps(1, end); }
  8.04% { opacity: 1; transform: scale(.24); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.21%, 50% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  73.21% { opacity: 1; transform: scale(.24); animation-timing-function: steps(1, end); }
  73.3%, 100% { opacity: 0; transform: none; }
}
@keyframes la-undo-dot-drops {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  10.71% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.57%, 48.21% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  64.29% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  64.38%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-undo-dot .la-undo-dot__fig, .la-undo-dot .la-undo-dot__line, .la-undo-dot .la-undo-dot__head, .la-undo-dot .la-undo-dot__fx-blot, .la-undo-dot .la-undo-dot__fx-drops { animation: none !important; } }
`

export function UndoDotIcon({ size = 24, animate, className, ...props }: UndoDotIconProps) {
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
      className={`la-undo-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-undo-dot__fig">
        <path className="la-undo-dot__line" pathLength={1} d="M21 17a9 9 0 0 0-15-6.7L3 13" />
        <path className="la-undo-dot__head" d="M3 7v6h6" />
      </g>
      <circle cx="12" cy="17" r="1" />
      <path className="la-undo-dot__fx-blot" fill="currentColor" stroke="none" d="M12 13c1.1 0 1.2 1 2.2 1.1 1.1.1 1.9-.5 2.4.3.5.9-.6 1.4-.6 2.4s1.3 1.4.8 2.300c-.5.9-1.5.1-2.5.500s-1.1 1.7-2.3 1.7-1.2-1.3-2.2-1.7-2 .3-2.5-.600.7-1.3.7-2.3-1.1-1.5-.6-2.4 1.4-.1 2.4-.3c1-.1 1.1-1 2.2-1z" />
      <path className="la-undo-dot__fx-drops" strokeWidth={2.2} d="M5.8 17.300v.01M18.2 19.900v.01M7.7 21.500v.01" />
    </svg>
  )
}

export default UndoDotIcon
