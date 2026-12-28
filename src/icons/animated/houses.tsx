import { type SVGProps, useId } from 'react'

export interface HousesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Evening: night comes down over both houses, the front door of the first one opens and light falls out of it,
// and a window lights up in the one behind; then day breaks from the ground up, as in house.
const css = `
.la-houses .la-houses__fx-night { opacity: 0; transform: translate(0px, -21px); }
.la-houses .la-houses__leaf { transform-box: view-box; transform-origin: 7.41px 18px; }
.la-houses .la-houses__fx-far { opacity: 0; }
.la-houses:hover .la-houses__fx-night, .la-houses.la-on .la-houses__fx-night { animation: la-houses-night 1.1s both; }
.la-houses:hover .la-houses__leaf, .la-houses.la-on .la-houses__leaf { animation: la-houses-leaf 1.1s both; }
.la-houses:hover .la-houses__fx-far, .la-houses.la-on .la-houses__fx-far { animation: la-houses-far 1.1s both; }
@keyframes la-houses-night {
  0% { opacity: 1; transform: translate(0px, -21px); animation-timing-function: linear; }
  1.48% { opacity: 1; transform: translate(0px, -21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  60% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.35, 0, .6, .9); }
  91.85%, 100% { opacity: 1; transform: translate(0px, -21px); }
}
@keyframes la-houses-leaf {
  0%, 24% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  42% { transform: scaleX(0); animation-timing-function: steps(1, end); }
  99%, 100% { transform: none; }
}
@keyframes la-houses-far {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  44% { opacity: 1; animation-timing-function: steps(1, end); }
  92%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-houses .la-houses__fx-night, .la-houses .la-houses__leaf, .la-houses .la-houses__fx-far { animation: none !important; } }
`

export function HousesIcon({ size = 24, animate, className, ...props }: HousesIconProps) {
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
      className={`la-houses${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-houses-front-${uid}`}>
          <path d="M15.485 11.889A1.45 1.45 0 0 1 16 13v6.546A1.454 1.454 0 0 1 14.546 21H4.364a1.454 1.454 0 0 1-1.454-1.454V13a1.45 1.45 0 0 1 .515-1.111l5.09-4.364a1.45 1.45 0 0 1 1.88 0z" />
        </clipPath>
        <clipPath id={`la-houses-back-${uid}`}>
          <path d="m12.681 4.24.834-.715a1.45 1.45 0 0 1 1.88 0l5.09 4.364A1.45 1.45 0 0 1 21 9v6.546a1.45 1.45 0 0 1-1 1.381h-4L9.455 7.2z" />
        </clipPath>
        <mask id={`la-houses-litfront-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path fill="#000" stroke="none" d="M7.41 15.5h4v6h-4z" />
          <path className="la-houses__leaf" fill="#fff" stroke="none" d="M7.41 14.6h4v7h-4z" />
        </mask>
        <mask id={`la-houses-litback-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path fill="#000" stroke="#000" strokeWidth="4.2" d="M15.485 11.889A1.45 1.45 0 0 1 16 13v6.546A1.454 1.454 0 0 1 14.546 21H4.364a1.454 1.454 0 0 1-1.454-1.454V13a1.45 1.45 0 0 1 .515-1.111l5.09-4.364a1.45 1.45 0 0 1 1.88 0z" />
          <rect className="la-houses__fx-far" x="17.2" y="8.3" width="2.2" height="2.2" rx=".4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-houses-litback-${uid})`}>
        <g clipPath={`url(#la-houses-back-${uid})`}>
          <path className="la-houses__fx-night" fill="currentColor" stroke="none" d="M2 1h20v21H2z" />
        </g>
      </g>
      <g mask={`url(#la-houses-litfront-${uid})`}>
        <g clipPath={`url(#la-houses-front-${uid})`}>
          <path className="la-houses__fx-night" fill="currentColor" stroke="none" d="M2 1h20v21H2z" />
        </g>
      </g>
      <path d="m12.681 4.24.834-.715a1.45 1.45 0 0 1 1.88 0l5.09 4.364A1.45 1.45 0 0 1 21 9v6.546a1.45 1.45 0 0 1-1 1.381" />
      <path d="M15.485 11.889A1.45 1.45 0 0 1 16 13v6.546A1.454 1.454 0 0 1 14.546 21H4.364a1.454 1.454 0 0 1-1.454-1.454V13a1.45 1.45 0 0 1 .515-1.111l5.09-4.364a1.45 1.45 0 0 1 1.88 0z" />
      <path d="M7.41 20.546v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4" />
    </svg>
  )
}

export default HousesIcon
