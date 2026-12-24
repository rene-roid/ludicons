import { type SVGProps, useId } from 'react'

export interface WebcamIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On camera: the lens opens wide and turns solid, a white record light comes on in the middle of it and glows for a
// beat, and the lens closes again.
const css = `
.la-webcam .la-webcam__light { transform-box: view-box; transform-origin: 12px 10px; transform: scale(0); }
.la-webcam .la-webcam__lens, .la-webcam .la-webcam__fx-ink, .la-webcam .la-webcam__fx-light { transform-box: view-box; transform-origin: 12px 10px; }
.la-webcam .la-webcam__fx-ink { opacity: 0; }
.la-webcam:hover .la-webcam__lens, .la-webcam.la-on .la-webcam__lens { animation: la-webcam-lens 0.95s both; }
.la-webcam:hover .la-webcam__fx-ink, .la-webcam.la-on .la-webcam__fx-ink { animation: la-webcam-fx-ink 0.95s both; }
.la-webcam:hover .la-webcam__light, .la-webcam.la-on .la-webcam__light { animation: la-webcam-light 0.95s both; }
@keyframes la-webcam-lens {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.05%, 65.26% { transform: scale(1.5); stroke-width: 1.33px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-webcam-fx-ink {
  0% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.05%, 65.26% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.68%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-webcam-light {
  0%, 23.16% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 52.63% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.47%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-webcam .la-webcam__lens, .la-webcam .la-webcam__fx-ink, .la-webcam .la-webcam__light { animation: none !important; } }
`

export function WebcamIcon({ size = 24, animate, className, ...props }: WebcamIconProps) {
  const id = `la-webcam-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-webcam${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-lit`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <circle className="la-webcam__light" cx="12" cy="10" r="1.9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <circle cx="12" cy="10" r="8" />
      <path d="M7 22h10" />
      <path d="M12 22v-4" />
      <circle className="la-webcam__lens" cx="12" cy="10" r="3" />
      <g mask={`url(#${id}-lit)`}>
        <circle className="la-webcam__fx-ink" cx="12" cy="10" r="4.6" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default WebcamIcon
