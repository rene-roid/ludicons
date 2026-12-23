import type { SVGProps } from 'react'

export interface AlarmClockMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time taken off: while the clock rings, the minus is wound backwards round the dial like a hand, a turn and a
// half, and comes to rest level again.
const css = `
.la-alarm-clock-minus .la-alarm-clock-minus__body { transform-box: view-box; transform-origin: 12px 13px; }
.la-alarm-clock-minus .la-alarm-clock-minus__bell-l { transform-box: fill-box; transform-origin: center; }
.la-alarm-clock-minus .la-alarm-clock-minus__bell-r { transform-box: fill-box; transform-origin: center; }
.la-alarm-clock-minus .la-alarm-clock-minus__hand { transform-box: view-box; transform-origin: 12px 13px; }
.la-alarm-clock-minus:hover .la-alarm-clock-minus__body, .la-alarm-clock-minus.la-on .la-alarm-clock-minus__body { animation: la-alarm-clock-minus-body 0.9s ease-in-out both; }
.la-alarm-clock-minus:hover .la-alarm-clock-minus__bell-l, .la-alarm-clock-minus.la-on .la-alarm-clock-minus__bell-l { animation: la-alarm-clock-minus-bell-l 0.9s ease-in-out both; }
.la-alarm-clock-minus:hover .la-alarm-clock-minus__bell-r, .la-alarm-clock-minus.la-on .la-alarm-clock-minus__bell-r { animation: la-alarm-clock-minus-bell-l 0.9s .035s ease-in-out both; }
.la-alarm-clock-minus:hover .la-alarm-clock-minus__hand, .la-alarm-clock-minus.la-on .la-alarm-clock-minus__hand { animation: la-alarm-clock-minus-hand 1.05s both; }
@keyframes la-alarm-clock-minus-body {
  0%, 64%, 100% { transform: none; }
  6% { transform: translateY(-1px) rotate(-8deg); }
  14% { transform: translateY(-1px) rotate(8deg); }
  22% { transform: translateY(-1px) rotate(-7deg); }
  30% { transform: translateY(-1px) rotate(7deg); }
  38% { transform: translateY(-.5px) rotate(-6deg); }
  46% { transform: translateY(-.5px) rotate(6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
}
@keyframes la-alarm-clock-minus-bell-l {
  0%, 70%, 100% { transform: none; }
  7%, 21%, 35%, 49% { transform: translateY(-1px) rotate(-16deg); }
  14%, 28%, 42%, 56% { transform: translateY(-.5px) rotate(16deg); }
}
@keyframes la-alarm-clock-minus-hand {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  88% { transform: rotate(-540deg); animation-timing-function: steps(1, end); }
  88.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-alarm-clock-minus .la-alarm-clock-minus__body, .la-alarm-clock-minus .la-alarm-clock-minus__bell-l, .la-alarm-clock-minus .la-alarm-clock-minus__bell-r, .la-alarm-clock-minus .la-alarm-clock-minus__hand { animation: none !important; } }
`

export function AlarmClockMinusIcon({ size = 24, animate, className, ...props }: AlarmClockMinusIconProps) {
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
      className={`la-alarm-clock-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-alarm-clock-minus__body">
        <circle cx="12" cy="13" r="8" />
        <path className="la-alarm-clock-minus__bell-l" d="M5 3 2 6" />
        <path className="la-alarm-clock-minus__bell-r" d="m22 6-3-3" />
        <path d="M6.38 18.7 4 21" />
        <path d="M17.64 18.67 20 21" />
        <path className="la-alarm-clock-minus__hand" d="M9 13h6" />
      </g>
    </svg>
  )
}

export default AlarmClockMinusIcon
