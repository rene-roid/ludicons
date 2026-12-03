import type { SVGProps } from 'react'

export interface AlarmClockCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-alarm-clock-check .la-alarm-clock-check__body { transform-box: view-box; transform-origin: 12px 13px; }
.la-alarm-clock-check .la-alarm-clock-check__bell-l { transform-box: fill-box; transform-origin: center; }
.la-alarm-clock-check .la-alarm-clock-check__bell-r { transform-box: fill-box; transform-origin: center; }
.la-alarm-clock-check:hover .la-alarm-clock-check__body, .la-alarm-clock-check.la-on .la-alarm-clock-check__body { animation: la-alarm-clock-check-rattle .9s ease-in-out both; }
.la-alarm-clock-check:hover .la-alarm-clock-check__bell-l, .la-alarm-clock-check.la-on .la-alarm-clock-check__bell-l { animation: la-alarm-clock-check-bell .9s ease-in-out both; }
.la-alarm-clock-check:hover .la-alarm-clock-check__bell-r, .la-alarm-clock-check.la-on .la-alarm-clock-check__bell-r { animation: la-alarm-clock-check-bell .9s .035s ease-in-out both; }
@keyframes la-alarm-clock-check-rattle {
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
@keyframes la-alarm-clock-check-bell {
  0%, 70%, 100% { transform: none; }
  7%, 21%, 35%, 49% { transform: translateY(-1px) rotate(-16deg); }
  14%, 28%, 42%, 56% { transform: translateY(-.5px) rotate(16deg); }
}
.la-alarm-clock-check:hover .la-alarm-clock-check__check, .la-alarm-clock-check.la-on .la-alarm-clock-check__check { animation: la-alarm-clock-check-draw .4s .45s ease-out both; }
@keyframes la-alarm-clock-check-draw {
  from { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
  to   { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-alarm-clock-check .la-alarm-clock-check__body, .la-alarm-clock-check .la-alarm-clock-check__bell-l, .la-alarm-clock-check .la-alarm-clock-check__bell-r, .la-alarm-clock-check .la-alarm-clock-check__check { animation: none !important; } }
`

export function AlarmClockCheckIcon({ size = 24, animate, className, ...props }: AlarmClockCheckIconProps) {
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
      className={`la-alarm-clock-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-alarm-clock-check__body">
        <circle cx="12" cy="13" r="8" />
      <path className="la-alarm-clock-check__bell-l" d="M5 3 2 6" />
      <path className="la-alarm-clock-check__bell-r" d="m22 6-3-3" />
      <path d="M6.38 18.7 4 21" />
      <path d="M17.64 18.67 20 21" />
        <path className="la-alarm-clock-check__check" pathLength={1} d="m9 13 2 2 4-4" />
      </g>
    </svg>
  )
}

export default AlarmClockCheckIcon
