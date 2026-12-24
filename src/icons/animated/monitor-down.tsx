import { type SVGProps, useId } from 'react'

export interface MonitorDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Downloading: the arrow dives into the floor of the screen and the ink splashes up, a second one and a third come down after it, and
// with each of them the screen fills up further, until it is solid black and the last one stands in it in white: complete. Then it drains.
// The arrow is drawn twice, in ink over the empty part of the screen and cut out of the full part, with the level as the mask.
const css = `
.la-monitor-down .la-monitor-down__fx-level { opacity: 0; }
.la-monitor-down:hover .la-monitor-down__fx-level, .la-monitor-down.la-on .la-monitor-down__fx-level { animation: la-monitor-down-level 1.3s both; }
.la-monitor-down:hover .la-monitor-down__arrow, .la-monitor-down.la-on .la-monitor-down__arrow { animation: la-monitor-down-arrow 1.3s both; }
.la-monitor-down:hover .la-monitor-down__knock, .la-monitor-down.la-on .la-monitor-down__knock { animation: la-monitor-down-knock 1.3s both; }
@keyframes la-monitor-down-level {
  0%, 14.23% { opacity: 1; transform: translateY(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.92%, 30.38% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.69%, 45.38% { opacity: 1; transform: translateY(-9.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.31%, 77.69% { opacity: 1; transform: translateY(-14px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  94.62%, 100% { opacity: 1; transform: translateY(0); }
}
@keyframes la-monitor-down-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.92% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.15% { transform: translateY(11px); animation-timing-function: steps(1, end); }
  17.69% { transform: translateY(-11px); animation-timing-function: linear; }
  31.92% { transform: translateY(11px); animation-timing-function: steps(1, end); }
  32.69% { transform: translateY(-11px); animation-timing-function: linear; }
  46.92% { transform: translateY(11px); animation-timing-function: steps(1, end); }
  48.46% { transform: translateY(-11px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.08%, 100% { transform: none; }
}
@keyframes la-monitor-down-knock {
  0%, 14.54% { transform: none; animation-timing-function: steps(1, end); }
  14.62% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.15%, 30.69% { transform: none; animation-timing-function: steps(1, end); }
  30.77% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.31%, 46.08% { transform: none; animation-timing-function: steps(1, end); }
  46.15% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.69%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-down .la-monitor-down__fx-level, .la-monitor-down .la-monitor-down__arrow, .la-monitor-down .la-monitor-down__knock { animation: none !important; } }
`

export function MonitorDownIcon({ size = 24, animate, className, ...props }: MonitorDownIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const screenId = `la-monitor-down-screen-${uid}`
  const dryId = `la-monitor-down-dry-${uid}`
  const fullId = `la-monitor-down-full-${uid}`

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
      className={`la-monitor-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={screenId}>
          <rect x="2" y="3" width="20" height="14" rx="2" />
        </clipPath>
        <mask id={dryId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <rect className="la-monitor-down__fx-level" x="2" y="17" width="20" height="16" fill="black" stroke="none" />
        </mask>
        <mask id={fullId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-monitor-down__arrow" d="M12 13V7M15 10l-3 3-3-3" stroke="black" />
        </mask>
      </defs>
      <g className="la-monitor-down__knock">
        <g clipPath={`url(#${screenId})`}>
          <g mask={`url(#${dryId})`}>
            <g className="la-monitor-down__arrow">
              <path d="M12 13V7" />
              <path d="m15 10-3 3-3-3" />
            </g>
          </g>
          <g mask={`url(#${fullId})`}>
            <rect className="la-monitor-down__fx-level" x="2" y="17" width="20" height="16" fill="currentColor" stroke="none" />
          </g>
        </g>
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <path d="M12 17v4" />
        <path d="M8 21h8" />
      </g>
    </svg>
  )
}

export default MonitorDownIcon
