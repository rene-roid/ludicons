import { type SVGProps } from 'react'

export interface ArrowUpFromDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Geyser: the jet sinks back into its vent while the vent rumbles and swells, then it erupts, spraying drops to the sides, and its height bobs like a fountain before it settles.
const css = `
.la-arrow-up-from-dot__vent { transform-box: fill-box; transform-origin: 50% 100%; }
.la-arrow-up-from-dot__fx-drop { opacity: 0; }
.la-arrow-up-from-dot:hover .la-arrow-up-from-dot__shaft, .la-arrow-up-from-dot.la-on .la-arrow-up-from-dot__shaft { animation: la-arrow-up-from-dot-jet 1.15s both; }
.la-arrow-up-from-dot:hover .la-arrow-up-from-dot__head, .la-arrow-up-from-dot.la-on .la-arrow-up-from-dot__head { animation: la-arrow-up-from-dot-head 1.15s both; }
.la-arrow-up-from-dot:hover .la-arrow-up-from-dot__vent, .la-arrow-up-from-dot.la-on .la-arrow-up-from-dot__vent { animation: la-arrow-up-from-dot-rumble 1.15s both; }
.la-arrow-up-from-dot:hover .la-arrow-up-from-dot__fx-drop-l, .la-arrow-up-from-dot.la-on .la-arrow-up-from-dot__fx-drop-l { animation: la-arrow-up-from-dot-drop-l .6s .54s ease-out both; }
.la-arrow-up-from-dot:hover .la-arrow-up-from-dot__fx-drop-r, .la-arrow-up-from-dot.la-on .la-arrow-up-from-dot__fx-drop-r { animation: la-arrow-up-from-dot-drop-r .6s .56s ease-out both; }
.la-arrow-up-from-dot:hover .la-arrow-up-from-dot__fx-drop-l2, .la-arrow-up-from-dot.la-on .la-arrow-up-from-dot__fx-drop-l2 { animation: la-arrow-up-from-dot-drop-l2 .55s .6s ease-out both; }
.la-arrow-up-from-dot:hover .la-arrow-up-from-dot__fx-drop-r2, .la-arrow-up-from-dot.la-on .la-arrow-up-from-dot__fx-drop-r2 { animation: la-arrow-up-from-dot-drop-r2 .55s .62s ease-out both; }
@keyframes la-arrow-up-from-dot-jet {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  2% { stroke-dasharray: 1 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  22% { stroke-dasharray: 0.42 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  26% { stroke-dasharray: 0.39 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  30% { stroke-dasharray: 0.43 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  34% { stroke-dasharray: 0.38 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  40% { stroke-dasharray: 0.42 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { stroke-dasharray: 1 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  60% { stroke-dasharray: 0.86 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  70% { stroke-dasharray: 1 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  79% { stroke-dasharray: 0.94 2.1; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  88% { stroke-dasharray: 1 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  90% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-arrow-up-from-dot-head {
  0% { transform: none; animation-timing-function: linear; }
  2% { transform: none; animation-timing-function: ease-in-out; }
  22% { transform: translateY(8.12px); animation-timing-function: ease-in-out; }
  26% { transform: translateY(8.54px); animation-timing-function: ease-in-out; }
  30% { transform: translateY(7.98px); animation-timing-function: ease-in-out; }
  34% { transform: translateY(8.68px); animation-timing-function: ease-in-out; }
  40% { transform: translateY(8.12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: none; animation-timing-function: ease-in-out; }
  60% { transform: translateY(1.96px); animation-timing-function: ease-in-out; }
  70% { transform: none; animation-timing-function: ease-in-out; }
  79% { transform: translateY(0.84px); animation-timing-function: ease-in-out; }
  88% { transform: none; animation-timing-function: linear; }
  90% { transform: none; }
  100% { transform: none; }
}
@keyframes la-arrow-up-from-dot-rumble {
  0%, 20% { transform: none; animation-timing-function: ease-in-out; }
  25% { transform: scale(1.35); }
  29% { transform: scale(.9); }
  33% { transform: scale(1.5); }
  37% { transform: scale(.85); }
  41% { transform: scale(1.8, .55); animation-timing-function: ease-out; }
  50% { transform: scale(.85, 1.2); animation-timing-function: ease-in-out; }
  60% { transform: scale(1.08, .94); }
  70%, 100% { transform: none; }
}
@keyframes la-arrow-up-from-dot-drop-l {
  0% { opacity: 0; transform: none; animation-timing-function: cubic-bezier(.2, .8, .5, 1); }
  6% { opacity: 1; }
  40% { opacity: 1; transform: translate(-3px, -1px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  100% { opacity: 0; transform: translate(-5px, 5px); }
}
@keyframes la-arrow-up-from-dot-drop-r {
  0% { opacity: 0; transform: none; animation-timing-function: cubic-bezier(.2, .8, .5, 1); }
  6% { opacity: 1; }
  40% { opacity: 1; transform: translate(3px, -1px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  100% { opacity: 0; transform: translate(5px, 5px); }
}
@keyframes la-arrow-up-from-dot-drop-l2 {
  0% { opacity: 0; transform: none; animation-timing-function: cubic-bezier(.2, .8, .5, 1); }
  6% { opacity: 1; }
  40% { opacity: 1; transform: translate(-1.5px, -.5px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  100% { opacity: 0; transform: translate(-2.5px, 4px); }
}
@keyframes la-arrow-up-from-dot-drop-r2 {
  0% { opacity: 0; transform: none; animation-timing-function: cubic-bezier(.2, .8, .5, 1); }
  6% { opacity: 1; }
  40% { opacity: 1; transform: translate(1.5px, -.5px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  100% { opacity: 0; transform: translate(2.5px, 4px); }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-up-from-dot .la-arrow-up-from-dot__fx-drop-l, .la-arrow-up-from-dot .la-arrow-up-from-dot__fx-drop-l2, .la-arrow-up-from-dot .la-arrow-up-from-dot__fx-drop-r, .la-arrow-up-from-dot .la-arrow-up-from-dot__fx-drop-r2, .la-arrow-up-from-dot .la-arrow-up-from-dot__head, .la-arrow-up-from-dot .la-arrow-up-from-dot__shaft, .la-arrow-up-from-dot .la-arrow-up-from-dot__vent { animation: none !important; } }
`

export function ArrowUpFromDotIcon({ size = 24, animate, className, ...props }: ArrowUpFromDotIconProps) {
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
      className={`la-arrow-up-from-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-arrow-up-from-dot__fx-drop la-arrow-up-from-dot__fx-drop-l" cx="9" cy="2.4" r=".9" fill="currentColor" stroke="none" />
      <circle className="la-arrow-up-from-dot__fx-drop la-arrow-up-from-dot__fx-drop-r" cx="15" cy="2.4" r=".9" fill="currentColor" stroke="none" />
      <circle className="la-arrow-up-from-dot__fx-drop la-arrow-up-from-dot__fx-drop-l2" cx="10.3" cy="1.4" r=".75" fill="currentColor" stroke="none" />
      <circle className="la-arrow-up-from-dot__fx-drop la-arrow-up-from-dot__fx-drop-r2" cx="13.7" cy="1.4" r=".75" fill="currentColor" stroke="none" />
      <path className="la-arrow-up-from-dot__shaft" pathLength={1} d="M12 16V2" />
      <path className="la-arrow-up-from-dot__head" d="m5 9 7-7 7 7" />
      <circle className="la-arrow-up-from-dot__vent" cx="12" cy="21" r="1" />
    </svg>
  )
}

export default ArrowUpFromDotIcon
