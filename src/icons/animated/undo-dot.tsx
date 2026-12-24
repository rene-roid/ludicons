import { type SVGProps } from 'react'

export interface UndoDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Take it back: the arrow is drawn back over its arc, let go, and leaps over the dot, which swells as the arrow
// passes and settles again. The other half of redo-dot.
const css = `
.la-undo-dot .la-undo-dot__head { transform-box: view-box; transform-origin: 0 0; offset-anchor: 3px 13px; offset-rotate: auto -138.013deg; }
.la-undo-dot .la-undo-dot__dot { transform-box: view-box; transform-origin: 12px 17px; }
.la-undo-dot:hover .la-undo-dot__fig, .la-undo-dot.la-on .la-undo-dot__fig { animation: la-undo-dot-fig 0.9s both; }
.la-undo-dot:hover .la-undo-dot__line, .la-undo-dot.la-on .la-undo-dot__line { animation: la-undo-dot-line 0.9s both; }
.la-undo-dot:hover .la-undo-dot__head, .la-undo-dot.la-on .la-undo-dot__head { animation: la-undo-dot-head 0.9s both; }
.la-undo-dot:hover .la-undo-dot__dot, .la-undo-dot.la-on .la-undo-dot__dot { animation: la-undo-dot-dot 0.9s both; }
@keyframes la-undo-dot-fig {
  0%, 47.78% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  58.89% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.56%, 100% { transform: none; }
}
@keyframes la-undo-dot-line {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26.67%, 31.11% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.567; animation-timing-function: cubic-bezier(.6, 0, .7, .8); }
  50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  62.22%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-undo-dot-head {
  0% { offset-path: path('M21 17a9 9 0 0 0-15-6.7L3 13'); offset-distance: 100%; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26.67%, 31.11% { offset-path: path('M21 17a9 9 0 0 0-15-6.7L3 13'); offset-distance: 48%; animation-timing-function: cubic-bezier(.6, 0, .7, .8); }
  50%, 100% { offset-path: path('M21 17a9 9 0 0 0-15-6.7L3 13'); offset-distance: 100%; }
}
@keyframes la-undo-dot-dot {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67%, 32.22% { transform: scale(.8); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  50% { transform: scale(1.75); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-undo-dot .la-undo-dot__fig, .la-undo-dot .la-undo-dot__line, .la-undo-dot .la-undo-dot__head, .la-undo-dot .la-undo-dot__dot { animation: none !important; } }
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
      <circle className="la-undo-dot__dot" cx="12" cy="17" r="1" />
      <g className="la-undo-dot__fig">
        <path className="la-undo-dot__head" d="M3 7v6h6" />
        <path className="la-undo-dot__line" pathLength={1} d="M21 17a9 9 0 0 0-15-6.7L3 13" />
      </g>
    </svg>
  )
}

export default UndoDotIcon
