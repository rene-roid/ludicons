import { type SVGProps, useId } from 'react'

export interface TabletIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Swiped awake: the home mark widens into a handle and is swiped up the screen, uncovering six app tiles behind it;
// then it comes back down over them to the home mark (as smartphone).
const css = `
.la-tablet .la-tablet__fx-tiles, .la-tablet .la-tablet__fx-handle { opacity: 0; }
.la-tablet .la-tablet__fx-handle { transform-box: view-box; transform-origin: 12px 18px; }
.la-tablet:hover .la-tablet__home, .la-tablet.la-on .la-tablet__home { animation: la-tablet-home 1s both; }
.la-tablet:hover .la-tablet__fx-handle, .la-tablet.la-on .la-tablet__fx-handle { animation: la-tablet-fx-handle 1s both; }
.la-tablet:hover .la-tablet__fx-tiles, .la-tablet.la-on .la-tablet__fx-tiles { animation: la-tablet-fx-tiles 1s both; }
.la-tablet:hover .la-tablet__cover, .la-tablet.la-on .la-tablet__cover { animation: la-tablet-cover 1s both; }
@keyframes la-tablet-home {
  0% { transform: none; animation-timing-function: linear; }
  7% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36% { transform: translateY(-12.5px); animation-timing-function: linear; }
  64% { transform: translateY(-12.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93% { transform: none; animation-timing-function: steps(1, end); }
  93.1%, 100% { transform: none; }
}
@keyframes la-tablet-fx-handle {
  0% { opacity: 1; transform: scaleX(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { opacity: 1; transform: none; animation-timing-function: linear; }
  82% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; transform: scaleX(0); animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-tablet-fx-tiles {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  93%, 100% { opacity: 0; }
}
@keyframes la-tablet-cover {
  0% { transform: translateY(12.5px); animation-timing-function: linear; }
  7% { transform: translateY(12.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36% { transform: none; animation-timing-function: linear; }
  64% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93% { transform: translateY(12.5px); animation-timing-function: steps(1, end); }
  93.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-tablet .la-tablet__home, .la-tablet .la-tablet__fx-handle, .la-tablet .la-tablet__fx-tiles, .la-tablet .la-tablet__cover { animation: none !important; } }
`

export function TabletIcon({ size = 24, animate, className, ...props }: TabletIconProps) {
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
      className={`la-tablet${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-tablet-shown-${uid}`}>
          <path className="la-tablet__cover" d="M5 7.3h14v13H5z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-tablet-shown-${uid})`}>
        <path className="la-tablet__fx-tiles" fill="currentColor" stroke="none" d="M6.9 8.6h1.6a0.7 0.7 0 0 1 0.7 0.7v1.6a0.7 0.7 0 0 1-0.7 0.7h-1.6a0.7 0.7 0 0 1-0.7-0.7v-1.6a0.7 0.7 0 0 1 0.7-0.7zM6.9 12.9h1.6a0.7 0.7 0 0 1 0.7 0.7v1.6a0.7 0.7 0 0 1-0.7 0.7h-1.6a0.7 0.7 0 0 1-0.7-0.7v-1.6a0.7 0.7 0 0 1 0.7-0.7zM11.2 8.6h1.6a0.7 0.7 0 0 1 0.7 0.7v1.6a0.7 0.7 0 0 1-0.7 0.7h-1.6a0.7 0.7 0 0 1-0.7-0.7v-1.6a0.7 0.7 0 0 1 0.7-0.7zM11.2 12.9h1.6a0.7 0.7 0 0 1 0.7 0.7v1.6a0.7 0.7 0 0 1-0.7 0.7h-1.6a0.7 0.7 0 0 1-0.7-0.7v-1.6a0.7 0.7 0 0 1 0.7-0.7zM15.5 8.6h1.6a0.7 0.7 0 0 1 0.7 0.7v1.6a0.7 0.7 0 0 1-0.7 0.7h-1.6a0.7 0.7 0 0 1-0.7-0.7v-1.6a0.7 0.7 0 0 1 0.7-0.7zM15.5 12.9h1.6a0.7 0.7 0 0 1 0.7 0.7v1.6a0.7 0.7 0 0 1-0.7 0.7h-1.6a0.7 0.7 0 0 1-0.7-0.7v-1.6a0.7 0.7 0 0 1 0.7-0.7z" />
      </g>
      <g className="la-tablet__home">
        <line x1="12" x2="12.01" y1="18" y2="18" />
        <path className="la-tablet__fx-handle" d="M10.2 18h3.6" />
      </g>
      <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
    </svg>
  )
}

export default TabletIcon
