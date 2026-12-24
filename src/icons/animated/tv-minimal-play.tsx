import { type SVGProps, useId } from 'react'

export interface TvMinimalPlayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Playing: the play button is pressed and springs back solid, and the light runs across the screen from left to
// right like the bar of a video, all the way to the end; then it leaves at the right and takes the ink of the
// button with it.
const css = `
.la-tv-minimal-play .la-tv-minimal-play__fx-light, .la-tv-minimal-play .la-tv-minimal-play__fx-solid { opacity: 0; }
.la-tv-minimal-play .la-tv-minimal-play__play { transform-box: view-box; transform-origin: 11.6px 10px; }
.la-tv-minimal-play:hover .la-tv-minimal-play__play, .la-tv-minimal-play.la-on .la-tv-minimal-play__play { animation: la-tv-minimal-play-press 1s both; }
.la-tv-minimal-play:hover .la-tv-minimal-play__fx-solid, .la-tv-minimal-play.la-on .la-tv-minimal-play__fx-solid { animation: la-tv-minimal-play-solid 1s both; }
.la-tv-minimal-play:hover .la-tv-minimal-play__fx-light, .la-tv-minimal-play.la-on .la-tv-minimal-play__fx-light { animation: la-tv-minimal-play-run 1s both; }
.la-tv-minimal-play:hover .la-tv-minimal-play__end, .la-tv-minimal-play.la-on .la-tv-minimal-play__end { animation: la-tv-minimal-play-end 1s both; }
@keyframes la-tv-minimal-play-press {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10%, 12% { transform: scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23% { transform: scale(1.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33%, 100% { transform: none; }
}
@keyframes la-tv-minimal-play-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  93.1%, 100% { opacity: 0; }
}
@keyframes la-tv-minimal-play-run {
  0% { opacity: 0; transform: translate(-21px, 0px); animation-timing-function: steps(1, end); }
  19% { opacity: 1; transform: translate(-21px, 0px); animation-timing-function: cubic-bezier(.4, .1, .5, 1); }
  61%, 68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93% { opacity: 1; transform: translate(21px, 0px); animation-timing-function: steps(1, end); }
  93.1%, 100% { opacity: 0; transform: translate(21px, 0px); }
}
@keyframes la-tv-minimal-play-end {
  0%, 68% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93% { transform: translate(21px, 0px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-tv-minimal-play .la-tv-minimal-play__play, .la-tv-minimal-play .la-tv-minimal-play__fx-solid, .la-tv-minimal-play .la-tv-minimal-play__fx-light, .la-tv-minimal-play .la-tv-minimal-play__end { animation: none !important; } }
`

export function TvMinimalPlayIcon({ size = 24, animate, className, ...props }: TvMinimalPlayIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cutId = `la-tv-minimal-play-cut-${uid}`
  const unlitId = `la-tv-minimal-play-unlit-${uid}`
  const glassId = `la-tv-minimal-play-glass-${uid}`
  const restId = `la-tv-minimal-play-rest-${uid}`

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
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={cutId}>
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path className="la-tv-minimal-play__play" fill="#000" stroke="#000" d="M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z" />
        </mask>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={unlitId}>
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path className="la-tv-minimal-play__fx-light" fill="#000" stroke="none" d="M1.5 3h21v14h-21z" />
        </mask>
        <clipPath id={glassId}>
          <path d="M2 4h20v12H2z" />
        </clipPath>
        <clipPath id={restId}>
          <path className="la-tv-minimal-play__end" d="M1.5 0h24v24h-24z" />
        </clipPath>
      </defs>
      <path d="M7 21h10" />
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <g mask={`url(#${unlitId})`}>
        <path className="la-tv-minimal-play__play" d="M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z" />
        <g clipPath={`url(#${restId})`}>
          <g className="la-tv-minimal-play__play">
            <path className="la-tv-minimal-play__fx-solid" fill="currentColor" d="M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z" />
          </g>
        </g>
      </g>
      <g clipPath={`url(#${glassId})`}>
        <g mask={`url(#${cutId})`}>
          <path className="la-tv-minimal-play__fx-light" fill="currentColor" stroke="none" d="M1.5 3h21v14h-21z" />
        </g>
      </g>
    </svg>
  )
}

export default TvMinimalPlayIcon
