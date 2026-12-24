import { type SVGProps, useId } from 'react'

export interface CalendarHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The day of the heart: the page is turned up over the rings, the heart fills up and beats, and with each of its
// two beats a wave of ink spreads out from it, until the whole page is full of love; then it all flows back into
// the heart.
const css = `
.la-calendar-heart .la-calendar-heart__fx-leaf, .la-calendar-heart .la-calendar-heart__fx-ink, .la-calendar-heart .la-calendar-heart__fx-full { opacity: 0; }
.la-calendar-heart .la-calendar-heart__fx-leaf { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-heart .la-calendar-heart__heart { transform-box: view-box; transform-origin: 18px 17.2px; }
.la-calendar-heart .la-calendar-heart__fx-ink { transform-box: view-box; transform-origin: 18px 17.2px; }
.la-calendar-heart:hover .la-calendar-heart__page, .la-calendar-heart.la-on .la-calendar-heart__page { animation: la-calendar-heart-page 1.2s both; }
.la-calendar-heart:hover .la-calendar-heart__head, .la-calendar-heart.la-on .la-calendar-heart__head { animation: la-calendar-heart-head 1.2s both; }
.la-calendar-heart:hover .la-calendar-heart__fx-leaf, .la-calendar-heart.la-on .la-calendar-heart__fx-leaf { animation: la-calendar-heart-leaf 1.2s both; }
.la-calendar-heart:hover .la-calendar-heart__heart, .la-calendar-heart.la-on .la-calendar-heart__heart { animation: la-calendar-heart-heart 1.2s both; }
.la-calendar-heart:hover .la-calendar-heart__fx-full, .la-calendar-heart.la-on .la-calendar-heart__fx-full { animation: la-calendar-heart-full 1.2s both; }
.la-calendar-heart:hover .la-calendar-heart__fx-ink, .la-calendar-heart.la-on .la-calendar-heart__fx-ink { animation: la-calendar-heart-ink 1.2s both; }
@keyframes la-calendar-heart-page {
  0%, 30% { transform: none; animation-timing-function: ease-out; }
  33.75% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  46.67%, 100% { transform: none; }
}
@keyframes la-calendar-heart-head {
  0%, 0% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  12.58% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  25.83% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  26.17% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  30%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-heart-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  2.42% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  12.58% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  30% { opacity: 1; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  30.83% { opacity: 0; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-heart-heart {
  0%, 29.17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.33% { transform: scale(.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.17% { transform: scale(1.14); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { transform: scale(.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.83% { transform: scale(1.14); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67%, 100% { transform: none; }
}
@keyframes la-calendar-heart-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; animation-timing-function: steps(1, end); }
  92.5%, 100% { opacity: 0; }
}
@keyframes la-calendar-heart-ink {
  0% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.17%, 50.83% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.33%, 73.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92.5% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  92.67% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-heart .la-calendar-heart__page, .la-calendar-heart .la-calendar-heart__head, .la-calendar-heart .la-calendar-heart__fx-leaf, .la-calendar-heart .la-calendar-heart__heart, .la-calendar-heart .la-calendar-heart__fx-full, .la-calendar-heart .la-calendar-heart__fx-ink { animation: none !important; } }
`

export function CalendarHeartIcon({ size = 24, animate, className, ...props }: CalendarHeartIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const besideId = `la-calendar-heart-beside-${uid}`
  const dayId = `la-calendar-heart-day-${uid}`
  const haloId = `la-calendar-heart-halo-${uid}`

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
      className={`la-calendar-heart${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={besideId}>
          <path d="M0 0h24v12H12.5V24H0z" />
        </clipPath>
        <clipPath id={dayId}>
          <path d="M3 9h19v10a3 3 0 0 1-3 3H5a2 2 0 0 1-2-2z" />
        </clipPath>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth="5" fill="#000" d="M14.62 17.8A2.25 2.25 0 1 1 18 14.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
        </mask>
      </defs>
      <g className="la-calendar-heart__page">
        <path d="M12.127 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.125" />
        <path d="M16 2v3" />
        <path className="la-calendar-heart__head" d="M3 9h18" />
        <path d="M8 2v3" />
        <g clipPath={`url(#${besideId})`}>
          <path className="la-calendar-heart__fx-leaf" d="M3.5 21h17" />
        </g>
        <g clipPath={`url(#${dayId})`}>
          <g mask={`url(#${haloId})`}>
            <circle className="la-calendar-heart__fx-ink" cx="18" cy="17.2" r="17" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
      <g className="la-calendar-heart__heart">
        <path d="M14.62 17.8A2.25 2.25 0 1 1 18 14.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
        <path className="la-calendar-heart__fx-full" fill="currentColor" d="M14.62 17.8A2.25 2.25 0 1 1 18 14.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
      </g>
    </svg>
  )
}

export default CalendarHeartIcon
