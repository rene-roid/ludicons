import { useId, type SVGProps } from 'react'

export interface CaravanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lights out at the campsite: night falls over the caravan and only its window and door are lit; the door goes dark,
// then the window, and two Zs float up from it, sound asleep. Morning, and it is itself again.
const css = `
.la-caravan__fx-night, .la-caravan__fx-door, .la-caravan__fx-window, .la-caravan__fx-z1, .la-caravan__fx-z2 { opacity: 0; }
.la-caravan__fx-night, .la-caravan__fx-z1, .la-caravan__fx-z2 { transform-box: view-box; }
.la-caravan__fx-night { transform-origin: 10px 4px; }
.la-caravan:hover .la-caravan__fx-night, .la-caravan.la-on .la-caravan__fx-night { animation: la-caravan-night 1.2s both; }
.la-caravan:hover .la-caravan__fx-door, .la-caravan.la-on .la-caravan__fx-door { animation: la-caravan-door 1.2s steps(1, end) both; }
.la-caravan:hover .la-caravan__fx-window, .la-caravan.la-on .la-caravan__fx-window { animation: la-caravan-window 1.2s steps(1, end) both; }
.la-caravan:hover .la-caravan__fx-z1, .la-caravan.la-on .la-caravan__fx-z1 { animation: la-caravan-z1 1.2s both; }
.la-caravan:hover .la-caravan__fx-z2, .la-caravan.la-on .la-caravan__fx-z2 { animation: la-caravan-z2 1.2s both; }
@keyframes la-caravan-night {
0% { opacity: 0; transform: scaleY(0); }
.1% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
15%, 88% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
99.9% { opacity: 1; transform: scaleY(0); }
100% { opacity: 0; transform: scaleY(0); }
}
@keyframes la-caravan-door {
0% { opacity: 0; }
9% { opacity: 1; }
32%, 100% { opacity: 0; }
}
@keyframes la-caravan-window {
0% { opacity: 0; }
9% { opacity: 1; }
43%, 100% { opacity: 0; }
}
@keyframes la-caravan-z1 {
0%, 46.9% { opacity: 0; transform: translate(-.4px, 3px); }
47% { opacity: 1; transform: translate(-.4px, 3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
60%, 87.9% { opacity: 1; transform: none; }
88%, 100% { opacity: 0; transform: none; }
}
@keyframes la-caravan-z2 {
0%, 58.9% { opacity: 0; transform: translate(-.4px, 3px); }
59% { opacity: 1; transform: translate(-.4px, 3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
72%, 87.9% { opacity: 1; transform: none; }
88%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-caravan .la-caravan__fx-night, .la-caravan .la-caravan__fx-door, .la-caravan .la-caravan__fx-window, .la-caravan .la-caravan__fx-z1, .la-caravan .la-caravan__fx-z2 { animation: none !important; } }
`

export function CaravanIcon({ size = 24, animate, className, ...props }: CaravanIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const lightsId = `la-caravan-lights-${uid}`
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
      className={`la-caravan${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={lightsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-caravan__fx-window" x="3.2" y="8.8" width="3.6" height="4.4" rx=".8" fill="#000" stroke="none" />
          <rect className="la-caravan__fx-door" x="10.4" y="9.2" width="3.4" height="8.4" rx=".8" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${lightsId})`}>
        <path className="la-caravan__fx-night" d="M18 19V9a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v8a2 2 0 0 0 2 2z" fill="currentColor" stroke="none" />
        <path d="M18 19V9a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v8a2 2 0 0 0 2 2h2" />
        <path d="M2 9h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2" />
        <path d="M22 17v1a1 1 0 0 1-1 1H10v-9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v9" />
      </g>
      <circle cx="8" cy="19" r="2" />
      <path className="la-caravan__fx-z1" strokeWidth="1.7" d="M20.6 9.4h2.2l-2.2 2.8h2.2" />
      <path className="la-caravan__fx-z2" d="M18.6 2.2h3.8l-3.8 4.2h3.8" />
    </svg>
  )
}

export default CaravanIcon
