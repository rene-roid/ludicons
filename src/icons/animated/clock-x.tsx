import { useId, type SVGProps } from 'react'

export interface ClockXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time runs out: the X rewinds off the corner as the clock starts again, the hands race round, the long one twice
// while the short one goes once, and a whole night passes over the dial, falling from above, the hands turning
// white in the dark, and sinking away again as they brake back onto the time shown; the instant they land, the X is
// slashed back in with two hard strokes (the forward one first), each knocking the clock the way it cuts: expired.
// Lucide draws both hands as one path, so two stand-ins do the turning.
const css = `
.la-clock-x .la-clock-x__fx-minute, .la-clock-x .la-clock-x__fx-hour, .la-clock-x .la-clock-x__min, .la-clock-x .la-clock-x__hr { transform-box: view-box; transform-origin: 12px 12px; }
.la-clock-x .la-clock-x__fx-minute, .la-clock-x .la-clock-x__fx-hour, .la-clock-x .la-clock-x__fx-night { opacity: 0; }
.la-clock-x:hover .la-clock-x__hands, .la-clock-x.la-on .la-clock-x__hands { animation: la-clock-x-hands-hide 1.5s both; }
.la-clock-x:hover .la-clock-x__fx-minute, .la-clock-x.la-on .la-clock-x__fx-minute { animation: la-clock-x-minute-show 1.5s both, la-clock-x-minute 1.5s both; }
.la-clock-x:hover .la-clock-x__fx-hour, .la-clock-x.la-on .la-clock-x__fx-hour { animation: la-clock-x-minute-show 1.5s both, la-clock-x-hour 1.5s both; }
.la-clock-x:hover .la-clock-x__fx-night, .la-clock-x.la-on .la-clock-x__fx-night { animation: la-clock-x-minute-show 1.5s both, la-clock-x-night 1.5s both; }
.la-clock-x:hover .la-clock-x__min, .la-clock-x.la-on .la-clock-x__min { animation: la-clock-x-minute 1.5s both; }
.la-clock-x:hover .la-clock-x__hr, .la-clock-x.la-on .la-clock-x__hr { animation: la-clock-x-hour 1.5s both; }
.la-clock-x:hover .la-clock-x__night, .la-clock-x.la-on .la-clock-x__night { animation: la-clock-x-night 1.5s both; }
.la-clock-x:hover .la-clock-x__body, .la-clock-x.la-on .la-clock-x__body { animation: la-clock-x-knock 1.5s both; }
.la-clock-x:hover .la-clock-x__cut-1, .la-clock-x.la-on .la-clock-x__cut-1 { animation: la-clock-x-cut-1 1.5s both; }
.la-clock-x:hover .la-clock-x__cut-2, .la-clock-x.la-on .la-clock-x__cut-2 { animation: la-clock-x-cut-2 1.5s both; }
@keyframes la-clock-x-hands-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.07% { opacity: 0; animation-timing-function: steps(1, end); }
  67.33%, 100% { opacity: 1; }
}
@keyframes la-clock-x-minute-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.07% { opacity: 1; animation-timing-function: steps(1, end); }
  67.33%, 100% { opacity: 0; }
}
@keyframes la-clock-x-minute {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  67.33% { transform: rotate(720deg); animation-timing-function: steps(1, end); }
  67.4%, 100% { transform: none; }
}
@keyframes la-clock-x-hour {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  67.33% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  67.4%, 100% { transform: none; }
}
@keyframes la-clock-x-night {
  0% { transform: translate(0px, -23.5px); animation-timing-function: linear; }
  13.47% { transform: translate(0px, -23.5px); animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  29.6% { transform: none; animation-timing-function: linear; }
  41.73% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  58.6% { transform: translate(0px, 23.5px); animation-timing-function: steps(1, end); }
  67.33%, 100% { transform: none; }
}
@keyframes la-clock-x-cut-1 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  6.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  79.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: linear; }
  83.33%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-clock-x-cut-2 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  6.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  67.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .97; animation-timing-function: linear; }
  71.33%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-clock-x-knock {
  0%, 67.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.33% { transform: translate(-.9px, .9px); animation-timing-function: linear; }
  73.33% { transform: translate(-.9px, .9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83.33% { transform: translate(.9px, .9px); animation-timing-function: linear; }
  85.33% { transform: translate(.9px, .9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clock-x .la-clock-x__hands, .la-clock-x .la-clock-x__fx-minute, .la-clock-x .la-clock-x__fx-hour, .la-clock-x .la-clock-x__fx-night, .la-clock-x .la-clock-x__min, .la-clock-x .la-clock-x__hr, .la-clock-x .la-clock-x__night, .la-clock-x .la-clock-x__body, .la-clock-x .la-clock-x__cut-1, .la-clock-x .la-clock-x__cut-2 { animation: none !important; } }
`

export function ClockXIcon({ size = 24, animate, className, ...props }: ClockXIconProps) {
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
      className={`la-clock-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-clock-x-day-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path className="la-clock-x__night" fill="#000" stroke="none" d="M0 0h24v24H0z" />
        </mask>
        <mask id={`la-clock-x-dark-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
          <path className="la-clock-x__hr" stroke="#000" d="M12 12l3.034 1.517" />
          <path className="la-clock-x__min" stroke="#000" d="M12 6v6" />
        </mask>
      </defs>
      <g className="la-clock-x__body">
        <path d="M13 21.95A10 10 0 1 1 21.95 13" />
        <path className="la-clock-x__hands" d="M12 6v6l3.034 1.517" />
      </g>
      {/* the stand-ins and the night are gone by the time the X knocks the clock, so they stay out of the knock */}
      <g mask={`url(#la-clock-x-day-${uid})`}>
        <path className="la-clock-x__fx-hour" d="M12 12l3.034 1.517" />
        <path className="la-clock-x__fx-minute" d="M12 6v6" />
      </g>
      <g mask={`url(#la-clock-x-dark-${uid})`}>
        <path className="la-clock-x__fx-night" fill="currentColor" stroke="none" d="M0 0h24v24H0z" />
      </g>
      <path className="la-clock-x__cut-1" pathLength={1} d="m17 17 5 5" />
      <path className="la-clock-x__cut-2" pathLength={1} d="m22 17-5 5" />
    </svg>
  )
}

export default ClockXIcon
