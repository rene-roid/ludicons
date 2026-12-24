import { useId, type SVGProps } from 'react'

export interface WebcamIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On camera: the lens opens wide and turns solid, a white record light in the middle of it blinks twice, and
// the lens closes again from its middle.
const css = `
.la-webcam .la-webcam__lens, .la-webcam .la-webcam__fx-ink, .la-webcam .la-webcam__hole { transform-box: view-box; transform-origin: 12px 10px; }
.la-webcam .la-webcam__fx-ink, .la-webcam .la-webcam__hole { transform: scale(0); }
.la-webcam:hover .la-webcam__lens, .la-webcam.la-on .la-webcam__lens { animation: la-webcam-open 1s both; }
.la-webcam:hover .la-webcam__fx-ink, .la-webcam.la-on .la-webcam__fx-ink { animation: la-webcam-ink 1s both; }
.la-webcam:hover .la-webcam__hole, .la-webcam.la-on .la-webcam__hole { animation: la-webcam-light 1s both; }
@keyframes la-webcam-open {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17%, 74% { transform: scale(1.5); stroke-width: 1.34px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-webcam-ink {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: scale(0); }
}
@keyframes la-webcam-light {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  21% { transform: scale(.42); animation-timing-function: steps(1, end); }
  36% { transform: scale(0); animation-timing-function: steps(1, end); }
  45% { transform: scale(.42); animation-timing-function: steps(1, end); }
  60% { transform: scale(0); animation-timing-function: steps(1, end); }
  69% { transform: scale(.42); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-webcam .la-webcam__lens, .la-webcam .la-webcam__fx-ink, .la-webcam .la-webcam__hole { animation: none !important; } }
`

export function WebcamIcon({ size = 24, animate, className, ...props }: WebcamIconProps) {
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
      className={`la-webcam${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-webcam-ink-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-webcam__hole" cx="12" cy="10" r="3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <circle cx="12" cy="10" r="8" />
      <g className="la-webcam__lens">
        <circle cx="12" cy="10" r="3" />
        <g mask={`url(#la-webcam-ink-${uid})`}>
          <circle className="la-webcam__fx-ink" cx="12" cy="10" r="3" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path d="M7 22h10" />
      <path d="M12 22v-4" />
    </svg>
  )
}

export default WebcamIcon
