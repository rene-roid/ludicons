import type { SVGProps } from 'react'

export interface AlarmClockPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-alarm-clock-plus .la-alarm-clock-plus__body { transform-box: view-box; transform-origin: 12px 13px; }
.la-alarm-clock-plus .la-alarm-clock-plus__bell-l { transform-box: fill-box; transform-origin: center; }
.la-alarm-clock-plus .la-alarm-clock-plus__bell-r { transform-box: fill-box; transform-origin: center; }
.la-alarm-clock-plus:hover .la-alarm-clock-plus__body, .la-alarm-clock-plus.la-on .la-alarm-clock-plus__body { animation: la-alarm-clock-plus-rattle .9s ease-in-out both; }
.la-alarm-clock-plus:hover .la-alarm-clock-plus__bell-l, .la-alarm-clock-plus.la-on .la-alarm-clock-plus__bell-l { animation: la-alarm-clock-plus-bell .9s ease-in-out both; }
.la-alarm-clock-plus:hover .la-alarm-clock-plus__bell-r, .la-alarm-clock-plus.la-on .la-alarm-clock-plus__bell-r { animation: la-alarm-clock-plus-bell .9s .035s ease-in-out both; }
@keyframes la-alarm-clock-plus-rattle {
  0%, 64%, 100% { transform: none; }
  6%  { transform: translateY(-1px) rotate(-8deg); }
  14% { transform: translateY(-1px) rotate(8deg); }
  22% { transform: translateY(-1px) rotate(-7deg); }
  30% { transform: translateY(-1px) rotate(7deg); }
  38% { transform: translateY(-.5px) rotate(-6deg); }
  46% { transform: translateY(-.5px) rotate(6deg); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
}
@keyframes la-alarm-clock-plus-bell {
  0%, 70%, 100% { transform: none; }
  7%, 21%, 35%, 49% { transform: translateY(-1px) rotate(-16deg); }
  14%, 28%, 42%, 56% { transform: translateY(-.5px) rotate(16deg); }
}
.la-alarm-clock-plus .la-alarm-clock-plus__plus { transform-box: view-box; transform-origin: 12px 13px; }
.la-alarm-clock-plus:hover .la-alarm-clock-plus__plus, .la-alarm-clock-plus.la-on .la-alarm-clock-plus__plus { animation: la-alarm-clock-plus-turn .5s .45s ease-in-out both; }
@keyframes la-alarm-clock-plus-turn {
  0% { transform: none; }
  28% { transform: rotate(-12deg) scale(.72); }
  62% { transform: rotate(8deg) scale(1.09); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-alarm-clock-plus .la-alarm-clock-plus__body, .la-alarm-clock-plus .la-alarm-clock-plus__bell-l, .la-alarm-clock-plus .la-alarm-clock-plus__bell-r, .la-alarm-clock-plus .la-alarm-clock-plus__plus { animation: none !important; } }
`

export function AlarmClockPlusIcon({ size = 24, animate, className, ...props }: AlarmClockPlusIconProps) {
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
      className={`la-alarm-clock-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-alarm-clock-plus__body">
        <circle cx="12" cy="13" r="8" />
      <path className="la-alarm-clock-plus__bell-l" d="M5 3 2 6" />
      <path className="la-alarm-clock-plus__bell-r" d="m22 6-3-3" />
      <path d="M6.38 18.7 4 21" />
      <path d="M17.64 18.67 20 21" />
        <g className="la-alarm-clock-plus__plus">
          <path d="M12 10v6" />
          <path d="M9 13h6" />
        </g>
      </g>
    </svg>
  )
}

export default AlarmClockPlusIcon
