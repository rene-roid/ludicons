import { type SVGProps } from 'react'

export interface ArrowBigLeftDashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Launches off its dash: the arrow squashes down against it, springs away the way it points while the dash kicks back and twangs, and both settle.
const css = `
.la-arrow-big-left-dash__arrow { transform-box: fill-box; transform-origin: center; }
.la-arrow-big-left-dash__dash { transform-box: fill-box; transform-origin: center; }
.la-arrow-big-left-dash:hover .la-arrow-big-left-dash__arrow, .la-arrow-big-left-dash.la-on .la-arrow-big-left-dash__arrow { animation: la-arrow-big-left-dash-launch .9s both; }
.la-arrow-big-left-dash:hover .la-arrow-big-left-dash__dash, .la-arrow-big-left-dash.la-on .la-arrow-big-left-dash__dash { animation: la-arrow-big-left-dash-recoil .9s both; }
@keyframes la-arrow-big-left-dash-launch {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  28%  { transform: translateX(1.3px) scaleX(.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%  { transform: translateX(-1.7px) scaleX(1.05); animation-timing-function: ease-in-out; }
  62%  { transform: translateX(0.8px) scaleX(.96); animation-timing-function: ease-in-out; }
  78%  { transform: translateX(-0.3px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-arrow-big-left-dash-recoil {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  28%  { transform: translateX(0.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%  { transform: translateX(2px) scaleY(1.3); animation-timing-function: ease-in-out; }
  58%  { transform: translateX(-0.6px) scaleY(.9); animation-timing-function: ease-in-out; }
  74%  { transform: translateX(0.2px); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-big-left-dash .la-arrow-big-left-dash__arrow, .la-arrow-big-left-dash .la-arrow-big-left-dash__dash { animation: none !important; } }
`

export function ArrowBigLeftDashIcon({ size = 24, animate, className, ...props }: ArrowBigLeftDashIconProps) {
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
      className={`la-arrow-big-left-dash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrow-big-left-dash__arrow" d="M13 9a1 1 0 0 1-1-1V4.707a.707.707 0 0 0-1.207-.5l-6.94 6.94a1.207 1.207 0 0 0 0 1.707l6.94 6.94a.707.707 0 0 0 1.207-.5V16a1 1 0 0 1 1-1h2a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1z" />
      <path className="la-arrow-big-left-dash__dash" d="M20 9v6" />
    </svg>
  )
}

export default ArrowBigLeftDashIcon
