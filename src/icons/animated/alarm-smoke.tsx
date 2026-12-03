import type { SVGProps } from 'react'

export interface AlarmSmokeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-alarm-smoke:hover .la-alarm-smoke__s1, .la-alarm-smoke.la-on .la-alarm-smoke__s1 { animation: la-alarm-smoke-rise .9s .08s ease-in-out both; }
.la-alarm-smoke:hover .la-alarm-smoke__s2, .la-alarm-smoke.la-on .la-alarm-smoke__s2 { animation: la-alarm-smoke-rise .9s ease-in-out both; }
.la-alarm-smoke:hover .la-alarm-smoke__s3, .la-alarm-smoke.la-on .la-alarm-smoke__s3 { animation: la-alarm-smoke-rise .9s .16s ease-in-out both; }
.la-alarm-smoke:hover .la-alarm-smoke__light, .la-alarm-smoke.la-on .la-alarm-smoke__light { animation: la-alarm-smoke-flash .5s .5s steps(1, end) both; }
@keyframes la-alarm-smoke-rise {
  from { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  to   { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -2.1; }
}
@keyframes la-alarm-smoke-flash {
  0%, 40%, 80%, 100% { opacity: 1; }
  20%, 60% { opacity: .2; }
}
@media (prefers-reduced-motion: reduce) { .la-alarm-smoke .la-alarm-smoke__s1, .la-alarm-smoke .la-alarm-smoke__s2, .la-alarm-smoke .la-alarm-smoke__s3, .la-alarm-smoke .la-alarm-smoke__light { animation: none !important; } }
`

export function AlarmSmokeIcon({ size = 24, animate, className, ...props }: AlarmSmokeIconProps) {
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
      className={`la-alarm-smoke${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-alarm-smoke__s2" pathLength={1} d="M11 21c0-2.5 2-2.5 2-5" />
      <path className="la-alarm-smoke__s3" pathLength={1} d="M16 21c0-2.5 2-2.5 2-5" />
      <path className="la-alarm-smoke__light" d="m19 8-.8 3a1.25 1.25 0 0 1-1.2 1H7a1.25 1.25 0 0 1-1.2-1L5 8" />
      <path d="M21 3a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a1 1 0 0 1 1-1z" />
      <path className="la-alarm-smoke__s1" pathLength={1} d="M6 21c0-2.5 2-2.5 2-5" />
    </svg>
  )
}

export default AlarmSmokeIcon
