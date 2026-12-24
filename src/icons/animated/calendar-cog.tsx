import { type SVGProps, useId } from 'react'

export interface CalendarCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The cog winds back and turns, and as it goes round it turns the page up over the rings to the next one.
const css = `
.la-calendar-cog .la-calendar-cog__head { transform-box: view-box; transform-origin: 12px 9px; }
.la-calendar-cog .la-calendar-cog__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-cog .la-calendar-cog__cog { transform-box: view-box; transform-origin: 18px 18px; }
.la-calendar-cog:hover .la-calendar-cog__page, .la-calendar-cog.la-on .la-calendar-cog__page { animation: la-calendar-cog-page 0.85s both; }
.la-calendar-cog:hover .la-calendar-cog__head, .la-calendar-cog.la-on .la-calendar-cog__head { animation: la-calendar-cog-head 0.85s both; }
.la-calendar-cog:hover .la-calendar-cog__fx-leaf, .la-calendar-cog.la-on .la-calendar-cog__fx-leaf { animation: la-calendar-cog-fx-leaf 0.85s both; }
.la-calendar-cog:hover .la-calendar-cog__cog, .la-calendar-cog.la-on .la-calendar-cog__cog { animation: la-calendar-cog-cog 0.85s both; }
@keyframes la-calendar-cog-page {
  0%, 58.82% { transform: none; animation-timing-function: ease-out; }
  64.71% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  85.88%, 100% { transform: none; }
}
@keyframes la-calendar-cog-head {
  0%, 15.29% { transform: none; animation-timing-function: ease-out; }
  30.96% { transform: translateY(-1px) scaleX(1); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  58.82% { transform: translateY(-6px) scaleX(.86); animation-timing-function: steps(1, end); }
  58.94%, 100% { transform: none; }
}
@keyframes la-calendar-cog-fx-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  17.65% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  30.96% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  58.82% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  60%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-cog-cog {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16.47% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { transform: rotate(135deg); animation-timing-function: steps(1, end); }
  81.18%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-cog .la-calendar-cog__page, .la-calendar-cog .la-calendar-cog__head, .la-calendar-cog .la-calendar-cog__fx-leaf, .la-calendar-cog .la-calendar-cog__cog { animation: none !important; } }
`

export function CalendarCogIcon({ size = 24, animate, className, ...props }: CalendarCogIconProps) {
  const id = `la-calendar-cog-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-calendar-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-beside`}>
          <path d="M0 0h24v11.4H11.4V24H0z" />
        </clipPath>
      </defs>
      <g className="la-calendar-cog__page">
        <path d="M8 2v3" />
        <path d="M16 2v3" />
        <path d="M21 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5.5" />
        <path className="la-calendar-cog__head" d="M3 9h18" />
        <g clipPath={`url(#${id}-beside)`}>
          <path className="la-calendar-cog__fx-leaf" d="M3.5 21h17" />
        </g>
      </g>
      <g className="la-calendar-cog__cog">
        <path d="m15.228 16.852-.923-.383" />
        <path d="m15.228 19.148-.923.383" />
        <path d="m16.47 14.305.382.923" />
        <path d="m16.852 20.772-.383.924" />
        <path d="m19.148 15.228.383-.923" />
        <path d="m19.53 21.696-.382-.924" />
        <path d="m20.773 16.852.924-.383" />
        <path d="m20.773 19.148.924.383" />
        <circle cx="18" cy="18" r="3" />
      </g>
    </svg>
  )
}

export default CalendarCogIcon
