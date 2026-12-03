import { type SVGProps } from 'react'

export interface ArrowBigLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Travels the way it points: it slides out of the frame, re-enters from the opposite edge and lands with a little overshoot.
const css = `
.la-arrow-big-left:hover .la-arrow-big-left__arrow, .la-arrow-big-left.la-on .la-arrow-big-left__arrow { animation: la-arrow-big-left-through .8s both; }
@keyframes la-arrow-big-left-through {
  0%     { transform: none; animation-timing-function: cubic-bezier(.55, 0, .85, .35); }
  27%    { transform: translateX(-21px); }
  27.1%  { transform: translateX(21px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  76%    { transform: translateX(-1.2px); animation-timing-function: ease-in-out; }
  90%    { transform: translateX(0.3px); }
  100%   { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-big-left .la-arrow-big-left__arrow { animation: none !important; } }
`

export function ArrowBigLeftIcon({ size = 24, animate, className, ...props }: ArrowBigLeftIconProps) {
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
      className={`la-arrow-big-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrow-big-left__arrow" d="M10.793 19.793a.707.707 0 0 0 1.207-.5V16a1 1 0 0 1 1-1h6a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-6a1 1 0 0 1-1-1V4.707a.707.707 0 0 0-1.207-.5l-6.94 6.94a1.207 1.207 0 0 0 0 1.707z" />
    </svg>
  )
}

export default ArrowBigLeftIcon
