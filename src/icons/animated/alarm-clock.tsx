import type { SVGProps } from 'react'

export interface AlarmClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-alarm-clock .la-alarm-clock__body { transform-box: view-box; transform-origin: 12px 13px; }
.la-alarm-clock .la-alarm-clock__bell-l { transform-box: fill-box; transform-origin: center; }
.la-alarm-clock .la-alarm-clock__bell-r { transform-box: fill-box; transform-origin: center; }
.la-alarm-clock:hover .la-alarm-clock__body, .la-alarm-clock.la-on .la-alarm-clock__body { animation: la-alarm-clock-rattle .9s ease-in-out both; }
.la-alarm-clock:hover .la-alarm-clock__bell-l, .la-alarm-clock.la-on .la-alarm-clock__bell-l { animation: la-alarm-clock-bell .9s ease-in-out both; }
.la-alarm-clock:hover .la-alarm-clock__bell-r, .la-alarm-clock.la-on .la-alarm-clock__bell-r { animation: la-alarm-clock-bell .9s .035s ease-in-out both; }
@keyframes la-alarm-clock-rattle {
  0%, 82%, 100% { transform: none; }
  6%  { transform: translateY(-1px) rotate(-8deg); }
  14% { transform: translateY(-1px) rotate(8deg); }
  22% { transform: translateY(-1px) rotate(-7deg); }
  30% { transform: translateY(-1px) rotate(7deg); }
  38% { transform: translateY(-.5px) rotate(-5deg); }
  46% { transform: translateY(-.5px) rotate(5deg); }
  54% { transform: rotate(-3deg); }
  62% { transform: rotate(3deg); }
  72% { transform: rotate(-1deg); }
}
@keyframes la-alarm-clock-bell {
  0%, 70%, 100% { transform: none; }
  7%, 21%, 35%, 49% { transform: translateY(-1px) rotate(-16deg); }
  14%, 28%, 42%, 56% { transform: translateY(-.5px) rotate(16deg); }
}
.la-alarm-clock .la-alarm-clock__hands { transform-box: view-box; transform-origin: 12px 13px; }
.la-alarm-clock:hover .la-alarm-clock__hands, .la-alarm-clock.la-on .la-alarm-clock__hands { animation: la-alarm-clock-spin .9s cubic-bezier(.6,0,.3,1) both; }
@keyframes la-alarm-clock-spin { from { transform: rotate(-360deg); } to { transform: none; } }
@media (prefers-reduced-motion: reduce) { .la-alarm-clock .la-alarm-clock__body, .la-alarm-clock .la-alarm-clock__bell-l, .la-alarm-clock .la-alarm-clock__bell-r, .la-alarm-clock .la-alarm-clock__hands { animation: none !important; } }
`

export function AlarmClockIcon({ size = 24, animate, className, ...props }: AlarmClockIconProps) {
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
      className={`la-alarm-clock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-alarm-clock__body">
        <circle cx="12" cy="13" r="8" />
        <path className="la-alarm-clock__hands" d="M12 9v4l2 2" />
      <path className="la-alarm-clock__bell-l" d="M5 3 2 6" />
      <path className="la-alarm-clock__bell-r" d="m22 6-3-3" />
      <path d="M6.38 18.7 4 21" />
      <path d="M17.64 18.67 20 21" />
      </g>
    </svg>
  )
}

export default AlarmClockIcon
