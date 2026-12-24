import { type SVGProps, useId } from 'react'

export interface ConciergeBellIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ding, ding, DING: an impatient guest slaps the desk bell three times, the last time hardest; the plunger is struck
// flush into the dome, the bell is knocked down on the counter, and the sound rings out from both of its shoulders,
// one wave after the other.
const css = `
.la-concierge-bell .la-concierge-bell__fx-near { opacity: 0; }
.la-concierge-bell .la-concierge-bell__fx-far { opacity: 0; }
.la-concierge-bell:hover .la-concierge-bell__plunger, .la-concierge-bell.la-on .la-concierge-bell__plunger { animation: la-concierge-bell-slap 1.25s both; }
.la-concierge-bell:hover .la-concierge-bell__bell, .la-concierge-bell.la-on .la-concierge-bell__bell { animation: la-concierge-bell-jolt 1.25s both; }
.la-concierge-bell:hover .la-concierge-bell__fx-near, .la-concierge-bell.la-on .la-concierge-bell__fx-near { animation: la-concierge-bell-near-show 1.25s both; }
.la-concierge-bell:hover .la-concierge-bell__fx-far, .la-concierge-bell.la-on .la-concierge-bell__fx-far { animation: la-concierge-bell-far-show 1.25s both; }
@keyframes la-concierge-bell-slap {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  3.6% { transform: translate(0px, -0.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  7.2% { transform: translate(0px, 2.2px); animation-timing-function: linear; }
  10.4% { transform: translate(0px, 2.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.2% { transform: none; animation-timing-function: linear; }
  24.4% { transform: translate(0px, -0.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28% { transform: translate(0px, 2.2px); animation-timing-function: linear; }
  31.2% { transform: translate(0px, 2.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: none; animation-timing-function: linear; }
  48.4% { transform: translate(0px, -0.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52% { transform: translate(0px, 2.2px); animation-timing-function: linear; }
  56.8% { transform: translate(0px, 2.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.6%, 100% { transform: none; }
}
@keyframes la-concierge-bell-jolt {
  0% { transform: none; animation-timing-function: steps(1, end); }
  7.2% { transform: translate(0px, 2px); animation-timing-function: steps(1, end); }
  12% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  16% { transform: none; animation-timing-function: steps(1, end); }
  28% { transform: translate(0px, 2px); animation-timing-function: steps(1, end); }
  32.8% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  36.8% { transform: none; animation-timing-function: steps(1, end); }
  52% { transform: translate(0px, 2px); animation-timing-function: steps(1, end); }
  58.4% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  62.4%, 100% { transform: none; }
}
@keyframes la-concierge-bell-near-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8% { opacity: 1; animation-timing-function: steps(1, end); }
  19.2% { opacity: 0; animation-timing-function: steps(1, end); }
  28.8% { opacity: 1; animation-timing-function: steps(1, end); }
  40% { opacity: 0; animation-timing-function: steps(1, end); }
  52.8% { opacity: 1; animation-timing-function: steps(1, end); }
  72.8%, 100% { opacity: 0; }
}
@keyframes la-concierge-bell-far-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.2% { opacity: 1; animation-timing-function: steps(1, end); }
  22.4% { opacity: 0; animation-timing-function: steps(1, end); }
  34% { opacity: 1; animation-timing-function: steps(1, end); }
  43.2% { opacity: 0; animation-timing-function: steps(1, end); }
  58% { opacity: 1; animation-timing-function: steps(1, end); }
  81.6%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-concierge-bell .la-concierge-bell__plunger, .la-concierge-bell .la-concierge-bell__bell, .la-concierge-bell .la-concierge-bell__fx-near, .la-concierge-bell .la-concierge-bell__fx-far { animation: none !important; } }
`

export function ConciergeBellIcon({ size = 24, animate, className, ...props }: ConciergeBellIconProps) {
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
      className={`la-concierge-bell${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-concierge-bell-dome-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <circle cx="12" cy="16" r="7" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-concierge-bell__bell">
        <g mask={`url(#la-concierge-bell-dome-${uid})`}>
          <g className="la-concierge-bell__plunger">
            <path d="M12 4v4" />
            <path d="M10 4h4" />
          </g>
        </g>
        <path d="M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z" />
        <path d="M20 16a8 8 0 1 0-16 0" />
      </g>
      <path className="la-concierge-bell__fx-near" strokeWidth={1.8} d="M2.38 9.51A11.6 11.6 0 0 1 5.68 6.27M21.62 9.51A11.6 11.6 0 0 0 18.32 6.27" />
      <path className="la-concierge-bell__fx-far" strokeWidth={1.8} d="M1.53 5.53A14.8 14.8 0 0 1 4.6 3.18M22.47 5.53A14.8 14.8 0 0 0 19.4 3.18" />
    </svg>
  )
}

export default ConciergeBellIcon
