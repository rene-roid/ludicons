import { type SVGProps, useId } from 'react'

export interface CanSodaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shaken up: with every shake the soda climbs higher inside the can until it is full to the lid, then it goes off:
// a fountain of fizz shoots out of the top (allowed out of the frame), pushing the can down, and the can runs empty
// underneath it.
const css = `
.la-can-soda { overflow: visible; }
.la-can-soda .la-can-soda__fx-soda, .la-can-soda .la-can-soda__fx-jet, .la-can-soda .la-can-soda__fx-drops { opacity: 0; }
.la-can-soda .la-can-soda__can { transform-box: view-box; transform-origin: 12px 12px; }
.la-can-soda:hover .la-can-soda__can, .la-can-soda.la-on .la-can-soda__can { animation: la-can-soda-can 1.2s both; }
.la-can-soda:hover .la-can-soda__fx-soda, .la-can-soda.la-on .la-can-soda__fx-soda { animation: la-can-soda-soda 1.2s both; }
.la-can-soda:hover .la-can-soda__level, .la-can-soda.la-on .la-can-soda__level { animation: la-can-soda-level 1.2s both; }
.la-can-soda:hover .la-can-soda__bands, .la-can-soda.la-on .la-can-soda__bands { animation: la-can-soda-bands 1.2s both; }
.la-can-soda:hover .la-can-soda__fx-jet, .la-can-soda.la-on .la-can-soda__fx-jet { animation: la-can-soda-jet 1.2s both; }
.la-can-soda:hover .la-can-soda__fx-drops, .la-can-soda.la-on .la-can-soda__fx-drops { animation: la-can-soda-drops 1.2s both; }
@keyframes la-can-soda-can {
  0% { transform: none; animation-timing-function: ease-in-out; }
  5% { transform: rotate(-5deg); animation-timing-function: ease-in-out; }
  10.42% { transform: rotate(9deg); animation-timing-function: ease-in-out; }
  15.83% { transform: rotate(-9deg); animation-timing-function: ease-in-out; }
  21.25% { transform: rotate(9deg); animation-timing-function: ease-in-out; }
  26.67% { transform: rotate(-9deg); animation-timing-function: ease-in-out; }
  32.08% { transform: rotate(9deg); animation-timing-function: ease-in-out; }
  37.5% { transform: rotate(-7deg); animation-timing-function: ease-in-out; }
  42.5%, 45% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.17%, 70.83% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.5%, 100% { transform: none; }
}
@keyframes la-can-soda-soda {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.5% { opacity: 1; animation-timing-function: steps(1, end); }
  85.83%, 100% { opacity: 0; }
}
@keyframes la-can-soda-level {
  0%, 2.5% { transform: translateY(20px); animation-timing-function: cubic-bezier(.3, 0, .7, 1); }
  42.5%, 50% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  85.83% { transform: translateY(20px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-can-soda-bands {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  16.67% { opacity: 0; animation-timing-function: steps(1, end); }
  73.33%, 100% { opacity: 1; }
}
@keyframes la-can-soda-jet {
  0% { opacity: 0; stroke-dasharray: .45 2; stroke-dashoffset: -.02; animation-timing-function: steps(1, end); }
  44.17% { opacity: 1; stroke-dasharray: .45 2; stroke-dashoffset: -.02; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.67%, 66.67% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .8, .6); }
  79.17% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  79.58%, 100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: -1.1; }
}
@keyframes la-can-soda-drops {
  0% { opacity: 0; transform: translateY(1.5px); animation-timing-function: steps(1, end); }
  50% { opacity: 1; transform: translateY(1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { opacity: 1; transform: translateY(-0.6px); animation-timing-function: ease-in; }
  79.17% { opacity: 1; transform: translateY(3px); animation-timing-function: steps(1, end); }
  79.58% { opacity: 0; transform: translateY(3px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-can-soda .la-can-soda__can, .la-can-soda .la-can-soda__fx-soda, .la-can-soda .la-can-soda__level, .la-can-soda .la-can-soda__bands, .la-can-soda .la-can-soda__fx-jet, .la-can-soda .la-can-soda__fx-drops { animation: none !important; } }
`

export function CanSodaIcon({ size = 24, animate, className, ...props }: CanSodaIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const fillId = `la-can-soda-fill-${uid}`
  const stripesId = `la-can-soda-stripes-${uid}`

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
      className={`la-can-soda${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={fillId}>
          <path className="la-can-soda__level" d="M3 1.8h18v20.4H3z" />
        </clipPath>
        <mask id={stripesId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth="1.6" strokeLinecap="butt" d="M4 7h16M4 17h16" />
        </mask>
      </defs>
      <g className="la-can-soda__can">
        <path d="m17 22 1.664-2.496a2 2 0 0 0 .336-1.11V5.606a2 2 0 0 0-.336-1.11L17 2" />
        <path d="M18 22H6" />
        <path d="M18 2H6" />
        <g className="la-can-soda__bands">
          <path d="M5 17h14" />
          <path d="M5 7h14" />
        </g>
        <path d="m7 22-1.664-2.496A2 2 0 0 1 5 18.394V5.606a2 2 0 0 1 .336-1.11L7 2" />
        <g clipPath={`url(#${fillId})`} mask={`url(#${stripesId})`}>
          <path className="la-can-soda__fx-soda" fill="currentColor" stroke="none" d="M7 2 5.336 4.496A2 2 0 0 0 5 5.606v12.788a2 2 0 0 0 .336 1.11L7 22h10l1.664-2.496a2 2 0 0 0 .336-1.11V5.606a2 2 0 0 0-.336-1.11L17 2z" />
        </g>
      </g>
      <path className="la-can-soda__fx-jet" pathLength={1} d="M12 .3V-4.4" />
      <path className="la-can-soda__fx-jet" pathLength={1} d="M10.2.3C10-2 8.8-3.2 6.4-2.6" />
      <path className="la-can-soda__fx-jet" pathLength={1} d="M13.8.3C14-2 15.2-3.2 17.6-2.6" />
      <path className="la-can-soda__fx-drops" d="M4-1.2h.01M20-1.2h.01M9-5h.01M15-5h.01" />
    </svg>
  )
}

export default CanSodaIcon
