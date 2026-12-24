import { type SVGProps, useId } from 'react'

export interface VolleyballIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spike! The ball is set high up over the net, a little player leaps up behind it, winds the arm back and smashes it
// steeply down over the net; it slams into the floor on the other side and bounces up, back to you. A hole the size
// of the ball keeps the court behind it.
const css = `
.la-volleyball .la-volleyball__ball, .la-volleyball .la-volleyball__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-volleyball .la-volleyball__fx-court { opacity: 0; }
.la-volleyball .la-volleyball__fx-court-arm { transform-box: view-box; transform-origin: 4.4px 15.4px; }
.la-volleyball .la-volleyball__fx-court-kick { opacity: 0; }
.la-volleyball .la-volleyball__fx-court-bang { opacity: 0; }
.la-volleyball:hover .la-volleyball__ball, .la-volleyball.la-on .la-volleyball__ball { animation: la-volleyball-ball 1.15s both; }
.la-volleyball:hover .la-volleyball__hole, .la-volleyball.la-on .la-volleyball__hole { animation: la-volleyball-ball 1.15s both; }
.la-volleyball:hover .la-volleyball__fx-court, .la-volleyball.la-on .la-volleyball__fx-court { animation: la-volleyball-court-show 1.15s both; }
.la-volleyball:hover .la-volleyball__fx-court-player, .la-volleyball.la-on .la-volleyball__fx-court-player { animation: la-volleyball-leap 1.15s both; }
.la-volleyball:hover .la-volleyball__fx-court-arm, .la-volleyball.la-on .la-volleyball__fx-court-arm { animation: la-volleyball-smash 1.15s both; }
.la-volleyball:hover .la-volleyball__fx-court-stand, .la-volleyball.la-on .la-volleyball__fx-court-stand { animation: la-volleyball-court-stand-hide 1.15s both; }
.la-volleyball:hover .la-volleyball__fx-court-kick, .la-volleyball.la-on .la-volleyball__fx-court-kick { animation: la-volleyball-court-kick-show 1.15s both; }
.la-volleyball:hover .la-volleyball__fx-court-bang, .la-volleyball.la-on .la-volleyball__fx-court-bang { animation: la-volleyball-court-bang-show 1.15s both; }
@keyframes la-volleyball-ball {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { transform: translate(-1.6px, -8px) rotate(-150deg) scale(0.29); animation-timing-function: linear; }
  28.7% { transform: translate(-1.6px, -7.7px) rotate(-170deg) scale(0.29); animation-timing-function: linear; }
  38.26% { transform: translate(8.4px, 6.9px) rotate(40deg) scale(0.29); animation-timing-function: linear; }
  40.87% { transform: translate(8.4px, 6.9px) rotate(50deg) scale(0.29); animation-timing-function: cubic-bezier(.25, .55, .45, 1); }
  92.17% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  92.26%, 100% { transform: none; }
}
@keyframes la-volleyball-court-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.17% { opacity: 1; animation-timing-function: steps(1, end); }
  55.65%, 100% { opacity: 0; }
}
@keyframes la-volleyball-leap {
  0% { transform: none; animation-timing-function: linear; }
  11.3% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.09% { transform: translate(1px, -6px); animation-timing-function: linear; }
  32.17% { transform: translate(1.2px, -5.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.48%, 100% { transform: translate(1.4px, 0px); }
}
@keyframes la-volleyball-smash {
  0% { transform: rotate(60deg); animation-timing-function: linear; }
  11.3% { transform: rotate(60deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.48% { transform: rotate(-95deg); animation-timing-function: linear; }
  25.22% { transform: rotate(-95deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.13% { transform: none; animation-timing-function: linear; }
  34.78%, 100% { transform: rotate(80deg); }
}
@keyframes la-volleyball-court-stand-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  13.91% { opacity: 0; animation-timing-function: steps(1, end); }
  42.61%, 100% { opacity: 1; }
}
@keyframes la-volleyball-court-kick-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.91% { opacity: 1; animation-timing-function: steps(1, end); }
  42.61%, 100% { opacity: 0; }
}
@keyframes la-volleyball-court-bang-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38.26% { opacity: 1; animation-timing-function: steps(1, end); }
  51.3%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-volleyball .la-volleyball__ball, .la-volleyball .la-volleyball__hole, .la-volleyball .la-volleyball__fx-court, .la-volleyball .la-volleyball__fx-court-player, .la-volleyball .la-volleyball__fx-court-arm, .la-volleyball .la-volleyball__fx-court-stand, .la-volleyball .la-volleyball__fx-court-kick, .la-volleyball .la-volleyball__fx-court-bang { animation: none !important; } }
`

export function VolleyballIcon({ size = 24, animate, className, ...props }: VolleyballIconProps) {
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
      className={`la-volleyball${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-volleyball-behind-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <circle className="la-volleyball__hole" cx="12" cy="12" r="12.6" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-volleyball-behind-${uid})`}>
        <g className="la-volleyball__fx-court">
          <path className="la-volleyball__fx-court-net" d="M12.6 22V13.2" />
          <g className="la-volleyball__fx-court-player">
            <circle className="la-volleyball__fx-court-head" cx="4.4" cy="12.4" r="1.9" fill="currentColor" stroke="none" />
            <path className="la-volleyball__fx-court-body" strokeWidth={1.8} d="M4.4 14.8v3.4" />
            <path className="la-volleyball__fx-court-arm" strokeWidth={1.8} d="M4.4 15.4 7.4 11.6" />
            <path className="la-volleyball__fx-court-stand" strokeWidth={1.8} d="m2.8 22 1.6-3.8L6 22" />
            <path className="la-volleyball__fx-court-kick" strokeWidth={1.8} d="M1.6 20.4 4.4 18.2 4 21.6" />
          </g>
          <path className="la-volleyball__fx-court-bang" d="M15.8 20.4 15 22M15.8 16.6l-1.4-1" />
        </g>
      </g>
      <g className="la-volleyball__ball">
        <path d="M11 7a16 16 20 0 1 10.98 4.362" />
        <path d="M12 12a13 13 0 0 1-8.66 5" />
        <path d="M16.83 13.634a16 16 0 0 1-9.267 7.328" />
        <path d="M20.66 17A13 13 0 0 0 12 12a13 13 0 0 1 0-10" />
        <path d="M8.17 15.366a16 16 0 0 1-1.713-11.69" />
        <circle cx="12" cy="12" r="10" />
      </g>
    </svg>
  )
}

export default VolleyballIcon
