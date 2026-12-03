import { type SVGProps } from 'react'

export interface ArrowBigRightDashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Launches off its dash: the arrow crouches against it, springs away the way it points while the dash recoils, and both settle.
const css = `
.la-arrow-big-right-dash:hover .la-arrow-big-right-dash__arrow, .la-arrow-big-right-dash.la-on .la-arrow-big-right-dash__arrow { animation: la-arrow-big-right-dash-launch .8s both; }
.la-arrow-big-right-dash:hover .la-arrow-big-right-dash__dash, .la-arrow-big-right-dash.la-on .la-arrow-big-right-dash__dash { animation: la-arrow-big-right-dash-recoil .8s both; }
@keyframes la-arrow-big-right-dash-launch {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  26%  { transform: translateX(-1px); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  46%  { transform: translateX(2.4px); animation-timing-function: ease-in-out; }
  66%  { transform: translateX(-0.5px); animation-timing-function: ease-in-out; }
  82%  { transform: translateX(0.15px); }
  100% { transform: none; }
}
@keyframes la-arrow-big-right-dash-recoil {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  26%  { transform: translateX(-0.4px); animation-timing-function: ease-out; }
  40%  { transform: translateX(-1.3px); animation-timing-function: ease-in-out; }
  62%  { transform: translateX(0.3px); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-big-right-dash .la-arrow-big-right-dash__arrow, .la-arrow-big-right-dash .la-arrow-big-right-dash__dash { animation: none !important; } }
`

export function ArrowBigRightDashIcon({ size = 24, animate, className, ...props }: ArrowBigRightDashIconProps) {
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
      className={`la-arrow-big-right-dash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrow-big-right-dash__arrow" d="M11 9a1 1 0 0 0 1-1V4.707a.707.707 0 0 1 1.207-.5l6.94 6.94a1.207 1.207 0 0 1 0 1.707l-6.94 6.94a.707.707 0 0 1-1.207-.5V16a1 1 0 0 0-1-1H9a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z" />
      <path className="la-arrow-big-right-dash__dash" d="M4 9v6" />
    </svg>
  )
}

export default ArrowBigRightDashIcon
