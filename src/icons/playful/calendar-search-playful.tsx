import type { SVGProps } from 'react'

export interface CalendarSearchPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Finding the day: the glass lifts out of its corner and glides over the empty page, and in it something turns up:
// a heart. The glass goes back to its corner and the big day is left on the page, and beats twice before it slips
// away.
const css = `
.la-calendar-search-playful .la-calendar-search-playful__fx-heal, .la-calendar-search-playful .la-calendar-search-playful__fx-heart { opacity: 0; }
.la-calendar-search-playful .la-calendar-search-playful__lens { transform-box: view-box; transform-origin: 18px 17px; }
.la-calendar-search-playful .la-calendar-search-playful__fx-heart { transform-box: view-box; transform-origin: 9.7px 15px; }
.la-calendar-search-playful:hover .la-calendar-search-playful__lens, .la-calendar-search-playful.la-on .la-calendar-search-playful__lens { animation: la-calendar-search-playful-lens 1.3s both; }
.la-calendar-search-playful:hover .la-calendar-search-playful__fx-heal, .la-calendar-search-playful.la-on .la-calendar-search-playful__fx-heal { animation: la-calendar-search-playful-heal 1.3s both; }
.la-calendar-search-playful:hover .la-calendar-search-playful__fx-heart, .la-calendar-search-playful.la-on .la-calendar-search-playful__fx-heart { animation: la-calendar-search-playful-heart 1.3s both; }
@keyframes la-calendar-search-playful-lens {
  0% { transform: translate(0px, 0px) rotate(0deg) scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  22.31%, 40% { transform: translate(-8.3px, -2.2px) rotate(-6deg) scale(1.2); stroke-width: 1.76px; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  61.54%, 100% { transform: translate(0px, 0px) rotate(0deg) scale(1); stroke-width: 2px; }
}
@keyframes la-calendar-search-playful-heal {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.54% { opacity: 1; animation-timing-function: steps(1, end); }
  50.77%, 100% { opacity: 0; }
}
@keyframes la-calendar-search-playful-heart {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  22.31% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.77%, 50.77% { opacity: 1; transform: scale(.52); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.23% { opacity: 1; transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.62% { opacity: 1; transform: scale(.78); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70% { opacity: 1; transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.38% { opacity: 1; transform: scale(.78); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  81.54%, 84.62% { opacity: 1; transform: scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  94.62% { opacity: 1; transform: scale(.15); animation-timing-function: steps(1, end); }
  94.77% { opacity: 0; transform: scale(.15); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-search-playful .la-calendar-search-playful__lens, .la-calendar-search-playful .la-calendar-search-playful__fx-heal, .la-calendar-search-playful .la-calendar-search-playful__fx-heart { animation: none !important; } }
`

export function CalendarSearchPlayfulIcon({ size = 24, animate, className, ...props }: CalendarSearchPlayfulIconProps) {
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
      className={`la-calendar-search-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M16 2v3" />
      <path d="M21 10.69V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.25" />
      <path d="M3 9h18" />
      <path d="M8 2v3" />
      <path className="la-calendar-search-playful__fx-heal" d="M12.25 21H19a2 2 0 0 0 2-2v-8.31" />
      <path className="la-calendar-search-playful__fx-heart" fill="currentColor" stroke="none" d="M9.7 18.7C7.7 17.2 6 15.8 6 14a2 2 0 0 1 3.7-1.1A2 2 0 0 1 13.4 14c0 1.8-1.7 3.2-3.7 4.7z" />
      <g className="la-calendar-search-playful__lens">
        <path d="m22 21-1.875-1.875" />
        <circle cx="18" cy="17" r="3" />
      </g>
    </svg>
  )
}

export default CalendarSearchPlayfulIcon
