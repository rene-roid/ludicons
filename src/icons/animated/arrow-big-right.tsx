import { type SVGProps } from 'react'

export interface ArrowBigRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Travels the way it points: it slides out of the frame, re-enters from the opposite edge and lands with a little overshoot.
const css = `
.la-arrow-big-right:hover .la-arrow-big-right__arrow, .la-arrow-big-right.la-on .la-arrow-big-right__arrow { animation: la-arrow-big-right-through .8s both; }
@keyframes la-arrow-big-right-through {
  0%     { transform: none; animation-timing-function: cubic-bezier(.55, 0, .85, .35); }
  27%    { transform: translateX(21px); }
  27.1%  { transform: translateX(-21px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  76%    { transform: translateX(1.2px); animation-timing-function: ease-in-out; }
  90%    { transform: translateX(-0.3px); }
  100%   { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-big-right .la-arrow-big-right__arrow { animation: none !important; } }
`

export function ArrowBigRightIcon({ size = 24, animate, className, ...props }: ArrowBigRightIconProps) {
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
      className={`la-arrow-big-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrow-big-right__arrow" d="M13.207 19.793a.707.707 0 0 1-1.207-.5V16a1 1 0 0 0-1-1H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h6a1 1 0 0 0 1-1V4.707a.707.707 0 0 1 1.207-.5l6.94 6.94a1.207 1.207 0 0 1 0 1.707z" />
    </svg>
  )
}

export default ArrowBigRightIcon
