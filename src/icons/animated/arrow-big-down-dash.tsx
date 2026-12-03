import { type SVGProps } from 'react'

export interface ArrowBigDownDashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Launches off its dash: the arrow squashes down against it, springs away the way it points while the dash kicks back and twangs, and both settle.
const css = `
.la-arrow-big-down-dash__arrow { transform-box: fill-box; transform-origin: center; }
.la-arrow-big-down-dash__dash { transform-box: fill-box; transform-origin: center; }
.la-arrow-big-down-dash:hover .la-arrow-big-down-dash__arrow, .la-arrow-big-down-dash.la-on .la-arrow-big-down-dash__arrow { animation: la-arrow-big-down-dash-launch .9s both; }
.la-arrow-big-down-dash:hover .la-arrow-big-down-dash__dash, .la-arrow-big-down-dash.la-on .la-arrow-big-down-dash__dash { animation: la-arrow-big-down-dash-recoil .9s both; }
@keyframes la-arrow-big-down-dash-launch {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  28%  { transform: translateY(-1.3px) scaleY(.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%  { transform: translateY(1.7px) scaleY(1.05); animation-timing-function: ease-in-out; }
  62%  { transform: translateY(-0.8px) scaleY(.96); animation-timing-function: ease-in-out; }
  78%  { transform: translateY(0.3px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-arrow-big-down-dash-recoil {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  28%  { transform: translateY(-0.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%  { transform: translateY(-2px) scaleX(1.3); animation-timing-function: ease-in-out; }
  58%  { transform: translateY(0.6px) scaleX(.9); animation-timing-function: ease-in-out; }
  74%  { transform: translateY(-0.2px); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-big-down-dash .la-arrow-big-down-dash__arrow, .la-arrow-big-down-dash .la-arrow-big-down-dash__dash { animation: none !important; } }
`

export function ArrowBigDownDashIcon({ size = 24, animate, className, ...props }: ArrowBigDownDashIconProps) {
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
      className={`la-arrow-big-down-dash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrow-big-down-dash__arrow" d="M14 8a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1h3.293a.707.707 0 0 1 .5 1.207l-6.939 6.939a1.207 1.207 0 0 1-1.708 0l-6.94-6.94a.707.707 0 0 1 .5-1.206H8a1 1 0 0 0 1-1V9a1 1 0 0 1 1-1z" />
      <path className="la-arrow-big-down-dash__dash" d="M9 4h6" />
    </svg>
  )
}

export default ArrowBigDownDashIcon
