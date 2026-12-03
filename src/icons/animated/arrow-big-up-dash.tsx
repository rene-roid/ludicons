import { type SVGProps } from 'react'

export interface ArrowBigUpDashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Launches off its dash: the arrow crouches against it, springs away the way it points while the dash recoils, and both settle.
const css = `
.la-arrow-big-up-dash:hover .la-arrow-big-up-dash__arrow, .la-arrow-big-up-dash.la-on .la-arrow-big-up-dash__arrow { animation: la-arrow-big-up-dash-launch .8s both; }
.la-arrow-big-up-dash:hover .la-arrow-big-up-dash__dash, .la-arrow-big-up-dash.la-on .la-arrow-big-up-dash__dash { animation: la-arrow-big-up-dash-recoil .8s both; }
@keyframes la-arrow-big-up-dash-launch {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  26%  { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  46%  { transform: translateY(-2.4px); animation-timing-function: ease-in-out; }
  66%  { transform: translateY(0.5px); animation-timing-function: ease-in-out; }
  82%  { transform: translateY(-0.15px); }
  100% { transform: none; }
}
@keyframes la-arrow-big-up-dash-recoil {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  26%  { transform: translateY(0.4px); animation-timing-function: ease-out; }
  40%  { transform: translateY(1.3px); animation-timing-function: ease-in-out; }
  62%  { transform: translateY(-0.3px); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-big-up-dash .la-arrow-big-up-dash__arrow, .la-arrow-big-up-dash .la-arrow-big-up-dash__dash { animation: none !important; } }
`

export function ArrowBigUpDashIcon({ size = 24, animate, className, ...props }: ArrowBigUpDashIconProps) {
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
      className={`la-arrow-big-up-dash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrow-big-up-dash__arrow" d="M14 16a1 1 0 0 0 1-1v-2a1 1 0 0 1 1-1h3.293a.707.707 0 0 0 .5-1.207l-6.939-6.939a1.207 1.207 0 0 0-1.708 0l-6.94 6.94a.707.707 0 0 0 .5 1.206H8a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1z" />
      <path className="la-arrow-big-up-dash__dash" d="M9 20h6" />
    </svg>
  )
}

export default ArrowBigUpDashIcon
