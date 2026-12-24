import { type SVGProps, useId } from 'react'

export interface CalendarHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A day to look forward to: a page is turned up over the rings, and as the fresh page lies down ink closes in on the
// heart from its outline, it beats twice, and opens up again.
const css = `
.la-calendar-heart .la-calendar-heart__head { transform-box: view-box; transform-origin: 12px 9px; }
.la-calendar-heart .la-calendar-heart__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-heart .la-calendar-heart__fx-ink { opacity: 0; }
.la-calendar-heart .la-calendar-heart__hole { transform-box: view-box; transform-origin: 18px 17.4px; }
.la-calendar-heart .la-calendar-heart__heart { transform-box: view-box; transform-origin: 18px 17.6px; }
.la-calendar-heart:hover .la-calendar-heart__page, .la-calendar-heart.la-on .la-calendar-heart__page { animation: la-calendar-heart-page 1.05s both; }
.la-calendar-heart:hover .la-calendar-heart__head, .la-calendar-heart.la-on .la-calendar-heart__head { animation: la-calendar-heart-head 1.05s both; }
.la-calendar-heart:hover .la-calendar-heart__fx-leaf, .la-calendar-heart.la-on .la-calendar-heart__fx-leaf { animation: la-calendar-heart-fx-leaf 1.05s both; }
.la-calendar-heart:hover .la-calendar-heart__fx-ink, .la-calendar-heart.la-on .la-calendar-heart__fx-ink { animation: la-calendar-heart-fx-ink 1.05s both; }
.la-calendar-heart:hover .la-calendar-heart__hole, .la-calendar-heart.la-on .la-calendar-heart__hole { animation: la-calendar-heart-hole 1.05s both; }
.la-calendar-heart:hover .la-calendar-heart__heart, .la-calendar-heart.la-on .la-calendar-heart__heart { animation: la-calendar-heart-heart 1.05s both; }
@keyframes la-calendar-heart-page {
  0%, 34.29% { transform: none; animation-timing-function: ease-out; }
  39.05% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  56.19%, 100% { transform: none; }
}
@keyframes la-calendar-heart-head {
  0% { transform: none; animation-timing-function: ease-out; }
  12.34% { transform: translateY(-1px) scaleX(1); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  34.29% { transform: translateY(-6px) scaleX(.86); animation-timing-function: steps(1, end); }
  34.38%, 100% { transform: none; }
}
@keyframes la-calendar-heart-fx-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  1.9% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  12.34% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  34.29% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  35.24%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-heart-fx-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  29.52% { opacity: 1; animation-timing-function: steps(1, end); }
  96.19%, 100% { opacity: 0; }
}
@keyframes la-calendar-heart-hole {
  0%, 29.52% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.76%, 74.29% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19%, 100% { transform: none; }
}
@keyframes la-calendar-heart-heart {
  0%, 38.1% { transform: none; animation-timing-function: ease-out; }
  45.71% { transform: scale(1.14); animation-timing-function: ease-in-out; }
  56.19% { transform: none; animation-timing-function: ease-out; }
  63.81% { transform: scale(1.14); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-heart .la-calendar-heart__page, .la-calendar-heart .la-calendar-heart__head, .la-calendar-heart .la-calendar-heart__fx-leaf, .la-calendar-heart .la-calendar-heart__fx-ink, .la-calendar-heart .la-calendar-heart__hole, .la-calendar-heart .la-calendar-heart__heart { animation: none !important; } }
`

export function CalendarHeartIcon({ size = 24, animate, className, ...props }: CalendarHeartIconProps) {
  const id = `la-calendar-heart-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <clipPath id={`${id}-beside`}>
          <path d="M0 0h24v11H12.8V24H0z" />
        </clipPath>
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-calendar-heart__hole" fill="#000" stroke="none" d="M14.62 17.8A2.25 2.25 0 1 1 18 14.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
        </mask>
      </defs>
      <g className="la-calendar-heart__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <path d="M12.127 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.125" />
        <path className="la-calendar-heart__head" d="M3 9h18" />
        <g clipPath={`url(#${id}-beside)`}>
          <path className="la-calendar-heart__fx-leaf" d="M3.5 21h17" />
        </g>
      </g>
      <g className="la-calendar-heart__heart">
        <path d="M14.62 17.8A2.25 2.25 0 1 1 18 14.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
        <g mask={`url(#${id}-hollow)`}>
          <path className="la-calendar-heart__fx-ink" fill="currentColor" stroke="none" d="M14.62 17.8A2.25 2.25 0 1 1 18 14.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
        </g>
      </g>
    </svg>
  )
}

export default CalendarHeartIcon
