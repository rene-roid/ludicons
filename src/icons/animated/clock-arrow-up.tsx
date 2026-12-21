import { useId, type SVGProps } from 'react'

export interface ClockArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The arrow is the control and the clock answers it: the arrow is drawn back and jabbed up the way it points
// (pulled back .9u toward the frame edge and jabbed 1.2u in toward the dial), and the jab sets the clock going: time is moved on: the hands whirl forward, the long hand twice round while
// the short hand goes round once (clock's time-lapse, the same easing, so they stay geared 2:1), braking back onto
// the time shown. Lucide draws both hands as one path, so it is hidden while two __fx stand-ins do the turning. The
// arrow is snatched back home before the long hand first sweeps past its corner (100° in, on the forward ones).
// The arrow sits inside the long hand's reach, so the stand-ins are masked by a halo round the arrow (moving with it)
// and pass behind it; 1.2u in is as far as it can go and stay 1u clear of the short hand and the ring's ends.
const css = `
.la-clock-arrow-up .la-clock-arrow-up__fx-minute, .la-clock-arrow-up .la-clock-arrow-up__fx-hour { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-clock-arrow-up:hover .la-clock-arrow-up__hands, .la-clock-arrow-up.la-on .la-clock-arrow-up__hands { animation: la-clock-arrow-up-hide 1.55s steps(1, end) both; }
.la-clock-arrow-up:hover .la-clock-arrow-up__fx-minute, .la-clock-arrow-up.la-on .la-clock-arrow-up__fx-minute { animation: la-clock-arrow-up-minute 1.55s both; }
.la-clock-arrow-up:hover .la-clock-arrow-up__fx-hour, .la-clock-arrow-up.la-on .la-clock-arrow-up__fx-hour { animation: la-clock-arrow-up-hour 1.55s both; }
@keyframes la-clock-arrow-up-hide {
  0% { opacity: 0; }
  88%, 100% { opacity: 1; }
}
@keyframes la-clock-arrow-up-minute {
  0%, 22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  88% { opacity: 1; transform: rotate(720deg); }
  88.1%, 100% { opacity: 0; transform: rotate(720deg); }
}
@keyframes la-clock-arrow-up-hour {
  0%, 22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  88% { opacity: 1; transform: rotate(360deg); }
  88.1%, 100% { opacity: 0; transform: rotate(360deg); }
}
.la-clock-arrow-up:hover .la-clock-arrow-up__arrow, .la-clock-arrow-up.la-on .la-clock-arrow-up__arrow { animation: la-clock-arrow-up-jab 1.55s both; }
@keyframes la-clock-arrow-up-jab {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14%, 17% { transform: translate(0px, .9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22%, 24% { transform: translate(0px, -1.2px); animation-timing-function: ease-in-out; }
  32%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clock-arrow-up .la-clock-arrow-up__hands, .la-clock-arrow-up .la-clock-arrow-up__fx-minute, .la-clock-arrow-up .la-clock-arrow-up__fx-hour, .la-clock-arrow-up .la-clock-arrow-up__arrow { animation: none !important; } }
`

export function ClockArrowUpIcon({ size = 24, animate, className, ...props }: ClockArrowUpIconProps) {
  const haloId = `la-clock-arrow-up-halo-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-clock-arrow-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* a halo round the arrow: the turning hands pass behind it instead of running into it */}
        <mask id={haloId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-clock-arrow-up__arrow">
            <path d="M18 15v6" stroke="#000" strokeWidth={3.6} />
            <path d="m21 18-3-3-3 3" stroke="#000" strokeWidth={3.6} />
          </g>
        </mask>
      </defs>
      <path d="M21.92 13.265a10 10 0 1 0-8.073 8.565" />
      <g className="la-clock-arrow-up__arrow">
        <path d="M18 15v6" />
        <path d="m21 18-3-3-3 3" />
      </g>
      <path className="la-clock-arrow-up__hands" d="M12 6v6l2.229 1.114" />
      <g mask={`url(#${haloId})`}>
        <path className="la-clock-arrow-up__fx-hour" d="M12 12l2.229 1.114" />
        <path className="la-clock-arrow-up__fx-minute" d="M12 6v6" />
      </g>
    </svg>
  )
}

export default ClockArrowUpIcon
