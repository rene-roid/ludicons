import type { SVGProps } from 'react'

export interface RulerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The ruler swings level, a line is ruled along its edge with each mark jumping out to count it off, and it swings back as the line runs off the end.
const css = `
.la-ruler .la-ruler__ruler { transform-box: view-box; transform-origin: 12px 12px; }
.la-ruler .la-ruler__t1 { transform-box: view-box; transform-origin: 11.2px 3.8px; }
.la-ruler .la-ruler__t2 { transform-box: view-box; transform-origin: 14.2px 6.8px; }
.la-ruler .la-ruler__t3 { transform-box: view-box; transform-origin: 17.2px 9.8px; }
.la-ruler .la-ruler__t4 { transform-box: view-box; transform-origin: 20.2px 12.8px; }
.la-ruler__fx-line { opacity: 0; }
.la-ruler:hover .la-ruler__ruler, .la-ruler.la-on .la-ruler__ruler { animation: la-ruler-ruler 1.25s linear both; }
.la-ruler:hover .la-ruler__t1, .la-ruler.la-on .la-ruler__t1 { animation: la-ruler-t1 1.25s linear both; }
.la-ruler:hover .la-ruler__t2, .la-ruler.la-on .la-ruler__t2 { animation: la-ruler-t2 1.25s linear both; }
.la-ruler:hover .la-ruler__t3, .la-ruler.la-on .la-ruler__t3 { animation: la-ruler-t3 1.25s linear both; }
.la-ruler:hover .la-ruler__t4, .la-ruler.la-on .la-ruler__t4 { animation: la-ruler-t4 1.25s linear both; }
.la-ruler:hover .la-ruler__fx-line, .la-ruler.la-on .la-ruler__fx-line { animation: la-ruler-line 1.25s linear both; }
@keyframes la-ruler-ruler {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  26%, 66% { transform: translateY(2.5px) rotate(-45deg) scale(.93); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  96%, 100% { transform: none; }
}
@keyframes la-ruler-t1 {
  0%, 34% { transform: rotate(-45deg) scaleX(1) rotate(45deg); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  41%, 44% { transform: rotate(-45deg) scaleX(1.6) rotate(45deg); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  58% { transform: rotate(-45deg) scaleX(1) rotate(45deg); }
  100% { transform: none; }
}
@keyframes la-ruler-t2 {
  0%, 40% { transform: rotate(-45deg) scaleX(1) rotate(45deg); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  47%, 50% { transform: rotate(-45deg) scaleX(1.6) rotate(45deg); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  64% { transform: rotate(-45deg) scaleX(1) rotate(45deg); }
  100% { transform: none; }
}
@keyframes la-ruler-t3 {
  0%, 45% { transform: rotate(-45deg) scaleX(1) rotate(45deg); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  52%, 55% { transform: rotate(-45deg) scaleX(1.6) rotate(45deg); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  69% { transform: rotate(-45deg) scaleX(1) rotate(45deg); }
  100% { transform: none; }
}
@keyframes la-ruler-t4 {
  0%, 51% { transform: rotate(-45deg) scaleX(1) rotate(45deg); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  58%, 61% { transform: rotate(-45deg) scaleX(1.6) rotate(45deg); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  75% { transform: rotate(-45deg) scaleX(1) rotate(45deg); }
  100% { transform: none; }
}
@keyframes la-ruler-line {
  0% { opacity: 0; stroke-dasharray: 0.06 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  28% { opacity: 1; stroke-dasharray: 0.06 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  57%, 63% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4,0,.8,.6); }
  78% { opacity: 1; stroke-dasharray: 0.1 3; stroke-dashoffset: -0.94; animation-timing-function: steps(1, end); }
  79%, 100% { opacity: 0; stroke-dasharray: 0.06 3; stroke-dashoffset: -0.94; }
}
@media (prefers-reduced-motion: reduce) { .la-ruler .la-ruler__ruler, .la-ruler .la-ruler__t1, .la-ruler .la-ruler__t2, .la-ruler .la-ruler__t3, .la-ruler .la-ruler__t4, .la-ruler .la-ruler__fx-line { animation: none !important; } }
`

export function RulerIcon({ size = 24, animate, className, ...props }: RulerIconProps) {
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
      className={`la-ruler${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-ruler__ruler">
        <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" />
        <path className="la-ruler__t1" d="m8.5 6.5 2-2" />
        <path className="la-ruler__t2" d="m11.5 9.5 2-2" />
        <path className="la-ruler__t3" d="m14.5 12.5 2-2" />
        <path className="la-ruler__t4" d="m17.5 15.5 2-2" />
      </g>
      <path className="la-ruler__fx-line" pathLength={1} d="M3 5h18" />
    </svg>
  )
}

export default RulerIcon
