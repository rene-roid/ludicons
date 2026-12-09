import type { SVGProps } from 'react'

export interface CalendarOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Out of use: the slash pulls back up and the calendar heals whole behind it (corner, ring, header);
// it holds a beat, then the slash swipes back down through it, accelerating, cuts it again and knocks
// the whole sign down along the cut before it eases back.
const css = `
.la-calendar-off__fx-tl, .la-calendar-off__fx-ring, .la-calendar-off__fx-mid, .la-calendar-off__fx-br { opacity: 0; }
.la-calendar-off:hover .la-calendar-off__sign, .la-calendar-off.la-on .la-calendar-off__sign { animation: la-calendar-off-knock 1s both; }
.la-calendar-off:hover .la-calendar-off__slash, .la-calendar-off.la-on .la-calendar-off__slash { animation: la-calendar-off-slash 1s both; }
.la-calendar-off:hover .la-calendar-off__fx-br, .la-calendar-off.la-on .la-calendar-off__fx-br { animation: la-calendar-off-heal-br 1s steps(1, end) both; }
.la-calendar-off:hover .la-calendar-off__fx-mid, .la-calendar-off.la-on .la-calendar-off__fx-mid { animation: la-calendar-off-heal-mid 1s steps(1, end) both; }
.la-calendar-off:hover .la-calendar-off__fx-ring, .la-calendar-off.la-on .la-calendar-off__fx-ring { animation: la-calendar-off-heal-ring 1s steps(1, end) both; }
.la-calendar-off:hover .la-calendar-off__fx-tl, .la-calendar-off.la-on .la-calendar-off__fx-tl { animation: la-calendar-off-heal-tl 1s steps(1, end) both; }
@keyframes la-calendar-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  20%, 50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  64%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-calendar-off-knock {
  0%, 62% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67% { transform: translate(.9px, .9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-calendar-off-heal-br {
  0% { opacity: 0; }
  4% { opacity: 1; }
  62%, 100% { opacity: 0; }
}
@keyframes la-calendar-off-heal-mid {
  0% { opacity: 0; }
  12% { opacity: 1; }
  57%, 100% { opacity: 0; }
}
@keyframes la-calendar-off-heal-ring {
  0% { opacity: 0; }
  15% { opacity: 1; }
  55%, 100% { opacity: 0; }
}
@keyframes la-calendar-off-heal-tl {
  0% { opacity: 0; }
  19% { opacity: 1; }
  52%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-off .la-calendar-off__sign, .la-calendar-off .la-calendar-off__slash, .la-calendar-off .la-calendar-off__fx-br, .la-calendar-off .la-calendar-off__fx-mid, .la-calendar-off .la-calendar-off__fx-ring, .la-calendar-off .la-calendar-off__fx-tl { animation: none !important; } }
`

export function CalendarOffIcon({ size = 24, animate, className, ...props }: CalendarOffIconProps) {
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
      className={`la-calendar-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-calendar-off__sign">
        <path d="M16 2v3" />
        <path d="M21 9h-5.5" />
        <path d="M3 9h6" />
        <path d="M3.586 3.586A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.414-.586" />
        <path d="M8.656 3H19a2 2 0 0 1 2 2v10.344" />
        {/* the whole calendar, shown only while the slash is away */}
        <path className="la-calendar-off__fx-br" d="M21 15.344V19a2 2 0 0 1-.586 1.414" />
        <path className="la-calendar-off__fx-mid" d="M9 9h6.5" />
        <path className="la-calendar-off__fx-ring" d="M8 2v3" />
        <path className="la-calendar-off__fx-tl" d="M3.586 3.586A2 2 0 0 1 5 3h3.656" />
        <path className="la-calendar-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default CalendarOffIcon
