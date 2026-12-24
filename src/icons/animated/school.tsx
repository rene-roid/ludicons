import { type SVGProps, useId } from 'react'

export interface SchoolIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Break time: the clock on the front turns into the school bell, which swings hard from side to side and rings, each
// stroke throwing a sound wave out over the roof on its side; then a pupil bursts out of the door and jumps for joy
// twice, arms in the air, and runs in again.
const css = `
.la-school .la-school__fx-bell, .la-school .la-school__fx-clapper { transform-box: view-box; transform-origin: 12px 4.8px; }
.la-school .la-school__fx-bell { opacity: 0; }
.la-school .la-school__fx-clapper { opacity: 0; }
.la-school .la-school__fx-wave-l { opacity: 0; }
.la-school .la-school__fx-wave-r { opacity: 0; }
.la-school .la-school__fx-up, .la-school .la-school__fx-down, .la-school .la-school__fx-gap { transform-box: view-box; transform-origin: 12px 21px; }
.la-school .la-school__fx-face { opacity: 0; }
.la-school .la-school__fx-face { transform-box: view-box; transform-origin: 12px 21px; }
.la-school .la-school__fx-down { opacity: 0; }
.la-school .la-school__fx-up { opacity: 0; }
.la-school .la-school__fx-gap { opacity: 0; }
.la-school:hover .la-school__clock, .la-school.la-on .la-school__clock { animation: la-school-away 1.35s both; }
.la-school:hover .la-school__fx-bell, .la-school.la-on .la-school__fx-bell { animation: la-school-bell-show 1.35s both, la-school-swing 1.35s both; }
.la-school:hover .la-school__fx-clapper, .la-school.la-on .la-school__fx-clapper { animation: la-school-clapper-show 1.35s both, la-school-clap 1.35s both; }
.la-school:hover .la-school__fx-wave-l, .la-school.la-on .la-school__fx-wave-l { animation: la-school-wave-l 1.35s both; }
.la-school:hover .la-school__fx-wave-r, .la-school.la-on .la-school__fx-wave-r { animation: la-school-wave-r 1.35s both; }
.la-school:hover .la-school__fx-up, .la-school.la-on .la-school__fx-up { animation: la-school-joy 1.35s both, la-school-up-show 1.35s both; }
.la-school:hover .la-school__fx-down, .la-school.la-on .la-school__fx-down { animation: la-school-joy 1.35s both, la-school-down-show 1.35s both; }
.la-school:hover .la-school__fx-face, .la-school.la-on .la-school__fx-face { animation: la-school-joy 1.35s both, la-school-face-show 1.35s both; }
.la-school:hover .la-school__fx-gap, .la-school.la-on .la-school__fx-gap { animation: la-school-joy 1.35s both, la-school-gap-show 1.35s both; }
@keyframes la-school-away {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.7% { opacity: 0; animation-timing-function: steps(1, end); }
  95.93%, 100% { opacity: 1; }
}
@keyframes la-school-bell-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.7% { opacity: 1; animation-timing-function: steps(1, end); }
  48.89%, 100% { opacity: 0; }
}
@keyframes la-school-clapper-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.7% { opacity: 1; animation-timing-function: steps(1, end); }
  48.89%, 100% { opacity: 0; }
}
@keyframes la-school-swing {
  0% { transform: none; animation-timing-function: linear; }
  3.7% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.85% { transform: rotate(15deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.96% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.07% { transform: rotate(15deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.96% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.89%, 100% { transform: none; }
}
@keyframes la-school-clap {
  0% { transform: none; animation-timing-function: linear; }
  3.7% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.07% { transform: rotate(22.5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.19% { transform: rotate(-22.5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.3% { transform: rotate(22.5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.19% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.89%, 100% { transform: none; }
}
@keyframes la-school-wave-l {
  0% { opacity: 0; transform: translate(1.4px, 0px); animation-timing-function: steps(1, end); }
  12.59% { opacity: 1; transform: translate(1.4px, 0px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  20.74% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  25.93% { opacity: 0; transform: translate(1.4px, 0px); animation-timing-function: steps(1, end); }
  34.81% { opacity: 1; transform: translate(1.4px, 0px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  42.96% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  48.15%, 100% { opacity: 0; transform: translate(1.4px, 0px); }
}
@keyframes la-school-wave-r {
  0% { opacity: 0; transform: translate(-1.4px, 0px); animation-timing-function: steps(1, end); }
  23.7% { opacity: 1; transform: translate(-1.4px, 0px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  31.85% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  37.04% { opacity: 0; transform: translate(-1.4px, 0px); animation-timing-function: steps(1, end); }
  43.7% { opacity: 1; transform: translate(-1.4px, 0px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  51.85% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  57.04%, 100% { opacity: 0; transform: translate(-1.4px, 0px); }
}
@keyframes la-school-joy {
  0% { transform: translateY(0px) scale(0.45); animation-timing-function: linear; }
  48.15% { transform: translateY(0px) scale(0.45); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  56.3% { transform: translateY(0px) scale(1); animation-timing-function: linear; }
  59.26% { transform: translateY(0px) scale(1); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  65.93% { transform: translateY(-2.4px) scale(1); animation-timing-function: cubic-bezier(.6, .3, .8, .6); }
  71.85% { transform: translateY(0px) scale(1); animation-timing-function: linear; }
  74.07% { transform: translateY(0px) scale(1); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  80.74% { transform: translateY(-2.4px) scale(1); animation-timing-function: cubic-bezier(.6, .3, .8, .6); }
  86.67% { transform: translateY(0px) scale(1); animation-timing-function: linear; }
  88.89% { transform: translateY(0px) scale(1); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  95.56% { transform: translateY(0px) scale(0.45); animation-timing-function: steps(1, end); }
  97.04%, 100% { transform: none; }
}
@keyframes la-school-face-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  48.15% { opacity: 1; animation-timing-function: steps(1, end); }
  95.56%, 100% { opacity: 0; }
}
@keyframes la-school-down-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  48.15% { opacity: 1; animation-timing-function: steps(1, end); }
  59.26% { opacity: 0; animation-timing-function: steps(1, end); }
  71.85% { opacity: 1; animation-timing-function: steps(1, end); }
  74.07% { opacity: 0; animation-timing-function: steps(1, end); }
  86.67% { opacity: 1; animation-timing-function: steps(1, end); }
  95.56%, 100% { opacity: 0; }
}
@keyframes la-school-up-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  59.26% { opacity: 1; animation-timing-function: steps(1, end); }
  71.85% { opacity: 0; animation-timing-function: steps(1, end); }
  74.07% { opacity: 1; animation-timing-function: steps(1, end); }
  86.67%, 100% { opacity: 0; }
}
@keyframes la-school-gap-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  48.15% { opacity: 1; animation-timing-function: steps(1, end); }
  95.56%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-school .la-school__clock, .la-school .la-school__fx-bell, .la-school .la-school__fx-clapper, .la-school .la-school__fx-wave-l, .la-school .la-school__fx-wave-r, .la-school .la-school__fx-up, .la-school .la-school__fx-down, .la-school .la-school__fx-face, .la-school .la-school__fx-gap { animation: none !important; } }
`

export function SchoolIcon({ size = 24, animate, className, ...props }: SchoolIconProps) {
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
      className={`la-school${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-school-room-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path className="la-school__fx-gap" fill="#000" stroke="#000" strokeWidth="4.2" d="M12 15.6v2M10 21l2-3.4 2 3.4M8.4 12.2 12 15.6l3.6-3.4M12 11.2v.1" />
        </mask>
      </defs>
      <g mask={`url(#la-school-room-${uid})`}>
        <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
        <path d="M18 4.933V21" />
        <path d="m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6" />
        <path d="m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11" />
        <path d="M6 4.933V21" />
        <circle className="la-school__clock" cx="12" cy="9" r="2" />
      </g>
      <circle className="la-school__fx-clapper" cx="12" cy="12.9" r="1.1" fill="currentColor" stroke="none" />
      <path className="la-school__fx-bell" fill="currentColor" stroke="none" d="M12 4.4a.9.9 0 0 1 .9.8 2.8 2.8 0 0 1 2 2.7c0 1.7.4 2.6 1.1 3.3a.6.6 0 0 1-.4 1H8.4a.6.6 0 0 1-.4-1c.7-.7 1.1-1.6 1.1-3.3a2.8 2.8 0 0 1 2-2.7.9.9 0 0 1 .9-.8z" />
      <path className="la-school__fx-wave-l" d="M2.5 8.3a9 9 0 0 0-.5 3" />
      <path className="la-school__fx-wave-r" d="M21.5 8.3a9 9 0 0 1 .5 3" />
      <path className="la-school__fx-down" d="M12 15.6v2M10 21l2-3.4 2 3.4M9 17.4 12 15.2l3 2.2" />
      <path className="la-school__fx-up" d="M12 15.6v2M10 21l2-3.4 2 3.4M8.4 12.2 12 15.6l3.6-3.4" />
      <circle className="la-school__fx-face" cx="12" cy="11.2" r="1.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default SchoolIcon
