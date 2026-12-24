import { type SVGProps, useId } from 'react'

export interface TvMinimalPlayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Action film: play is pressed, the triangle fills up, kicks and clears the screen, and a car tears across it with a
// police car right behind, its light flashing; when they are gone the button is back, solid, and empties through its
// tip.
const css = `
.la-tv-minimal-play .la-tv-minimal-play__fx-fill { opacity: 0; transform: translateX(-7px); }
.la-tv-minimal-play .la-tv-minimal-play__fx-body { opacity: 0; }
.la-tv-minimal-play .la-tv-minimal-play__fx-light { opacity: 0; }
.la-tv-minimal-play:hover .la-tv-minimal-play__fx-fill, .la-tv-minimal-play.la-on .la-tv-minimal-play__fx-fill { animation: la-tv-minimal-play-fill 1.45s both; }
.la-tv-minimal-play:hover .la-tv-minimal-play__play, .la-tv-minimal-play.la-on .la-tv-minimal-play__play { animation: la-tv-minimal-play-kick 1.45s both; }
.la-tv-minimal-play:hover .la-tv-minimal-play__car, .la-tv-minimal-play.la-on .la-tv-minimal-play__car { animation: la-tv-minimal-play-flee 1.45s both; }
.la-tv-minimal-play:hover .la-tv-minimal-play__cop, .la-tv-minimal-play.la-on .la-tv-minimal-play__cop { animation: la-tv-minimal-play-chase 1.45s both; }
.la-tv-minimal-play:hover .la-tv-minimal-play__fx-light, .la-tv-minimal-play.la-on .la-tv-minimal-play__fx-light { animation: la-tv-minimal-play-flash 1.45s both; }
.la-tv-minimal-play:hover .la-tv-minimal-play__fx-body, .la-tv-minimal-play.la-on .la-tv-minimal-play__fx-body { animation: la-tv-minimal-play-body-show 1.45s both; }
@keyframes la-tv-minimal-play-fill {
  0% { opacity: 1; transform: translate(-7px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.66% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  81.38% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.55%, 100% { opacity: 1; transform: translate(7px, 0px); }
}
@keyframes la-tv-minimal-play-kick {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  8.28% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.1% { opacity: 1; transform: translate(1.6px, 0px); animation-timing-function: linear; }
  17.24% { opacity: 1; transform: translate(1.6px, 0px); animation-timing-function: steps(1, end); }
  18.34% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  76.55%, 100% { opacity: 1; transform: none; }
}
@keyframes la-tv-minimal-play-flee {
  0% { transform: translate(-10px, 0px); animation-timing-function: linear; }
  18.62% { transform: translate(-10px, 0px); animation-timing-function: linear; }
  55.17% { transform: translate(22px, 0px); animation-timing-function: steps(1, end); }
  82.76%, 100% { transform: none; }
}
@keyframes la-tv-minimal-play-chase {
  0% { transform: translate(-10px, 0px); animation-timing-function: linear; }
  35.86% { transform: translate(-10px, 0px); animation-timing-function: linear; }
  74.48% { transform: translate(22px, 0px); animation-timing-function: steps(1, end); }
  82.76%, 100% { transform: none; }
}
@keyframes la-tv-minimal-play-flash {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  35.86% { opacity: 1; animation-timing-function: steps(1, end); }
  40.69% { opacity: 0; animation-timing-function: steps(1, end); }
  45.52% { opacity: 1; animation-timing-function: steps(1, end); }
  50.34% { opacity: 0; animation-timing-function: steps(1, end); }
  55.17% { opacity: 1; animation-timing-function: steps(1, end); }
  60% { opacity: 0; animation-timing-function: steps(1, end); }
  64.83% { opacity: 1; animation-timing-function: steps(1, end); }
  69.66%, 100% { opacity: 0; }
}
@keyframes la-tv-minimal-play-body-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.62% { opacity: 1; animation-timing-function: steps(1, end); }
  75.17%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-tv-minimal-play .la-tv-minimal-play__fx-fill, .la-tv-minimal-play .la-tv-minimal-play__play, .la-tv-minimal-play .la-tv-minimal-play__car, .la-tv-minimal-play .la-tv-minimal-play__cop, .la-tv-minimal-play .la-tv-minimal-play__fx-light, .la-tv-minimal-play .la-tv-minimal-play__fx-body { animation: none !important; } }
`

export function TvMinimalPlayIcon({ size = 24, animate, className, ...props }: TvMinimalPlayIconProps) {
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
      className={`la-tv-minimal-play${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-tv-minimal-play-tri-${uid}`}>
          <path d="M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z" />
        </clipPath>
        <clipPath id={`la-tv-minimal-play-screen-${uid}`}>
          <path d="M3 3h18v14H3z" />
        </clipPath>
      </defs>
      <g className="la-tv-minimal-play__play">
        <g clipPath={`url(#la-tv-minimal-play-tri-${uid})`}>
          <path className="la-tv-minimal-play__fx-fill" fill="currentColor" stroke="none" d="M9.5 6h7v8h-7z" />
        </g>
        <path d="M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z" />
      </g>
      <g clipPath={`url(#la-tv-minimal-play-screen-${uid})`} fill="currentColor" stroke="none">
        <g className="la-tv-minimal-play__car">
          <g transform="translate(0 8.4)">
            <path className="la-tv-minimal-play__fx-body" fillRule="evenodd" d="M0 6V3.9c0-.6.4-1 .9-1.1l1.7-.4L4 .6C4.3.2 4.7 0 5.2 0h2c.5 0 .9.2 1.2.5l1.7 1.9 1.3.3c.5.1.8.5.8 1V6zM4.9 1.3 3.9 2.6h1.9V1.3zM6.9 1.3v1.3h2L7.9 1.3z" />
            <circle className="la-tv-minimal-play__fx-body" cx="2.9" cy="6" r="1.5" />
            <circle className="la-tv-minimal-play__fx-body" cx="9.1" cy="6" r="1.5" />
          </g>
        </g>
        <g className="la-tv-minimal-play__cop">
          <g transform="translate(0 8.4)">
            <path className="la-tv-minimal-play__fx-body" fillRule="evenodd" d="M0 6V3.9c0-.6.4-1 .9-1.1l1.7-.4L4 .6C4.3.2 4.7 0 5.2 0h2c.5 0 .9.2 1.2.5l1.7 1.9 1.3.3c.5.1.8.5.8 1V6zM4.9 1.3 3.9 2.6h1.9V1.3zM6.9 1.3v1.3h2L7.9 1.3z" />
            <circle className="la-tv-minimal-play__fx-body" cx="2.9" cy="6" r="1.5" />
            <circle className="la-tv-minimal-play__fx-body" cx="9.1" cy="6" r="1.5" />
            <path className="la-tv-minimal-play__fx-body" d="M4.7.4v-1a1.5 1.5 0 0 1 3 0v.8z" />
            <path className="la-tv-minimal-play__fx-light" fill="none" stroke="currentColor" strokeWidth="1.3" d="M3.2-1.2 2.2-2M9.2-1.2l1-.8" />
          </g>
        </g>
      </g>
      <path d="M7 21h10" />
      <rect width="20" height="14" x="2" y="3" rx="2" />
    </svg>
  )
}

export default TvMinimalPlayIcon
