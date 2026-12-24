import type { SVGProps } from 'react'

export interface MonitorSpeakerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned up loud: the woofer thumps out of the loudspeaker on every beat with the tweeter ticking in between, and
// the equaliser on the screen jumps in time with it.
const css = `
.la-monitor-speaker .la-monitor-speaker__woofer { transform-box: view-box; transform-origin: 17px 15px; }
.la-monitor-speaker .la-monitor-speaker__tweeter { transform-box: view-box; transform-origin: 17px 9px; }
.la-monitor-speaker .la-monitor-speaker__fx-low { opacity: 0; transform-box: fill-box; transform-origin: bottom; }
.la-monitor-speaker .la-monitor-speaker__fx-mid { opacity: 0; transform-box: fill-box; transform-origin: bottom; }
.la-monitor-speaker .la-monitor-speaker__fx-high { opacity: 0; transform-box: fill-box; transform-origin: bottom; }
.la-monitor-speaker:hover .la-monitor-speaker__woofer, .la-monitor-speaker.la-on .la-monitor-speaker__woofer { animation: la-monitor-speaker-thump 1.2s both; }
.la-monitor-speaker:hover .la-monitor-speaker__tweeter, .la-monitor-speaker.la-on .la-monitor-speaker__tweeter { animation: la-monitor-speaker-tick 1.2s both; }
.la-monitor-speaker:hover .la-monitor-speaker__box, .la-monitor-speaker.la-on .la-monitor-speaker__box { animation: la-monitor-speaker-kick 1.2s both; }
.la-monitor-speaker:hover .la-monitor-speaker__fx-low, .la-monitor-speaker.la-on .la-monitor-speaker__fx-low { animation: la-monitor-speaker-low 1.2s both; }
.la-monitor-speaker:hover .la-monitor-speaker__fx-mid, .la-monitor-speaker.la-on .la-monitor-speaker__fx-mid { animation: la-monitor-speaker-mid 1.2s both; }
.la-monitor-speaker:hover .la-monitor-speaker__fx-high, .la-monitor-speaker.la-on .la-monitor-speaker__fx-high { animation: la-monitor-speaker-high 1.2s both; }
@keyframes la-monitor-speaker-thump {
  0% { transform: none; animation-timing-function: linear; }
  5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.67% { transform: scale(1.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { transform: none; animation-timing-function: linear; }
  30% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.67% { transform: scale(1.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { transform: none; animation-timing-function: linear; }
  55% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.67% { transform: scale(1.75); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75%, 100% { transform: none; }
}
@keyframes la-monitor-speaker-tick {
  0% { transform: none; animation-timing-function: linear; }
  18.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.17% { transform: scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.33% { transform: none; animation-timing-function: linear; }
  43.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.17% { transform: scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.33%, 100% { transform: none; }
}
@keyframes la-monitor-speaker-kick {
  0% { transform: none; animation-timing-function: steps(1, end); }
  7.5% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  14.17% { transform: none; animation-timing-function: steps(1, end); }
  32.5% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  39.17% { transform: none; animation-timing-function: steps(1, end); }
  57.5% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  64.17%, 100% { transform: none; }
}
@keyframes la-monitor-speaker-low {
  0% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.17% { opacity: 1; transform: scaleY(1); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  21.67% { opacity: 1; transform: scaleY(0.3); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  34.17% { opacity: 1; transform: scaleY(1); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  46.67% { opacity: 1; transform: scaleY(0.3); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  59.17% { opacity: 1; transform: scaleY(1); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  70.83% { opacity: 1; transform: scaleY(0.35); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  85%, 100% { opacity: 1; transform: scaleY(0); }
}
@keyframes la-monitor-speaker-mid {
  0% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.17% { opacity: 1; transform: scaleY(0.55); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  21.67% { opacity: 1; transform: scaleY(0.85); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  34.17% { opacity: 1; transform: scaleY(0.6); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  46.67% { opacity: 1; transform: scaleY(0.8); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  59.17% { opacity: 1; transform: scaleY(0.85); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  70.83% { opacity: 1; transform: scaleY(0.35); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  85%, 100% { opacity: 1; transform: scaleY(0); }
}
@keyframes la-monitor-speaker-high {
  0% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.17% { opacity: 1; transform: scaleY(0.3); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  21.67% { opacity: 1; transform: scaleY(0.95); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  34.17% { opacity: 1; transform: scaleY(0.35); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  46.67% { opacity: 1; transform: scaleY(1); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  59.17% { opacity: 1; transform: scaleY(0.6); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  70.83% { opacity: 1; transform: scaleY(0.35); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  85%, 100% { opacity: 1; transform: scaleY(0); }
}
@media (prefers-reduced-motion: reduce) { .la-monitor-speaker .la-monitor-speaker__woofer, .la-monitor-speaker .la-monitor-speaker__tweeter, .la-monitor-speaker .la-monitor-speaker__box, .la-monitor-speaker .la-monitor-speaker__fx-low, .la-monitor-speaker .la-monitor-speaker__fx-mid, .la-monitor-speaker .la-monitor-speaker__fx-high { animation: none !important; } }
`

export function MonitorSpeakerIcon({ size = 24, animate, className, ...props }: MonitorSpeakerIconProps) {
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
      className={`la-monitor-speaker${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M5.5 20H8" />
      <path className="la-monitor-speaker__fx-low" fill="currentColor" stroke="none" d="M3.9 7.6h1.7v6.6H3.9z" />
      <path className="la-monitor-speaker__fx-mid" fill="currentColor" stroke="none" d="M6.3 7.6H8v6.6H6.3z" />
      <path className="la-monitor-speaker__fx-high" fill="currentColor" stroke="none" d="M8.7 7.6h1.7v6.6H8.7z" />
      <path d="M8 6H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h4" />
      <g className="la-monitor-speaker__box">
        <path className="la-monitor-speaker__tweeter" d="M17 9h.01" />
        <rect width="10" height="16" x="12" y="4" rx="2" />
        <circle className="la-monitor-speaker__woofer" cx="17" cy="15" r="1" />
      </g>
    </svg>
  )
}

export default MonitorSpeakerIcon
