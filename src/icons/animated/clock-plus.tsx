import type { SVGProps } from 'react'

export interface ClockPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time added: the plus is the button. It is tapped, both bars drawn in toward its middle to two thirds of their length
// (centred dashes, so the caps stay round and it never shrinks to a dot), held down a beat, and as it snaps back out to full size the
// clock is set going: clock's time-lapse, the long hand twice round while the short hand goes round once on the
// same easing, braking back onto the time shown. Lucide draws both hands as one path, so it is hidden while two
// __fx stand-ins do the turning.
const css = `
.la-clock-plus .la-clock-plus__fx-minute, .la-clock-plus .la-clock-plus__fx-hour { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-clock-plus:hover .la-clock-plus__hands, .la-clock-plus.la-on .la-clock-plus__hands { animation: la-clock-plus-hide 1.5s steps(1, end) both; }
.la-clock-plus:hover .la-clock-plus__fx-minute, .la-clock-plus.la-on .la-clock-plus__fx-minute { animation: la-clock-plus-minute 1.5s both; }
.la-clock-plus:hover .la-clock-plus__fx-hour, .la-clock-plus.la-on .la-clock-plus__fx-hour { animation: la-clock-plus-hour 1.5s both; }
@keyframes la-clock-plus-hide {
  0% { opacity: 0; }
  87%, 100% { opacity: 1; }
}
@keyframes la-clock-plus-minute {
  0%, 19% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  87% { opacity: 1; transform: rotate(720deg); }
  87.1%, 100% { opacity: 0; transform: rotate(720deg); }
}
@keyframes la-clock-plus-hour {
  0%, 19% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  87% { opacity: 1; transform: rotate(360deg); }
  87.1%, 100% { opacity: 0; transform: rotate(360deg); }
}
.la-clock-plus:hover .la-clock-plus__across, .la-clock-plus.la-on .la-clock-plus__across, .la-clock-plus:hover .la-clock-plus__upright, .la-clock-plus.la-on .la-clock-plus__upright { animation: la-clock-plus-tap 1.5s both; }
@keyframes la-clock-plus-tap {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .75, .5); }
  12%, 20% { stroke-dasharray: .65 2; stroke-dashoffset: -.175; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clock-plus .la-clock-plus__hands, .la-clock-plus .la-clock-plus__fx-minute, .la-clock-plus .la-clock-plus__fx-hour, .la-clock-plus .la-clock-plus__across, .la-clock-plus .la-clock-plus__upright { animation: none !important; } }
`

export function ClockPlusIcon({ size = 24, animate, className, ...props }: ClockPlusIconProps) {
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
      className={`la-clock-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M21.92 13.267a10 10 0 1 0-8.653 8.653" />
      <path className="la-clock-plus__across" pathLength={1} d="M16 19h6" />
      <path className="la-clock-plus__upright" pathLength={1} d="M19 16v6" />
      <path className="la-clock-plus__hands" d="M12 6v6l3.644 1.822" />
      <path className="la-clock-plus__fx-hour" d="M12 12l3.644 1.822" />
      <path className="la-clock-plus__fx-minute" d="M12 6v6" />
    </svg>
  )
}

export default ClockPlusIcon
