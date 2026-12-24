import { type SVGProps, useId } from 'react'

export interface CalendarCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Setting the date: the cog winds back, then clicks round notch by notch, and with every click the date on the page
// rolls on by one: 1, 2, 3; then it whirrs round and the page is turned up over the rings to a clean one.
const css = `
.la-calendar-cog .la-calendar-cog__fx-leaf, .la-calendar-cog .la-calendar-cog__fx-date { opacity: 0; }
.la-calendar-cog .la-calendar-cog__fx-leaf { transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-cog .la-calendar-cog__cog { transform-box: view-box; transform-origin: 18px 18px; }
.la-calendar-cog .la-calendar-cog__fx-date { transform-box: view-box; transform-origin: 9px 15px; }
.la-calendar-cog:hover .la-calendar-cog__page, .la-calendar-cog.la-on .la-calendar-cog__page { animation: la-calendar-cog-page 1.13s both; }
.la-calendar-cog:hover .la-calendar-cog__head, .la-calendar-cog.la-on .la-calendar-cog__head { animation: la-calendar-cog-head 1.13s both; }
.la-calendar-cog:hover .la-calendar-cog__fx-leaf, .la-calendar-cog.la-on .la-calendar-cog__fx-leaf { animation: la-calendar-cog-leaf 1.13s both; }
.la-calendar-cog:hover .la-calendar-cog__cog, .la-calendar-cog.la-on .la-calendar-cog__cog { animation: la-calendar-cog-cog 1.13s both; }
.la-calendar-cog:hover .la-calendar-cog__fx-date, .la-calendar-cog.la-on .la-calendar-cog__fx-date { animation: la-calendar-cog-date 1.13s both; }
.la-calendar-cog:hover .la-calendar-cog__reel, .la-calendar-cog.la-on .la-calendar-cog__reel { animation: la-calendar-cog-reel 1.13s both; }
@keyframes la-calendar-cog-page {
  0%, 92.92% { transform: none; animation-timing-function: ease-out; }
  96.9% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  110.62% { transform: none; }
}
@keyframes la-calendar-cog-head {
  0%, 61.06% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  74.42% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  88.5% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  88.85% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  92.92%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-cog-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  63.63% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  74.42% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  92.92% { opacity: 1; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  93.81% { opacity: 0; transform: translateY(-12px) skewY(0deg); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-cog-cog {
  0% { transform: none; animation-timing-function: ease-in-out; }
  11.5% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  21.24%, 28.32% { transform: rotate(38deg); animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  38.05%, 45.13% { transform: rotate(98deg); animation-timing-function: cubic-bezier(.22, .62, .36, 1); }
  54.87%, 61.06% { transform: rotate(158deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93.81% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  94.69%, 100% { transform: none; }
}
@keyframes la-calendar-cog-date {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  11.5%, 61.06% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  73.63% { opacity: 1; transform: translateY(-1.2px) skewY(-9deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  80.09% { opacity: 1; transform: translateY(-1.9px) skewY(-9deg); animation-timing-function: steps(1, end); }
  80.44%, 100% { opacity: 0; transform: none; }
}
@keyframes la-calendar-cog-reel {
  0%, 11.5% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21.24%, 28.32% { transform: translateY(11px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  38.05%, 45.13% { transform: translateY(22px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  54.87%, 80.09% { transform: translateY(33px); animation-timing-function: steps(1, end); }
  80.71%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-cog .la-calendar-cog__page, .la-calendar-cog .la-calendar-cog__head, .la-calendar-cog .la-calendar-cog__fx-leaf, .la-calendar-cog .la-calendar-cog__cog, .la-calendar-cog .la-calendar-cog__fx-date, .la-calendar-cog .la-calendar-cog__reel { animation: none !important; } }
`

export function CalendarCogIcon({ size = 24, animate, className, ...props }: CalendarCogIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const besideId = `la-calendar-cog-beside-${uid}`
  const slotId = `la-calendar-cog-slot-${uid}`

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
        <clipPath id={besideId}>
          <path d="M0 0h24v12H12V24H0z" />
        </clipPath>
        <clipPath id={slotId}>
          <path d="M4 10h9v10H4z" />
        </clipPath>
      </defs>
      <g className="la-calendar-cog__page">
        <path d="M16 2v3" />
        <path d="M8 2v3" />
        <path d="M21 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5.5" />
        <path className="la-calendar-cog__head" d="M3 9h18" />
        <g clipPath={`url(#${besideId})`}>
          <path className="la-calendar-cog__fx-leaf" d="M3.5 21h17" />
        </g>
        <g clipPath={`url(#${slotId})`}>
          <g className="la-calendar-cog__fx-date">
            <g className="la-calendar-cog__reel">
              <path className="la-calendar-cog__fx-date-in" d="M7.2 2.2 8.8 1v6" />
              <path className="la-calendar-cog__fx-date-in" d="M6.9-8.4c.3-2.2 4-1.9 3.7.4C10.4-6.6 8.6-6 6.9-4h3.9" />
              <path className="la-calendar-cog__fx-date-in" d="M6.9-20h3.7l-2 2.4c2.8 0 2.8 3.6.2 3.6-1 0-1.7-.4-2.1-1.1" />
            </g>
          </g>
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
