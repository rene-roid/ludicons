import type { SVGProps } from 'react'

export interface AlarmClockOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-alarm-clock-off .la-alarm-clock-off__body { transform-box: view-box; transform-origin: 12px 13px; }
.la-alarm-clock-off .la-alarm-clock-off__bell-l { transform-box: fill-box; transform-origin: center; }
.la-alarm-clock-off .la-alarm-clock-off__bell-r { transform-box: fill-box; transform-origin: center; }
.la-alarm-clock-off:hover .la-alarm-clock-off__body, .la-alarm-clock-off.la-on .la-alarm-clock-off__body { animation: la-alarm-clock-off-rattle .75s ease-in-out both; }
.la-alarm-clock-off:hover .la-alarm-clock-off__bell-l, .la-alarm-clock-off.la-on .la-alarm-clock-off__bell-l { animation: la-alarm-clock-off-bell .75s ease-in-out both; }
.la-alarm-clock-off:hover .la-alarm-clock-off__bell-r, .la-alarm-clock-off.la-on .la-alarm-clock-off__bell-r { animation: la-alarm-clock-off-bell .75s .03s ease-in-out both; }
.la-alarm-clock-off:hover .la-alarm-clock-off__slash, .la-alarm-clock-off.la-on .la-alarm-clock-off__slash { animation: la-alarm-clock-off-draw .22s .3s cubic-bezier(.5,0,.9,.4) both; }
@keyframes la-alarm-clock-off-rattle {
  0%, 100% { transform: none; }
  8%  { transform: translateY(-1px) rotate(-8deg); }
  18% { transform: translateY(-1px) rotate(8deg); }
  28% { transform: translateY(-1px) rotate(-7deg); }
  38% { transform: translateY(-1px) rotate(7deg); }
  52% { transform: translateY(.6px) rotate(0deg); }
  70% { transform: translateY(0) rotate(0deg); }
}
@keyframes la-alarm-clock-off-bell {
  0%, 52%, 100% { transform: none; }
  9%, 27%, 45% { transform: translateY(-1px) rotate(-16deg); }
  18%, 36% { transform: translateY(-.5px) rotate(16deg); }
}
@keyframes la-alarm-clock-off-draw {
  from { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
  to   { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-alarm-clock-off .la-alarm-clock-off__body, .la-alarm-clock-off .la-alarm-clock-off__bell-l, .la-alarm-clock-off .la-alarm-clock-off__bell-r, .la-alarm-clock-off .la-alarm-clock-off__slash { animation: none !important; } }
`

export function AlarmClockOffIcon({ size = 24, animate, className, ...props }: AlarmClockOffIconProps) {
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
      className={`la-alarm-clock-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-alarm-clock-off__body">
        <path d="M6.87 6.87a8 8 0 1 0 11.26 11.26" />
        <path d="M19.9 14.25a8 8 0 0 0-9.15-9.15" />
        <path className="la-alarm-clock-off__bell-l" d="M4 4 2 6" />
        <path className="la-alarm-clock-off__bell-r" d="m22 6-3-3" />
        <path d="M6.26 18.67 4 21" />
      </g>
      <path className="la-alarm-clock-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default AlarmClockOffIcon
