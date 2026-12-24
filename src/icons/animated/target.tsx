import { type SVGProps, useId } from 'react'

export interface TargetIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bullseye: an arrow comes in from the top right and sticks in the dead centre, the bull turns solid and the hit runs
// out from the inner ring to the outer one; then the arrow is drawn out and the colour draws back into the rim.
const css = `
.la-target { overflow: visible; }
.la-target .la-target__fx-arrow, .la-target .la-target__fx-gap { opacity: 0; }
.la-target .la-target__bull, .la-target .la-target__ring { transform-box: view-box; transform-origin: 12px 12px; }
.la-target .la-target__fx-band { opacity: 0; }
.la-target .la-target__fx-band { transform-box: view-box; transform-origin: 12px 12px; }
.la-target .la-target__fx-core { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-target:hover .la-target__fx-core, .la-target.la-on .la-target__fx-core { animation: la-target-fx-core 1.1s both; }
.la-target:hover .la-target__fx-arrow, .la-target.la-on .la-target__fx-arrow { animation: la-target-fx-arrow 1.1s both; }
.la-target:hover .la-target__fx-gap, .la-target.la-on .la-target__fx-gap { animation: la-target-fx-arrow 1.1s both; }
.la-target:hover .la-target__bull, .la-target.la-on .la-target__bull { animation: la-target-bull 1.1s both; }
.la-target:hover .la-target__ring, .la-target.la-on .la-target__ring { animation: la-target-ring 1.1s both; }
.la-target:hover .la-target__fx-band, .la-target.la-on .la-target__fx-band { animation: la-target-fx-band 1.1s both; }
@keyframes la-target-fx-arrow {
  0% { opacity: 0; transform: translate(13px, -13px); animation-timing-function: steps(1, end); }
  6% { opacity: 1; transform: translate(13px, -13px); animation-timing-function: cubic-bezier(.4, 0, .9, .7); }
  18%, 58% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .7, .8); }
  76%, 100% { opacity: 0; transform: translate(6px, -6px); }
}
@keyframes la-target-bull {
  0%, 17.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { transform: scale(1.3); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-target-ring {
  0%, 17.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.17% { transform: scale(1.14); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.67%, 100% { transform: none; }
}
@keyframes la-target-fx-band {
  0% { opacity: 0; transform: scale(.75); stroke-width: 0px; animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: scale(.75); stroke-width: 0px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  36%, 64% { opacity: 1; transform: scale(1); stroke-width: 4px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95% { opacity: 1; transform: scale(1.25); stroke-width: 0px; animation-timing-function: steps(1, end); }
  95.1%, 100% { opacity: 0; transform: scale(1.25); stroke-width: 0px; }
}
@keyframes la-target-fx-core {
  0%, 17.5% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26%, 62% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  86%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-target .la-target__fx-core, .la-target .la-target__fx-arrow, .la-target .la-target__fx-gap, .la-target .la-target__bull, .la-target .la-target__ring, .la-target .la-target__fx-band { animation: none !important; } }
`

export function TargetIcon({ size = 24, animate, className, ...props }: TargetIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const stuckId = `la-target-stuck-${uid}`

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
      className={`la-target${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={stuckId} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path className="la-target__fx-gap" fill="#000" stroke="#000" strokeWidth="5" d="M13.4 10.6 18.6 5.4M17 7V4.2l3-3V4h2.8l-3 3Z" />
        </mask>
      </defs>
      <g mask={`url(#${stuckId})`}>
        <circle cx="12" cy="12" r="10" />
        <circle className="la-target__fx-band" cx="12" cy="12" r="8" />
        <circle className="la-target__ring" cx="12" cy="12" r="6" />
      </g>
      <circle className="la-target__bull" cx="12" cy="12" r="2" />
      <circle className="la-target__fx-core" cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <path className="la-target__fx-arrow" fill="currentColor" d="M12 12 18.6 5.4M17 7V4.2l3-3V4h2.8l-3 3Z" />
    </svg>
  )
}

export default TargetIcon
