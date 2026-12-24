import type { SVGProps } from 'react'

export interface RedoDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spill it again: the arrow is drawn back over its arc, let go, and as it lands on the other side the dot goes
// splat, a big blot with splashes, just like before it was undone; it stays for a beat and then the ink runs back
// together into a tidy little dot. The other half of undo-dot.
const css = `
.la-redo-dot .la-redo-dot__head { transform-box: view-box; transform-origin: 0 0; offset-anchor: 21px 13px; offset-rotate: auto -41.987deg; }
.la-redo-dot .la-redo-dot__fx-blot { transform-box: view-box; transform-origin: 12px 17px; }
.la-redo-dot .la-redo-dot__fx-drops { transform-box: view-box; transform-origin: 12px 17px; }
.la-redo-dot .la-redo-dot__fx-blot, .la-redo-dot .la-redo-dot__fx-drops { opacity: 0; }
.la-redo-dot:hover .la-redo-dot__fig, .la-redo-dot.la-on .la-redo-dot__fig { animation: la-redo-dot-fig 1.18s both; }
.la-redo-dot:hover .la-redo-dot__line, .la-redo-dot.la-on .la-redo-dot__line { animation: la-redo-dot-line 1.18s both; }
.la-redo-dot:hover .la-redo-dot__head, .la-redo-dot.la-on .la-redo-dot__head { animation: la-redo-dot-head 1.18s both; }
.la-redo-dot:hover .la-redo-dot__fx-blot, .la-redo-dot.la-on .la-redo-dot__fx-blot { animation: la-redo-dot-show-blot 1.18s both; }
.la-redo-dot:hover .la-redo-dot__fx-drops, .la-redo-dot.la-on .la-redo-dot__fx-drops { animation: la-redo-dot-show-drops 1.18s both; }
@keyframes la-redo-dot-fig {
  0% { transform: none; animation-timing-function: linear; }
  59.322% { transform: none; animation-timing-function: ease-out; }
  66.102% { transform: translate(1px, 1px); animation-timing-function: ease-in-out; }
  84.746%, 100% { transform: none; }
}
@keyframes la-redo-dot-line {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; animation-timing-function: ease-in-out; }
  32.203% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.567; animation-timing-function: linear; }
  40.678% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.567; animation-timing-function: cubic-bezier(.6, 0, .8, .7); }
  60.169% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.047; animation-timing-function: steps(1, end); }
  60.254%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-redo-dot-head {
  0% { offset-path: path('M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7'); offset-distance: 100%; animation-timing-function: ease-in-out; }
  32.203% { offset-path: path('M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7'); offset-distance: 48%; animation-timing-function: linear; }
  40.678% { offset-path: path('M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7'); offset-distance: 48%; animation-timing-function: cubic-bezier(.6, 0, .8, .7); }
  60.169%, 100% { offset-path: path('M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7'); offset-distance: 100%; }
}
@keyframes la-redo-dot-show-blot {
  0% { opacity: 0; transform: scale(.24); animation-timing-function: steps(1, end); }
  54.237% { opacity: 1; transform: scale(.24); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.949% { opacity: 1; transform: none; animation-timing-function: linear; }
  80.508% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  95.763% { opacity: 1; transform: scale(.24); animation-timing-function: steps(1, end); }
  95.847%, 100% { opacity: 0; transform: none; }
}
@keyframes la-redo-dot-show-drops {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  56.78% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70.339% { opacity: 1; transform: none; animation-timing-function: linear; }
  79.661% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  89.831% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  89.915%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-redo-dot .la-redo-dot__fig, .la-redo-dot .la-redo-dot__line, .la-redo-dot .la-redo-dot__head, .la-redo-dot .la-redo-dot__fx-blot, .la-redo-dot .la-redo-dot__fx-drops { animation: none !important; } }
`

export function RedoDotIcon({ size = 24, animate, className, ...props }: RedoDotIconProps) {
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
      className={`la-redo-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="17" r="1" />
      <g className="la-redo-dot__fig">
        <path className="la-redo-dot__head" d="M21 7v6h-6" />
        <path className="la-redo-dot__line" pathLength={1} d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7" />
      </g>
      <path className="la-redo-dot__fx-blot" fill="currentColor" stroke="none" d="M12 13c1.1 0 1.2 1 2.2 1.1 1.1.1 1.9-.5 2.4.3.5.9-.6 1.4-.6 2.4s1.3 1.4.8 2.3c-.5.9-1.5.1-2.5.5s-1.1 1.7-2.3 1.7-1.2-1.3-2.2-1.7-2 .3-2.5-.6.7-1.3.7-2.3-1.1-1.5-.6-2.4 1.4-.1 2.4-.3c1-.1 1.1-1 2.2-1z" />
      <path className="la-redo-dot__fx-drops" strokeWidth={2.2} d="M5.8 21.5v.01M18.2 17.3v.01M16.3 21.5v.01" />
    </svg>
  )
}

export default RedoDotIcon
