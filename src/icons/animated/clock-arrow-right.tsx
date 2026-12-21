import { useId, type SVGProps } from 'react'

export interface ClockArrowRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The arrow is the control and the clock answers it: the arrow is drawn back and jabbed right the way it points
// (drawn 1.2u back in toward the dial and jabbed out .9u past its place), and the jab sets the clock going: fast-forward: the hands whirl ahead, the long hand twice round while
// the short hand goes round once (clock's time-lapse, the same easing, so they stay geared 2:1), braking back onto
// the time shown. Lucide draws both hands as one path, so it is hidden while two __fx stand-ins do the turning. The
// arrow is snatched back home before the long hand first sweeps past its corner (100° in, on the forward ones).
// The arrow sits inside the long hand's reach, so the stand-ins are masked by a halo round the arrow (moving with it)
// and pass behind it; 1.2u in is as far as it can go and stay 1u clear of the short hand and the ring's ends.
const css = `
.la-clock-arrow-right .la-clock-arrow-right__fx-minute, .la-clock-arrow-right .la-clock-arrow-right__fx-hour { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-clock-arrow-right:hover .la-clock-arrow-right__hands, .la-clock-arrow-right.la-on .la-clock-arrow-right__hands { animation: la-clock-arrow-right-hide 1.55s steps(1, end) both; }
.la-clock-arrow-right:hover .la-clock-arrow-right__fx-minute, .la-clock-arrow-right.la-on .la-clock-arrow-right__fx-minute { animation: la-clock-arrow-right-minute 1.55s both; }
.la-clock-arrow-right:hover .la-clock-arrow-right__fx-hour, .la-clock-arrow-right.la-on .la-clock-arrow-right__fx-hour { animation: la-clock-arrow-right-hour 1.55s both; }
@keyframes la-clock-arrow-right-hide {
  0% { opacity: 0; }
  88%, 100% { opacity: 1; }
}
@keyframes la-clock-arrow-right-minute {
  0%, 22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  88% { opacity: 1; transform: rotate(720deg); }
  88.1%, 100% { opacity: 0; transform: rotate(720deg); }
}
@keyframes la-clock-arrow-right-hour {
  0%, 22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  88% { opacity: 1; transform: rotate(360deg); }
  88.1%, 100% { opacity: 0; transform: rotate(360deg); }
}
.la-clock-arrow-right:hover .la-clock-arrow-right__arrow, .la-clock-arrow-right.la-on .la-clock-arrow-right__arrow { animation: la-clock-arrow-right-jab 1.55s both; }
@keyframes la-clock-arrow-right-jab {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14%, 17% { transform: translate(-1.2px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22%, 24% { transform: translate(.9px, 0px); animation-timing-function: ease-in-out; }
  32%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clock-arrow-right .la-clock-arrow-right__hands, .la-clock-arrow-right .la-clock-arrow-right__fx-minute, .la-clock-arrow-right .la-clock-arrow-right__fx-hour, .la-clock-arrow-right .la-clock-arrow-right__arrow { animation: none !important; } }
`

export function ClockArrowRightIcon({ size = 24, animate, className, ...props }: ClockArrowRightIconProps) {
  const haloId = `la-clock-arrow-right-halo-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-clock-arrow-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* a halo round the arrow: the turning hands pass behind it instead of running into it */}
        <mask id={haloId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-clock-arrow-right__arrow">
            <path d="m18 15 3 3-3 3" stroke="#000" strokeWidth={3.6} />
            <path d="M21 18h-6" stroke="#000" strokeWidth={3.6} />
          </g>
        </mask>
      </defs>
      <path d="M13.85 21.83a10 10 0 1 1 8.07-8.566" />
      <g className="la-clock-arrow-right__arrow">
        <path d="m18 15 3 3-3 3" />
        <path d="M21 18h-6" />
      </g>
      <path className="la-clock-arrow-right__hands" d="M12 6v6l2.422 1.211" />
      <g mask={`url(#${haloId})`}>
        <path className="la-clock-arrow-right__fx-hour" d="M12 12l2.422 1.211" />
        <path className="la-clock-arrow-right__fx-minute" d="M12 6v6" />
      </g>
    </svg>
  )
}

export default ClockArrowRightIcon
