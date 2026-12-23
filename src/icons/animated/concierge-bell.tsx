import { useId, type SVGProps } from 'react'

export interface ConciergeBellIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ding-ding: an impatient guest slaps the desk bell twice. The plunger is struck flush down into the dome (the part
// inside the dome is masked away, so it sinks into it) and the whole bell jolts a pixel down on the counter, the plunger pops
// back up, is lifted a little for the second, harder slap that knocks the bell down 2px, and pops back up again. The jolts are whole pixels so
// the base stays crisp at 24px.
const css = `
.la-concierge-bell:hover .la-concierge-bell__bell, .la-concierge-bell.la-on .la-concierge-bell__bell { animation: la-concierge-bell-jolt .8s both; }
.la-concierge-bell:hover .la-concierge-bell__plunger, .la-concierge-bell.la-on .la-concierge-bell__plunger { animation: la-concierge-bell-slap .8s both; }
@keyframes la-concierge-bell-slap {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  6% { transform: translateY(-.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11%, 16% { transform: translateY(2.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  37% { transform: translateY(-.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43%, 50% { transform: translateY(2.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 100% { transform: none; }
}
@keyframes la-concierge-bell-jolt {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24%, 42% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-concierge-bell .la-concierge-bell__bell, .la-concierge-bell .la-concierge-bell__plunger { animation: none !important; } }
`

export function ConciergeBellIcon({ size = 24, animate, className, ...props }: ConciergeBellIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const dome = `la-concierge-bell-dome-${uid}`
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
        <mask id={dome} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" />
          <circle cx="12" cy="16" r="7" fill="black" />
        </mask>
      </defs>
      <g className="la-concierge-bell__bell">
        <g mask={`url(#${dome})`}>
          <g className="la-concierge-bell__plunger">
            <path d="M12 4v4" />
            <path d="M10 4h4" />
          </g>
        </g>
        <path d="M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z" />
        <path d="M20 16a8 8 0 1 0-16 0" />
      </g>
    </svg>
  )
}

export default ConciergeBellIcon
