import { type SVGProps, useId } from 'react'

export interface CaravanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Evening at the campsite: dusk comes down over the caravan with the window already lit, the light goes on in the door as
// well, and after a while day breaks again.
const css = `
.la-caravan .la-caravan__fx-night { opacity: 0; transform-box: view-box; transform-origin: 10px 4px; }
.la-caravan .la-caravan__door { transform-box: view-box; transform-origin: 12px 18px; }
.la-caravan:hover .la-caravan__fx-night, .la-caravan.la-on .la-caravan__fx-night { animation: la-caravan-fx-night 1.05s both; }
.la-caravan:hover .la-caravan__door, .la-caravan.la-on .la-caravan__door { animation: la-caravan-door 1.05s both; }
@keyframes la-caravan-fx-night {
  0% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.76%, 66.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24% { opacity: 1; transform: scaleY(0); animation-timing-function: steps(1, end); }
  96.19%, 100% { opacity: 0; transform: none; }
}
@keyframes la-caravan-door {
  0% { opacity: 0; transform: scale(1, 0); animation-timing-function: steps(1, end); }
  22% { opacity: 1; transform: scale(1, .1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-caravan .la-caravan__fx-night, .la-caravan .la-caravan__door { animation: none !important; } }
`

export function CaravanIcon({ size = 24, animate, className, ...props }: CaravanIconProps) {
  const id = `la-caravan-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <mask id={`${id}-lights`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle cx="8" cy="19" r="4" fill="#000" stroke="none" />
          <rect x="3.2" y="8.8" width="3.6" height="4.4" rx=".8" fill="#000" stroke="none" />
          <rect className="la-caravan__door" x="10.4" y="9.2" width="3.4" height="8.4" rx=".8" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-lights)`}>
        <path className="la-caravan__fx-night" d="M18 19V9a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v8a2 2 0 0 0 2 2z" fill="currentColor" stroke="none" />
      </g>
      <path d="M18 19V9a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v8a2 2 0 0 0 2 2h2" />
      <path d="M2 9h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2" />
      <path d="M22 17v1a1 1 0 0 1-1 1H10v-9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v9" />
      <circle cx="8" cy="19" r="2" />
    </svg>
  )
}

export default CaravanIcon
