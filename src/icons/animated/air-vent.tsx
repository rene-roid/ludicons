import type { SVGProps } from 'react'

export interface AirVentIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-air-vent .la-air-vent__vent { transform-box: view-box; transform-origin: 12px 7.5px; }
.la-air-vent:hover .la-air-vent__vent, .la-air-vent.la-on .la-air-vent__vent { animation: la-air-vent-hum .9s ease-in-out both; }
.la-air-vent:hover .la-air-vent__air-a, .la-air-vent.la-on .la-air-vent__air-a { animation: la-air-vent-out 1s .05s ease-in-out both; }
.la-air-vent:hover .la-air-vent__air-b, .la-air-vent.la-on .la-air-vent__air-b { animation: la-air-vent-out 1s .2s ease-in-out both; }
@keyframes la-air-vent-out {
  from { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  to   { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 2.1; }
}
@keyframes la-air-vent-hum {
  0%, 60%, 100% { transform: none; }
  15%, 45% { transform: scaleY(1.04); }
  30% { transform: scaleY(.97); }
}
@media (prefers-reduced-motion: reduce) { .la-air-vent .la-air-vent__air-a, .la-air-vent .la-air-vent__air-b, .la-air-vent .la-air-vent__vent { animation: none !important; } }
`

export function AirVentIcon({ size = 24, animate, className, ...props }: AirVentIconProps) {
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
      className={`la-air-vent${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-air-vent__vent">
        <path d="M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
        <path d="M6 8h12" />
      </g>
      <path className="la-air-vent__air-a" pathLength={1} d="M18 17.5a2.5 2.5 0 1 1-4 2.03V12" />
      <path className="la-air-vent__air-b" pathLength={1} d="M6.6 15.572A2 2 0 1 0 10 17v-5" />
    </svg>
  )
}

export default AirVentIcon
