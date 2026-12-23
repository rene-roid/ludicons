import { type SVGProps, useId } from 'react'

export interface EvChargerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Charging up: the charger fills with power in three gulps, the bolt lighting up in reverse, and with each gulp a fat
// pulse of current runs along the cable to the plug; then the charge has been delivered and it drains.
const css = `
.la-ev-charger .la-ev-charger__fx-level, .la-ev-charger .la-ev-charger__fx-pulse1, .la-ev-charger .la-ev-charger__fx-pulse2, .la-ev-charger .la-ev-charger__fx-pulse3 { opacity: 0; }
.la-ev-charger .la-ev-charger__fx-level { transform-box: view-box; transform-origin: 8.5px 21px; }
.la-ev-charger:hover .la-ev-charger__fx-level, .la-ev-charger.la-on .la-ev-charger__fx-level { animation: la-ev-charger-fx-level-show 1.2s steps(1, end) both, la-ev-charger-fx-level 1.2s both; }
.la-ev-charger:hover .la-ev-charger__fx-pulse1, .la-ev-charger.la-on .la-ev-charger__fx-pulse1 { animation: la-ev-charger-fx-pulse1-show 1.2s steps(1, end) both, la-ev-charger-fx-pulse1 1.2s both; }
.la-ev-charger:hover .la-ev-charger__fx-pulse2, .la-ev-charger.la-on .la-ev-charger__fx-pulse2 { animation: la-ev-charger-fx-pulse2-show 1.2s steps(1, end) both, la-ev-charger-fx-pulse2 1.2s both; }
.la-ev-charger:hover .la-ev-charger__fx-pulse3, .la-ev-charger.la-on .la-ev-charger__fx-pulse3 { animation: la-ev-charger-fx-pulse3-show 1.2s steps(1, end) both, la-ev-charger-fx-pulse3 1.2s both; }
@keyframes la-ev-charger-fx-level-show {
  0% { opacity: 0; }
  16.67% { opacity: 1; }
  93.75% { opacity: 0; }
}
@keyframes la-ev-charger-fx-level {
  0% { transform: scaleY(0); }
  5% { transform: scaleY(0); }
  17.5% { transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.5% { transform: scaleY(.36); }
  35.83% { transform: scaleY(.36); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.83% { transform: scaleY(.7); }
  54.17% { transform: scaleY(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.67% { transform: scaleY(1); }
  77.5% { transform: scaleY(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17% { transform: scaleY(0); }
  100% { transform: scaleY(0); }
}
@keyframes la-ev-charger-fx-pulse1-show {
  0% { opacity: 0; }
  20.42% { opacity: 1; }
  37.92% { opacity: 0; }
}
@keyframes la-ev-charger-fx-pulse1 {
  0% { stroke-dasharray: .03 3; stroke-dashoffset: 0; }
  19.17% { stroke-dasharray: .03 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  38.33% { stroke-dasharray: .03 3; stroke-dashoffset: -.97; }
  100% { stroke-dasharray: .03 3; stroke-dashoffset: -.97; }
}
@keyframes la-ev-charger-fx-pulse2-show {
  0% { opacity: 0; }
  38.75% { opacity: 1; }
  56.25% { opacity: 0; }
}
@keyframes la-ev-charger-fx-pulse2 {
  0% { stroke-dasharray: .03 3; stroke-dashoffset: 0; }
  37.5% { stroke-dasharray: .03 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  56.67% { stroke-dasharray: .03 3; stroke-dashoffset: -.97; }
  100% { stroke-dasharray: .03 3; stroke-dashoffset: -.97; }
}
@keyframes la-ev-charger-fx-pulse3-show {
  0% { opacity: 0; }
  57.08% { opacity: 1; }
  74.58% { opacity: 0; }
}
@keyframes la-ev-charger-fx-pulse3 {
  0% { stroke-dasharray: .03 3; stroke-dashoffset: 0; }
  55.83% { stroke-dasharray: .03 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  75% { stroke-dasharray: .03 3; stroke-dashoffset: -.97; }
  100% { stroke-dasharray: .03 3; stroke-dashoffset: -.97; }
}
@media (prefers-reduced-motion: reduce) { .la-ev-charger .la-ev-charger__fx-level, .la-ev-charger .la-ev-charger__fx-pulse1, .la-ev-charger .la-ev-charger__fx-pulse2, .la-ev-charger .la-ev-charger__fx-pulse3 { animation: none !important; } }
`

export function EvChargerIcon({ size = 24, animate, className, ...props }: EvChargerIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const boltId = `la-ev-charger-bolt-${uid}`
  const levelId = `la-ev-charger-level-${uid}`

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
      className={`la-ev-charger${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the level is cut by the bolt, and the bolt by the level, so they swap ink where they meet */}
        <mask id={boltId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path stroke="black" d="m9 11-2 3h3l-2 3" />
        </mask>
        <mask id={levelId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <rect className="la-ev-charger__fx-level" x="3" y="7" width="11" height="14" fill="black" stroke="none" />
        </mask>
      </defs>
      <path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5" />
      <path d="M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16" />
      <path d="M2 21h13" />
      <path d="M3 7h11" />
      <g mask={`url(#${levelId})`}>
        <path d="m9 11-2 3h3l-2 3" />
      </g>
      <g mask={`url(#${boltId})`}>
        <rect className="la-ev-charger__fx-level" x="3" y="7" width="11" height="14" fill="currentColor" stroke="none" />
      </g>
      <path className="la-ev-charger__fx-pulse1" pathLength={1} strokeWidth={3.8} d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5" />
      <path className="la-ev-charger__fx-pulse2" pathLength={1} strokeWidth={3.8} d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5" />
      <path className="la-ev-charger__fx-pulse3" pathLength={1} strokeWidth={3.8} d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5" />
    </svg>
  )
}

export default EvChargerIcon
