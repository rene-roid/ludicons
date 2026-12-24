import { type SVGProps, useId } from 'react'

export interface ClockExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time flies: the hands race round, the long one twice while the short one goes once, and a whole night passes over
// the dial, falling from above, the hands turning white in the dark, and sinking away again as they brake back onto
// the time shown; and there the exclamation mark, which has been crouching over its dot, springs to attention and
// stamps: it is time! Lucide draws both hands as one path, so two stand-ins do the turning.
const css = `
.la-clock-exclamation-point .la-clock-exclamation-point__fx-minute, .la-clock-exclamation-point .la-clock-exclamation-point__fx-hour, .la-clock-exclamation-point .la-clock-exclamation-point__min, .la-clock-exclamation-point .la-clock-exclamation-point__hr { transform-box: view-box; transform-origin: 12px 12px; }
.la-clock-exclamation-point .la-clock-exclamation-point__fx-minute, .la-clock-exclamation-point .la-clock-exclamation-point__fx-hour { opacity: 0; }
.la-clock-exclamation-point .la-clock-exclamation-point__fx-minute, .la-clock-exclamation-point .la-clock-exclamation-point__fx-hour, .la-clock-exclamation-point .la-clock-exclamation-point__fx-night { opacity: 0; }
.la-clock-exclamation-point .la-clock-exclamation-point__stem { transform-box: view-box; transform-origin: 20px 17px; }
.la-clock-exclamation-point:hover .la-clock-exclamation-point__hands, .la-clock-exclamation-point.la-on .la-clock-exclamation-point__hands { animation: la-clock-exclamation-point-hands-hide 1.4s both; }
.la-clock-exclamation-point:hover .la-clock-exclamation-point__fx-minute, .la-clock-exclamation-point.la-on .la-clock-exclamation-point__fx-minute { animation: la-clock-exclamation-point-minute-show 1.4s both, la-clock-exclamation-point-minute 1.4s both; }
.la-clock-exclamation-point:hover .la-clock-exclamation-point__fx-hour, .la-clock-exclamation-point.la-on .la-clock-exclamation-point__fx-hour { animation: la-clock-exclamation-point-minute-show 1.4s both, la-clock-exclamation-point-hour 1.4s both; }
.la-clock-exclamation-point:hover .la-clock-exclamation-point__fx-night, .la-clock-exclamation-point.la-on .la-clock-exclamation-point__fx-night { animation: la-clock-exclamation-point-minute-show 1.4s both, la-clock-exclamation-point-night 1.4s both; }
.la-clock-exclamation-point:hover .la-clock-exclamation-point__min, .la-clock-exclamation-point.la-on .la-clock-exclamation-point__min { animation: la-clock-exclamation-point-minute 1.4s both; }
.la-clock-exclamation-point:hover .la-clock-exclamation-point__hr, .la-clock-exclamation-point.la-on .la-clock-exclamation-point__hr { animation: la-clock-exclamation-point-hour 1.4s both; }
.la-clock-exclamation-point:hover .la-clock-exclamation-point__night, .la-clock-exclamation-point.la-on .la-clock-exclamation-point__night { animation: la-clock-exclamation-point-night 1.4s both; }
.la-clock-exclamation-point:hover .la-clock-exclamation-point__stem, .la-clock-exclamation-point.la-on .la-clock-exclamation-point__stem { animation: la-clock-exclamation-point-alert 1.4s both; }
.la-clock-exclamation-point:hover .la-clock-exclamation-point__dot, .la-clock-exclamation-point.la-on .la-clock-exclamation-point__dot { animation: la-clock-exclamation-point-knock 1.4s both; }
@keyframes la-clock-exclamation-point-hands-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.07% { opacity: 0; animation-timing-function: steps(1, end); }
  72.14%, 100% { opacity: 1; }
}
@keyframes la-clock-exclamation-point-minute-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.07% { opacity: 1; animation-timing-function: steps(1, end); }
  72.14%, 100% { opacity: 0; }
}
@keyframes la-clock-exclamation-point-minute {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  72.14% { transform: rotate(720deg); animation-timing-function: steps(1, end); }
  72.21%, 100% { transform: none; }
}
@keyframes la-clock-exclamation-point-hour {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  72.14% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  72.21%, 100% { transform: none; }
}
@keyframes la-clock-exclamation-point-night {
  0% { transform: translate(0px, -23.5px); animation-timing-function: linear; }
  14.43% { transform: translate(0px, -23.5px); animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  31.74% { transform: none; animation-timing-function: linear; }
  44.73% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  62.76% { transform: translate(0px, 23.5px); animation-timing-function: steps(1, end); }
  72.14%, 100% { transform: none; }
}
@keyframes la-clock-exclamation-point-alert {
  0% { transform: none; animation-timing-function: linear; }
  50% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.86% { transform: translate(0px, 0px) scaleY(0.55); animation-timing-function: linear; }
  71.43% { transform: translate(0px, 0px) scaleY(0.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77.14% { transform: translate(0px, 0px) scaleY(1.08); animation-timing-function: linear; }
  78.93% { transform: translate(0px, 0px) scaleY(1.08); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.86% { transform: translate(0px, 0.6px) scaleY(0.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96.43%, 100% { transform: none; }
}
@keyframes la-clock-exclamation-point-knock {
  0% { transform: none; animation-timing-function: linear; }
  82.86% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.86% { transform: translate(0px, 1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-clock-exclamation-point .la-clock-exclamation-point__hands, .la-clock-exclamation-point .la-clock-exclamation-point__fx-minute, .la-clock-exclamation-point .la-clock-exclamation-point__fx-hour, .la-clock-exclamation-point .la-clock-exclamation-point__fx-night, .la-clock-exclamation-point .la-clock-exclamation-point__min, .la-clock-exclamation-point .la-clock-exclamation-point__hr, .la-clock-exclamation-point .la-clock-exclamation-point__night, .la-clock-exclamation-point .la-clock-exclamation-point__stem, .la-clock-exclamation-point .la-clock-exclamation-point__dot { animation: none !important; } }
`

export function ClockExclamationPointIcon({ size = 24, animate, className, ...props }: ClockExclamationPointIconProps) {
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
      className={`la-clock-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-clock-exclamation-point-day-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path className="la-clock-exclamation-point__night" fill="#000" stroke="none" d="M0 0h24v24H0z" />
          <g stroke="#000" strokeWidth={5}>
            <path d="M20 12v9" />
          </g>
        </mask>
        <mask id={`la-clock-exclamation-point-dark-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle cx="12" cy="12" r="10" fill="#fff" stroke="none" />
          <path className="la-clock-exclamation-point__hr" stroke="#000" d="M12 12l4 2" />
          <path className="la-clock-exclamation-point__min" stroke="#000" d="M12 6v6" />
          <g stroke="#000" strokeWidth={5}>
            <path d="M20 12v9" />
          </g>
        </mask>
      </defs>
      <path d="M21.25 8.2A10 10 0 1 0 16 21.16" />
      <path className="la-clock-exclamation-point__stem" d="M20 12v5" />
      <path className="la-clock-exclamation-point__dot" d="M20 21h.01" />
      <path className="la-clock-exclamation-point__hands" d="M12 6v6l4 2" />
      <g mask={`url(#la-clock-exclamation-point-day-${uid})`}>
        <path className="la-clock-exclamation-point__fx-hour" d="M12 12l4 2" />
        <path className="la-clock-exclamation-point__fx-minute" d="M12 6v6" />
      </g>
      <g mask={`url(#la-clock-exclamation-point-dark-${uid})`}>
        <path className="la-clock-exclamation-point__fx-night" fill="currentColor" stroke="none" d="M0 0h24v24H0z" />
      </g>
    </svg>
  )
}

export default ClockExclamationPointIcon
