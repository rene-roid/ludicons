import { type SVGProps, useId } from 'react'

export interface SmartphoneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Swiped awake: the home mark widens into a handle and is swiped up the screen, uncovering four app tiles behind it; then it
// comes back down over them to the home mark.
const css = `
.la-smartphone .la-smartphone__fx-tiles, .la-smartphone .la-smartphone__fx-handle { opacity: 0; }
.la-smartphone .la-smartphone__fx-handle { transform-box: view-box; transform-origin: 12px 18px; }
.la-smartphone:hover .la-smartphone__home, .la-smartphone.la-on .la-smartphone__home { animation: la-smartphone-home 1s both; }
.la-smartphone:hover .la-smartphone__fx-handle, .la-smartphone.la-on .la-smartphone__fx-handle { animation: la-smartphone-fx-handle 1s both; }
.la-smartphone:hover .la-smartphone__fx-tiles, .la-smartphone.la-on .la-smartphone__fx-tiles { animation: la-smartphone-fx-tiles 1s both; }
.la-smartphone:hover .la-smartphone__cover, .la-smartphone.la-on .la-smartphone__cover { animation: la-smartphone-cover 1s both; }
@keyframes la-smartphone-home {
  0% { transform: none; animation-timing-function: linear; }
  7% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36% { transform: translateY(-12.5px); animation-timing-function: linear; }
  64% { transform: translateY(-12.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93% { transform: none; animation-timing-function: steps(1, end); }
  93.1%, 100% { transform: none; }
}
@keyframes la-smartphone-fx-handle {
  0% { opacity: 1; transform: scaleX(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { opacity: 1; transform: none; animation-timing-function: linear; }
  82% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; transform: scaleX(0); animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-smartphone-fx-tiles {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  93%, 100% { opacity: 0; }
}
@keyframes la-smartphone-cover {
  0% { transform: translateY(12.5px); animation-timing-function: linear; }
  7% { transform: translateY(12.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36% { transform: none; animation-timing-function: linear; }
  64% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93% { transform: translateY(12.5px); animation-timing-function: steps(1, end); }
  93.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-smartphone .la-smartphone__home, .la-smartphone .la-smartphone__fx-handle, .la-smartphone .la-smartphone__fx-tiles, .la-smartphone .la-smartphone__cover { animation: none !important; } }
`

export function SmartphoneIcon({ size = 24, animate, className, ...props }: SmartphoneIconProps) {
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
      className={`la-smartphone${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-smartphone-shown-${uid}`}>
          <path className="la-smartphone__cover" d="M7 7.3h10v13H7z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-smartphone-shown-${uid})`}>
        <path className="la-smartphone__fx-tiles" fill="currentColor" stroke="none" d="M8.8 8.5h1.8a.8 .8 0 0 1 .8 .8v1.8a.8 .8 0 0 1-.8 .8h-1.8a.8 .8 0 0 1-.8-.8v-1.8a.8 .8 0 0 1 .8-.8zM8.8 13.1h1.8a.8 .8 0 0 1 .8 .8v1.8a.8 .8 0 0 1-.8 .8h-1.8a.8 .8 0 0 1-.8-.8v-1.8a.8 .8 0 0 1 .8-.8zM13.4 8.5h1.8a.8 .8 0 0 1 .8 .8v1.8a.8 .8 0 0 1-.8 .8h-1.8a.8 .8 0 0 1-.8-.8v-1.8a.8 .8 0 0 1 .8-.8zM13.4 13.1h1.8a.8 .8 0 0 1 .8 .8v1.8a.8 .8 0 0 1-.8 .8h-1.8a.8 .8 0 0 1-.8-.8v-1.8a.8 .8 0 0 1 .8-.8z" />
      </g>
      <g className="la-smartphone__home">
        <path d="M12 18h.01" />
        <path className="la-smartphone__fx-handle" d="M10.2 18h3.6" />
      </g>
      <rect x="6" y="2" width="12" height="20" rx="2" ry="2" />
    </svg>
  )
}

export default SmartphoneIcon
