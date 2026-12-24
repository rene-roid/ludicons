import { type SVGProps, useId } from 'react'

export interface MonitorPlayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Film night: play is pressed, the triangle fills up and gives a kick, and the picture opens out of it like an iris;
// the leader of the film counts down in white, three, two, one, and the iris closes again on the solid button, which
// empties through its tip.
const css = `
.la-monitor-play .la-monitor-play__fx-fill { opacity: 0; transform: translateX(-7px); }
.la-monitor-play .la-monitor-play__fx-iris { opacity: 0; transform-box: view-box; transform-origin: 12px 10px; }
.la-monitor-play .la-monitor-play__fx-three { opacity: 0; }
.la-monitor-play .la-monitor-play__fx-two { opacity: 0; }
.la-monitor-play .la-monitor-play__fx-one { opacity: 0; }
.la-monitor-play:hover .la-monitor-play__fx-fill, .la-monitor-play.la-on .la-monitor-play__fx-fill { animation: la-monitor-play-fill 1.45s both; }
.la-monitor-play:hover .la-monitor-play__play, .la-monitor-play.la-on .la-monitor-play__play { animation: la-monitor-play-kick 1.45s both; }
.la-monitor-play:hover .la-monitor-play__fx-iris, .la-monitor-play.la-on .la-monitor-play__fx-iris { animation: la-monitor-play-iris 1.45s both; }
.la-monitor-play:hover .la-monitor-play__button, .la-monitor-play.la-on .la-monitor-play__button { animation: la-monitor-play-away 1.45s both; }
.la-monitor-play:hover .la-monitor-play__fx-three, .la-monitor-play.la-on .la-monitor-play__fx-three { animation: la-monitor-play-three-show 1.45s both; }
.la-monitor-play:hover .la-monitor-play__fx-two, .la-monitor-play.la-on .la-monitor-play__fx-two { animation: la-monitor-play-two-show 1.45s both; }
.la-monitor-play:hover .la-monitor-play__fx-one, .la-monitor-play.la-on .la-monitor-play__fx-one { animation: la-monitor-play-one-show 1.45s both; }
@keyframes la-monitor-play-fill {
  0% { opacity: 1; transform: translateX(-7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.66% { opacity: 1; transform: none; animation-timing-function: linear; }
  81.38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.93%, 100% { opacity: 1; transform: translateX(7px); }
}
@keyframes la-monitor-play-kick {
  0% { transform: none; animation-timing-function: linear; }
  8.28% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.1% { transform: translate(1.4px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.38%, 100% { transform: none; }
}
@keyframes la-monitor-play-iris {
  0% { opacity: 0; transform: scale(.32); animation-timing-function: steps(1, end); }
  17.24% { opacity: 1; transform: scale(.32); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  26.9% { opacity: 1; transform: none; animation-timing-function: linear; }
  69.66% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  79.31% { opacity: 1; transform: scale(.32); animation-timing-function: steps(1, end); }
  80.41%, 100% { opacity: 0; transform: scale(.32); }
}
@keyframes la-monitor-play-away {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  26.9% { opacity: 0; animation-timing-function: steps(1, end); }
  69.66%, 100% { opacity: 1; }
}
@keyframes la-monitor-play-three-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  27.59% { opacity: 1; animation-timing-function: steps(1, end); }
  40.69%, 100% { opacity: 0; }
}
@keyframes la-monitor-play-two-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  42.07% { opacity: 1; animation-timing-function: steps(1, end); }
  55.17%, 100% { opacity: 0; }
}
@keyframes la-monitor-play-one-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  56.55% { opacity: 1; animation-timing-function: steps(1, end); }
  69.66%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-play .la-monitor-play__fx-fill, .la-monitor-play .la-monitor-play__play, .la-monitor-play .la-monitor-play__fx-iris, .la-monitor-play .la-monitor-play__button, .la-monitor-play .la-monitor-play__fx-three, .la-monitor-play .la-monitor-play__fx-two, .la-monitor-play .la-monitor-play__fx-one { animation: none !important; } }
`

export function MonitorPlayIcon({ size = 24, animate, className, ...props }: MonitorPlayIconProps) {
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
      className={`la-monitor-play${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-monitor-play-tri-${uid}`}>
          <path d="M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z" />
        </clipPath>
        <clipPath id={`la-monitor-play-screen-${uid}`}>
          <rect x="2" y="3" width="20" height="14" rx="2" />
        </clipPath>
        <mask id={`la-monitor-play-count-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g stroke="#000" strokeWidth="2">
            <path className="la-monitor-play__fx-three" d="M9.2 6.4h5.3L11.6 9.3a2.4 2.4 0 1 1-2.5 3.5" />
            <path className="la-monitor-play__fx-two" d="M9.3 8.1a2.7 2.3 0 1 1 4.6 1.5L9.2 13.8h5.6" />
            <path className="la-monitor-play__fx-one" d="M9.8 7.9 12.3 6.2v7.6M9.6 13.8h5.2" />
          </g>
        </mask>
      </defs>
      <g className="la-monitor-play__play">
        <g className="la-monitor-play__button">
          <g clipPath={`url(#la-monitor-play-tri-${uid})`}>
            <path className="la-monitor-play__fx-fill" fill="currentColor" stroke="none" d="M9.5 6h7v8h-7z" />
          </g>
          <path d="M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z" />
        </g>
      </g>
      <g mask={`url(#la-monitor-play-count-${uid})`}>
        <g clipPath={`url(#la-monitor-play-screen-${uid})`}>
          <circle className="la-monitor-play__fx-iris" cx="12" cy="10" r="12.6" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path d="M12 17v4" />
      <path d="M8 21h8" />
      <rect x="2" y="3" width="20" height="14" rx="2" />
    </svg>
  )
}

export default MonitorPlayIcon
