import { useId } from 'react'
import type { SVGProps } from 'react'

export interface MopSparklesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Mopped till it shines: the sparkles go out as a drop splats into a puddle, the mop swings over, scrubs and soaks
// it up like mop, and on the clean spot, then all around, the sparkles flash back on one after another.
const css = `
.la-mop-sparkles .la-mop-sparkles__fx-drop, .la-mop-sparkles .la-mop-sparkles__fx-spill, .la-mop-sparkles .la-mop-sparkles__fx-wet { opacity: 0; }
.la-mop-sparkles .la-mop-sparkles__mop { transform-box: view-box; transform-origin: 8px 18px; }
.la-mop-sparkles .la-mop-sparkles__fx-spill { transform-box: view-box; transform-origin: 18.6px 21.6px; }
.la-mop-sparkles .la-mop-sparkles__fx-drop { transform-box: view-box; transform-origin: 19.6px 11px; }
.la-mop-sparkles .la-mop-sparkles__fx-wet { transform-box: view-box; transform-origin: 12px 20px; }
.la-mop-sparkles .la-mop-sparkles__spark-1 { transform-box: fill-box; transform-origin: center; }
.la-mop-sparkles .la-mop-sparkles__spark-2 { transform-box: fill-box; transform-origin: center; }
.la-mop-sparkles .la-mop-sparkles__spark-3 { transform-box: fill-box; transform-origin: center; }
.la-mop-sparkles:hover .la-mop-sparkles__fx-drop, .la-mop-sparkles.la-on .la-mop-sparkles__fx-drop { animation: la-mop-sparkles-drop 1.25s both; }
.la-mop-sparkles:hover .la-mop-sparkles__fx-spill, .la-mop-sparkles.la-on .la-mop-sparkles__fx-spill { animation: la-mop-sparkles-spill 1.25s both; }
.la-mop-sparkles:hover .la-mop-sparkles__mop, .la-mop-sparkles.la-on .la-mop-sparkles__mop { animation: la-mop-sparkles-mop 1.25s both; }
.la-mop-sparkles:hover .la-mop-sparkles__handle, .la-mop-sparkles.la-on .la-mop-sparkles__handle { animation: la-mop-sparkles-handle 1.25s both; }
.la-mop-sparkles:hover .la-mop-sparkles__fx-wet, .la-mop-sparkles.la-on .la-mop-sparkles__fx-wet { animation: la-mop-sparkles-wet 1.25s both; }
.la-mop-sparkles:hover .la-mop-sparkles__spark-1, .la-mop-sparkles.la-on .la-mop-sparkles__spark-1 { animation: la-mop-sparkles-spark-1 1.25s both; }
.la-mop-sparkles:hover .la-mop-sparkles__spark-2, .la-mop-sparkles.la-on .la-mop-sparkles__spark-2 { animation: la-mop-sparkles-spark-2 1.25s both; }
.la-mop-sparkles:hover .la-mop-sparkles__spark-3, .la-mop-sparkles.la-on .la-mop-sparkles__spark-3 { animation: la-mop-sparkles-spark-3 1.25s both; }
@keyframes la-mop-sparkles-drop {
  0% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { opacity: 1; transform: translateY(9px); animation-timing-function: steps(1, end); }
  20.1% { opacity: 0; transform: translateY(9px); }
  100% { opacity: 0; transform: translateY(9px); }
}
@keyframes la-mop-sparkles-spill {
  0% { opacity: 0; transform: scale(.3, .6); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: scale(.3, .6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { opacity: 1; transform: none; }
  32% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41% { opacity: 1; transform: scale(.2, .5); animation-timing-function: steps(1, end); }
  41.1% { opacity: 0; transform: scale(.2, .5); }
  100% { opacity: 0; transform: scale(.2, .5); }
}
@keyframes la-mop-sparkles-mop {
  0% { transform: translate(0px, 0px) rotate(0deg); }
  23% { transform: translate(0px, 0px) rotate(0deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  41% { transform: translate(6.6px, -0.4px) rotate(-16deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  50% { transform: translate(3.6px, -0.2px) rotate(-9deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  60% { transform: translate(6.6px, -0.4px) rotate(-16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { transform: translate(0px, 0px) rotate(0deg); }
  100% { transform: translate(0px, 0px) rotate(0deg); }
}
@keyframes la-mop-sparkles-handle {
  0% { stroke-dasharray: 1.05 2; }
  23% { stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  41% { stroke-dasharray: .66 2; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  50% { stroke-dasharray: .8 2; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  60% { stroke-dasharray: .66 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { stroke-dasharray: 1.05 2; }
  100% { stroke-dasharray: 1.05 2; }
}
@keyframes la-mop-sparkles-wet {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  36% { opacity: 1; transform: scale(.1); animation-timing-function: ease-out; }
  48% { opacity: 1; transform: scale(1); }
  78% { opacity: 1; transform: scale(1); animation-timing-function: ease-in; }
  94% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  95% { opacity: 0; transform: scale(0); }
  100% { opacity: 0; transform: scale(0); }
}
@keyframes la-mop-sparkles-spark-1 {
  0% { opacity: 1; transform: none; animation-timing-function: ease-in; }
  6% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  6.1% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  64% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73% { opacity: 1; transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-mop-sparkles-spark-2 {
  0% { opacity: 1; transform: none; animation-timing-function: ease-in; }
  9% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  9.1% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  72% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  81% { opacity: 1; transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-mop-sparkles-spark-3 {
  0% { opacity: 1; transform: none; animation-timing-function: ease-in; }
  12% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  12.1% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89% { opacity: 1; transform: scale(1.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-mop-sparkles .la-mop-sparkles__fx-drop, .la-mop-sparkles .la-mop-sparkles__fx-spill, .la-mop-sparkles .la-mop-sparkles__mop, .la-mop-sparkles .la-mop-sparkles__handle, .la-mop-sparkles .la-mop-sparkles__fx-wet, .la-mop-sparkles .la-mop-sparkles__spark-1, .la-mop-sparkles .la-mop-sparkles__spark-2, .la-mop-sparkles .la-mop-sparkles__spark-3 { animation: none !important; } }
`

export function MopSparklesIcon({ size = 24, animate, className, ...props }: MopSparklesIconProps) {
  const id = `la-mop-sparkles-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-mop-sparkles${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-strands`}><path d="M10 22c2.761 0 5-1.79 5-4-4.42 0-4.08-5-8.5-5a1 1 0 1 0 0 9z" /></clipPath>
      </defs>
      <path className="la-mop-sparkles__fx-drop" fill="currentColor" strokeWidth={1} d="M19.6 8.6c1 1.3 1.6 2.1 1.6 3a1.6 1.6 0 0 1-3.2 0c0-.9.6-1.7 1.6-3z" />
      <path className="la-mop-sparkles__fx-spill" fill="currentColor" stroke="none" d="M17.4 22.9c-1.3 0-1.4-1.6-.1-1.7.6-.1.5-1.3 1.7-1.3s1 .8 1.8.8c1 0 .8-.5 1.7-.4 1.1.1 1.3 2.6-.1 2.6z" />
      <g className="la-mop-sparkles__mop">
        <g clipPath={`url(#${id}-strands)`}><circle className="la-mop-sparkles__fx-wet" cx="8" cy="17.5" r="9" fill="currentColor" stroke="none" /></g>
        <path d="M10 22a3 3 0 0 1-3-3" />
        <path d="M10 22c2.761 0 5-1.79 5-4-4.42 0-4.08-5-8.5-5a4.501 4.501 0 0 0 0 9z" />
        <path className="la-mop-sparkles__handle" pathLength={1} d="M12.5 11.5 22 2" />
        <path d="m6.98 13.02 2.665-2.664a1.21 1.21 0 0 1 1.71 0l2.29 2.288a1.21 1.21 0 0 1 0 1.712l-2.088 2.087" />
      </g>
      <g className="la-mop-sparkles__spark-1">
        <path d="M20 13v4" />
        <path d="M22 15h-4" />
      </g>
      <g className="la-mop-sparkles__spark-3">
        <path d="M4 5v4" />
        <path d="M6 7H2" />
      </g>
      <g className="la-mop-sparkles__spark-2">
        <path d="M10 3H8" />
        <path d="M9 2v2" />
      </g>
    </svg>
  )
}

export default MopSparklesIcon
