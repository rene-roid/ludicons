import { useId, type SVGProps } from 'react'

export interface MailClockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scheduled: the flap stands open while the clock face fills up like a timer, sweeping round from twelve; when the
// time is up the flap comes down shut, and the face clears again the same way round.
const css = `
.la-mail-clock__fx-time { opacity: 0; transform: rotate(-90deg); transform-box: view-box; transform-origin: 17px 17px; }
.la-mail-clock:hover .la-mail-clock__fx-time, .la-mail-clock.la-on .la-mail-clock__fx-time { animation: la-mail-clock-run 1.1s both; }
.la-mail-clock .la-mail-clock__fx-lid { opacity: 0; transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-clock .la-mail-clock__fx-fold { transform-box: view-box; transform-origin: 12px 7px; transform: scale(0); }
.la-mail-clock:hover .la-mail-clock__fx-lid, .la-mail-clock.la-on .la-mail-clock__fx-lid { animation: la-mail-clock-lid 1.1s both; }
.la-mail-clock:hover .la-mail-clock__fx-fold, .la-mail-clock.la-on .la-mail-clock__fx-fold { animation: la-mail-clock-fold 1.1s both; }
@keyframes la-mail-clock-lid {
  0%, 2.73% { opacity: 1; transform: scaleY(.52); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  20.91%, 58.18% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  79.09% { opacity: 1; transform: scaleY(.52); animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; transform: scaleY(.52); }
}
@keyframes la-mail-clock-fold {
  0%, 2.73% { transform: scaleX(0); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  20.91%, 58.18% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  79.09%, 100% { transform: scaleX(0); }
}
@keyframes la-mail-clock-run {
  0%, 6% { opacity: 0; stroke-dasharray: 1.12 1.12; stroke-dashoffset: 1.12; animation-timing-function: steps(1, end); }
  6.1% { opacity: 1; stroke-dasharray: 1.12 1.12; stroke-dashoffset: 1.12; animation-timing-function: cubic-bezier(.3, .1, .6, .9); }
  67%, 75% { opacity: 1; stroke-dasharray: 1.12 1.12; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  95% { opacity: 1; stroke-dasharray: 1.12 1.12; stroke-dashoffset: -1.12; animation-timing-function: steps(1, end); }
  95.1%, 100% { opacity: 0; stroke-dasharray: 1.12 1.12; stroke-dashoffset: -1.12; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-clock .la-mail-clock__fx-time, .la-mail-clock .la-mail-clock__fx-lid, .la-mail-clock .la-mail-clock__fx-fold { animation: none !important; } }
`

export function MailClockIcon({ size = 24, animate, className, ...props }: MailClockIconProps) {
  const id = `la-mail-clock-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-mail-clock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-mouth`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <rect className="la-mail-clock__fx-fold" x="-6" y="-6" width="36" height="13" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`${id}-lid`}>
          <path className="la-mail-clock__fx-fold" d="M0-6h24v15H0z" />
        </clipPath>
      </defs>
      <g>
        <g mask={`url(#${id}-mouth)`}>
          <path d="M22 9.516V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4.512" />
        </g>
        <g>
          <path d="m22 7-2.244 1.43" />
          <path d="M9.62 11.848 2 7" />
        </g>
        <g clipPath={`url(#${id}-lid)`}>
          <path className="la-mail-clock__fx-lid" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
        </g>
      </g>
      <circle cx="17" cy="17" r="5" />
      <path d="M17 15.5v1.7l1 .625" />
      <circle className="la-mail-clock__fx-time" pathLength={1} cx="17" cy="17" r="2.25" strokeWidth={4.5} strokeLinecap="butt" />
    </svg>
  )
}

export default MailClockIcon
