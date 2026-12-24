import { type SVGProps, useId } from 'react'

export interface CalendarsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One calendar becomes two: the front one drops back onto the one behind, so there is a single calendar; its page
// is turned up over the rings, and out of it a second one is dealt again, which fills up with ink as it lands and
// is wiped clean.
const css = `
.la-calendars .la-calendars__fx-leaf, .la-calendars .la-calendars__fx-ink { opacity: 0; }
.la-calendars .la-calendars__fx-leaf { transform-box: view-box; transform-origin: 15px 17px; }
.la-calendars:hover .la-calendars__front, .la-calendars.la-on .la-calendars__front { animation: la-calendars-front 1.13s both; }
.la-calendars:hover .la-calendars__back, .la-calendars.la-on .la-calendars__back { animation: la-calendars-back 1.13s both; }
.la-calendars:hover .la-calendars__head, .la-calendars.la-on .la-calendars__head { animation: la-calendars-head 1.13s both; }
.la-calendars:hover .la-calendars__fx-leaf, .la-calendars.la-on .la-calendars__fx-leaf { animation: la-calendars-leaf 1.13s both; }
.la-calendars:hover .la-calendars__fx-ink, .la-calendars.la-on .la-calendars__fx-ink { animation: la-calendars-ink 1.13s both; }
@keyframes la-calendars-front {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, 1, .6); }
  15.04%, 49.56% { transform: translate(-6px, 5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  69.03%, 100% { transform: none; }
}
@keyframes la-calendars-back {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; animation-timing-function: steps(1, end); }
  52.65%, 100% { opacity: 1; }
}
@keyframes la-calendars-head {
  0%, 15.04% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  26.55% { opacity: 1; transform: translateY(-0.8px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  38.94% { opacity: 1; transform: translateY(-2px); animation-timing-function: steps(1, end); }
  39.29% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  43.36%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendars-leaf {
  0% { opacity: 0; transform: translateY(-3.6px) skewY(-9deg); animation-timing-function: steps(1, end); }
  16.81% { opacity: 1; transform: translateY(-3.6px) skewY(-9deg); animation-timing-function: ease-out; }
  26.55% { opacity: 1; transform: translateY(-4.8px) skewY(-12deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  43.36% { opacity: 1; transform: translateY(-9px) skewY(0deg); animation-timing-function: steps(1, end); }
  44.25% { opacity: 0; transform: translateY(-9px) skewY(0deg); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-calendars-ink {
  0% { opacity: 0; transform: translateY(-9px); animation-timing-function: steps(1, end); }
  50.44% { opacity: 1; transform: translateY(-9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59.29%, 73.45% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  89.38% { opacity: 1; transform: translateY(9px); animation-timing-function: steps(1, end); }
  89.56% { opacity: 0; transform: translateY(9px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendars .la-calendars__front, .la-calendars .la-calendars__back, .la-calendars .la-calendars__head, .la-calendars .la-calendars__fx-leaf, .la-calendars .la-calendars__fx-ink { animation: none !important; } }
`

export function CalendarsIcon({ size = 24, animate, className, ...props }: CalendarsIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const dayId = `la-calendars-day-${uid}`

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
      className={`la-calendars${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={dayId}>
          <path d="M8.5 8.5h13v8h-13z" />
        </clipPath>
      </defs>
      <g className="la-calendars__back">
        <path d="M15.726 21.01A2 2 0 0 1 14 22H4a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2" />
        <path d="M2 13h2" />
      </g>
      <g className="la-calendars__front">
        <path d="M12 2v2" />
        <path d="M18 2v2" />
        <path className="la-calendars__head" d="M8 8h14" />
        <rect x="8" y="3" width="14" height="14" rx="2" />
        <path className="la-calendars__fx-leaf" d="M8.5 17h13" />
        <g clipPath={`url(#${dayId})`}>
          <path className="la-calendars__fx-ink" fill="currentColor" stroke="none" d="M8 8h14v9H8z" />
        </g>
      </g>
    </svg>
  )
}

export default CalendarsIcon
