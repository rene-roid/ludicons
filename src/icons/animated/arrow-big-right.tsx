import { type SVGProps } from 'react'

export interface ArrowBigRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Travels the way it points: it winds up, stretches out of the frame, shoots back in from the opposite edge and squashes as it brakes, wobbling into place.
const css = `
.la-arrow-big-right__arrow { transform-box: fill-box; transform-origin: center; }
.la-arrow-big-right:hover .la-arrow-big-right__arrow, .la-arrow-big-right.la-on .la-arrow-big-right__arrow { animation: la-arrow-big-right-through .9s both; }
@keyframes la-arrow-big-right-through {
  0%     { transform: none; animation-timing-function: ease-in-out; }
  10%    { transform: translateX(-1.5px) scaleX(.88); animation-timing-function: cubic-bezier(.55, 0, .85, .35); }
  30%    { transform: translateX(21px) scaleX(1.25); }
  30.1%  { transform: translateX(-21px) scaleX(1.25); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  62%    { transform: translateX(2px) scaleX(.86) scaleY(1.06); animation-timing-function: ease-in-out; }
  78%    { transform: translateX(-0.8px) scaleX(1.04); animation-timing-function: ease-in-out; }
  90%    { transform: translateX(0.2px); }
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
