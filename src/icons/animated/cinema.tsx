import { type SVGProps, useId } from 'react'

export interface CinemaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The show starts: the curtains sweep shut across the screen, wait a beat and sweep open again on the play
// button, which is solid now: the film is running; then its ink runs out through the tip.
const css = `
.la-cinema .la-cinema__fx-run, .la-cinema .la-cinema__fx-cloth { opacity: 0; }
.la-cinema .la-cinema__fx-cloth-left { transform: translateX(-10px); }
.la-cinema .la-cinema__fx-cloth-right { transform: translateX(10px); }
.la-cinema:hover .la-cinema__fx-cloth-left, .la-cinema.la-on .la-cinema__fx-cloth-left { animation: la-cinema-left 0.98s both; }
.la-cinema:hover .la-cinema__fx-cloth-right, .la-cinema.la-on .la-cinema__fx-cloth-right { animation: la-cinema-right 0.98s both; }
.la-cinema:hover .la-cinema__fx-cloth, .la-cinema.la-on .la-cinema__fx-cloth { animation: la-cinema-cloth 0.98s both; }
.la-cinema:hover .la-cinema__fx-run, .la-cinema.la-on .la-cinema__fx-run { animation: la-cinema-run 0.98s both; }
@keyframes la-cinema-left {
  0% { transform: translate(-10px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.53%, 40.82% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.51%, 100% { transform: translate(-10px, 0px); }
}
@keyframes la-cinema-right {
  0% { transform: translate(10px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.53%, 40.82% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.51%, 100% { transform: translate(10px, 0px); }
}
@keyframes la-cinema-cloth {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  99.49%, 100% { opacity: 0; }
}
@keyframes la-cinema-run {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  30.61% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  77.55% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.9% { opacity: 1; transform: translate(7px, 0px); animation-timing-function: steps(1, end); }
  95.41%, 100% { opacity: 0; transform: translate(7px, 0px); }
}
@media (prefers-reduced-motion: reduce) { .la-cinema .la-cinema__fx-cloth-left, .la-cinema .la-cinema__fx-cloth-right, .la-cinema .la-cinema__fx-cloth, .la-cinema .la-cinema__fx-run { animation: none !important; } }
`

export function CinemaIcon({ size = 24, animate, className, ...props }: CinemaIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const screenId = `la-cinema-screen-${uid}`
  const playId = `la-cinema-play-${uid}`
  const bareId = `la-cinema-bare-${uid}`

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
      className={`la-cinema${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={screenId}>
          <path d="M2.5 2.5h19v13h-19z" />
        </clipPath>
        <clipPath id={playId}>
          <path d="M15.03 8.44a.65.65 0 0 1 0 1.12l-4.06 2.35a.64.64 0 0 1-.97-.56v-4.7a.647.647 0 0 1 .96-.56z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={bareId}>
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path className="la-cinema__fx-cloth-left" d="M2 2h10.1v14H2z" fill="#000" stroke="none" />
          <path className="la-cinema__fx-cloth-right" d="M12 2h10v14H12z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M14 22a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2" />
      <g mask={`url(#${bareId})`}>
        <path d="M15.03 8.44a.65.65 0 0 1 0 1.12l-4.06 2.35a.64.64 0 0 1-.97-.56v-4.7a.647.647 0 0 1 .96-.56z" />
        <g clipPath={`url(#${playId})`}>
          <path className="la-cinema__fx-run" fill="currentColor" stroke="none" d="M9 5h7v8H9z" />
        </g>
      </g>
      <path d="M2 22a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2" />
      <g className="la-cinema__fx-cloth" clipPath={`url(#${screenId})`} fill="currentColor" stroke="none">
        <path className="la-cinema__fx-cloth-left" d="M2 2h5v14H2zM7.9 2h3.6v14H7.9z" />
        <path className="la-cinema__fx-cloth-right" d="M12.5 2h3.6v14h-3.6zM17 2h5v14h-5z" />
      </g>
      <rect x="2" y="2" width="20" height="14" rx="2" />
    </svg>
  )
}

export default CinemaIcon
