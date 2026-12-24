import { useId, type SVGProps } from 'react'

export interface MonitorUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Now sharing: the arrow crouches at the foot of the screen and pushes up, and the light rises behind it until
// the whole screen is lit, the arrow white in it; then the light goes out through the top.
const css = `
.la-monitor-up .la-monitor-up__fx-level, .la-monitor-up .la-monitor-up__fx-dry { transform: translateY(14px); }
.la-monitor-up .la-monitor-up__fx-level, .la-monitor-up .la-monitor-up__fx-dry { opacity: 0; }
.la-monitor-up:hover .la-monitor-up__arrow, .la-monitor-up.la-on .la-monitor-up__arrow { animation: la-monitor-up-arrow .95s both; }
.la-monitor-up:hover .la-monitor-up__fx-level, .la-monitor-up.la-on .la-monitor-up__fx-level, .la-monitor-up:hover .la-monitor-up__fx-dry, .la-monitor-up.la-on .la-monitor-up__fx-dry { animation: la-monitor-up-rise .95s both; }
@keyframes la-monitor-up-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.68% { transform: translateY(1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.11%, 65.26% { transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; }
}
@keyframes la-monitor-up-rise {
  0% { opacity: 0; transform: translateY(14px); animation-timing-function: steps(1, end); }
  13.68% { opacity: 1; transform: translateY(14px); animation-timing-function: cubic-bezier(.35, .2, .3, 1); }
  47.37%, 65.26% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  94.74% { opacity: 1; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  94.84%, 100% { opacity: 0; transform: translateY(14px); }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-up .la-monitor-up__arrow, .la-monitor-up .la-monitor-up__fx-level, .la-monitor-up .la-monitor-up__fx-dry { animation: none !important; } }
`

export function MonitorUpIcon({ size = 24, animate, className, ...props }: MonitorUpIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-monitor-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-monitor-up-glass-${uid}`}>
          <path d="M2 4h20v12H2z" />
        </clipPath>
        <mask id={`la-monitor-up-cut-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-monitor-up__arrow" stroke="#000">
            <path d="m9 10 3-3 3 3" />
            <path d="M12 13V7" />
          </g>
        </mask>
        <mask id={`la-monitor-up-dry-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-monitor-up__fx-dry" fill="#000" stroke="none" d="M0 3h24v14H0z" />
        </mask>
      </defs>
      <g mask={`url(#la-monitor-up-dry-${uid})`}>
        <g className="la-monitor-up__arrow">
          <path d="m9 10 3-3 3 3" />
          <path d="M12 13V7" />
        </g>
      </g>
      <g clipPath={`url(#la-monitor-up-glass-${uid})`}>
        <g mask={`url(#la-monitor-up-cut-${uid})`}>
          <path className="la-monitor-up__fx-level" fill="currentColor" stroke="none" d="M0 3h24v14H0z" />
        </g>
      </g>
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
    </svg>
  )
}

export default MonitorUpIcon
