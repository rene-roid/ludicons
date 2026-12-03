import type { SVGProps } from 'react'

export interface AlarmClockMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-alarm-clock-minus .la-alarm-clock-minus__body { transform-box: view-box; transform-origin: 12px 13px; }
.la-alarm-clock-minus .la-alarm-clock-minus__bell-l { transform-box: fill-box; transform-origin: center; }
.la-alarm-clock-minus .la-alarm-clock-minus__bell-r { transform-box: fill-box; transform-origin: center; }
.la-alarm-clock-minus:hover .la-alarm-clock-minus__body, .la-alarm-clock-minus.la-on .la-alarm-clock-minus__body { animation: la-alarm-clock-minus-rattle .9s ease-in-out both; }
.la-alarm-clock-minus:hover .la-alarm-clock-minus__bell-l, .la-alarm-clock-minus.la-on .la-alarm-clock-minus__bell-l { animation: la-alarm-clock-minus-bell .9s ease-in-out both; }
.la-alarm-clock-minus:hover .la-alarm-clock-minus__bell-r, .la-alarm-clock-minus.la-on .la-alarm-clock-minus__bell-r { animation: la-alarm-clock-minus-bell .9s .035s ease-in-out both; }
@keyframes la-alarm-clock-minus-rattle {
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
@keyframes la-alarm-clock-minus-bell {
  0%, 70%, 100% { transform: none; }
  7%, 21%, 35%, 49% { transform: translateY(-1px) rotate(-16deg); }
  14%, 28%, 42%, 56% { transform: translateY(-.5px) rotate(16deg); }
}
.la-alarm-clock-minus .la-alarm-clock-minus__minus { transform-box: fill-box; transform-origin: center; }
.la-alarm-clock-minus:hover .la-alarm-clock-minus__minus, .la-alarm-clock-minus.la-on .la-alarm-clock-minus__minus { animation: la-alarm-clock-minus-grow .45s .45s cubic-bezier(.34,1.56,.64,1) both; }
@keyframes la-alarm-clock-minus-grow { from { transform: scaleX(0); } to { transform: none; } }
@media (prefers-reduced-motion: reduce) { .la-alarm-clock-minus .la-alarm-clock-minus__body, .la-alarm-clock-minus .la-alarm-clock-minus__bell-l, .la-alarm-clock-minus .la-alarm-clock-minus__bell-r, .la-alarm-clock-minus .la-alarm-clock-minus__minus { animation: none !important; } }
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
        <path className="la-alarm-clock-minus__minus" d="M9 13h6" />
      </g>
    </svg>
  )
}

export default AlarmClockMinusIcon
