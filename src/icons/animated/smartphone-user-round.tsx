import { type SVGProps, useId } from 'react'

export interface SmartphoneUserRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signed in on the phone: the person in front drops out of view and comes back up, head first and shoulders just behind,
// and a tick is flicked onto the screen for them.
const css = `
.la-smartphone-user-round .la-smartphone-user-round__fx-tick { opacity: 0; }
.la-smartphone-user-round:hover .la-smartphone-user-round__head, .la-smartphone-user-round.la-on .la-smartphone-user-round__head { animation: la-smartphone-user-round-head 1.05s both; }
.la-smartphone-user-round:hover .la-smartphone-user-round__shoulders, .la-smartphone-user-round.la-on .la-smartphone-user-round__shoulders { animation: la-smartphone-user-round-shoulders 1.05s both; }
.la-smartphone-user-round:hover .la-smartphone-user-round__fx-tick, .la-smartphone-user-round.la-on .la-smartphone-user-round__fx-tick { animation: la-smartphone-user-round-fx-tick 1.05s both; }
@keyframes la-smartphone-user-round-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { transform: translateY(12px); animation-timing-function: steps(1, end); }
  24.762% { transform: translateY(12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.19%, 100% { transform: none; }
}
@keyframes la-smartphone-user-round-shoulders {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { transform: translateY(12px); animation-timing-function: steps(1, end); }
  29.524% { transform: translateY(7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.905%, 100% { transform: none; }
}
@keyframes la-smartphone-user-round-fx-tick {
  0% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: .9; animation-timing-function: steps(1, end); }
  47.619% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.952% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  80.952% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  93.333% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  93.429%, 100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: -.95; }
}
@media (prefers-reduced-motion: reduce) { .la-smartphone-user-round .la-smartphone-user-round__head, .la-smartphone-user-round .la-smartphone-user-round__shoulders, .la-smartphone-user-round .la-smartphone-user-round__fx-tick { animation: none !important; } }
`

export function SmartphoneUserRoundIcon({ size = 24, animate, className, ...props }: SmartphoneUserRoundIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-smartphone-user-round${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-smartphone-user-round-above-${uid}`}>
          <path d="M0 0h24v23H0z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#la-smartphone-user-round-above-${uid})`}>
        <path className="la-smartphone-user-round__shoulders" d="M21 22a4 4 0 0 0-8 0" />
        <circle className="la-smartphone-user-round__head" cx="17" cy="15" r="3" />
      </g>
      <path className="la-smartphone-user-round__fx-tick" d="m7.5 8.5 2 2 3.5-3.5" pathLength={1} />
      <path d="M9 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4" />
      <path d="M10 18h.01" />
    </svg>
  )
}

export default SmartphoneUserRoundIcon
