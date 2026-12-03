import { type SVGProps } from 'react'

export interface ArrowBigUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Travels the way it points: it winds up, stretches out of the frame, shoots back in from the opposite edge and squashes as it brakes, wobbling into place.
const css = `
.la-arrow-big-up__arrow { transform-box: fill-box; transform-origin: center; }
.la-arrow-big-up:hover .la-arrow-big-up__arrow, .la-arrow-big-up.la-on .la-arrow-big-up__arrow { animation: la-arrow-big-up-through .9s both; }
@keyframes la-arrow-big-up-through {
  0%     { transform: none; animation-timing-function: ease-in-out; }
  10%    { transform: translateY(1.5px) scaleY(.88); animation-timing-function: cubic-bezier(.55, 0, .85, .35); }
  30%    { transform: translateY(-21px) scaleY(1.25); }
  30.1%  { transform: translateY(21px) scaleY(1.25); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  62%    { transform: translateY(-2px) scaleY(.86) scaleX(1.06); animation-timing-function: ease-in-out; }
  78%    { transform: translateY(0.8px) scaleY(1.04); animation-timing-function: ease-in-out; }
  90%    { transform: translateY(-0.2px); }
  100%   { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-big-up .la-arrow-big-up__arrow { animation: none !important; } }
`

export function ArrowBigUpIcon({ size = 24, animate, className, ...props }: ArrowBigUpIconProps) {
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
      className={`la-arrow-big-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrow-big-up__arrow" d="M9 19a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-6a1 1 0 0 1 1-1h3.293a.707.707 0 0 0 .5-1.207l-7.086-7.086a1 1 0 0 0-1.414 0l-7.086 7.086a.707.707 0 0 0 .5 1.207H8a1 1 0 0 1 1 1z" />
    </svg>
  )
}

export default ArrowBigUpIcon
