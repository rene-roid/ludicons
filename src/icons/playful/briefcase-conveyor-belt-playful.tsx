import { type SVGProps, useId } from 'react'

export interface BriefcaseConveyorBeltPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Through the airport scanner: the belt starts to run, and as the case goes under the X-ray it turns to a dark
// slide from one side to the other and shows what is packed in it: a rubber duck. The duck gets a look, the picture
// clears and the belt stops.
const css = `
.la-briefcase-conveyor-belt-playful .la-briefcase-conveyor-belt-playful__fx-legs, .la-briefcase-conveyor-belt-playful .la-briefcase-conveyor-belt-playful__fx-ray, .la-briefcase-conveyor-belt-playful .la-briefcase-conveyor-belt-playful__fx-passed { opacity: 0; }
.la-briefcase-conveyor-belt-playful:hover .la-briefcase-conveyor-belt-playful__roll, .la-briefcase-conveyor-belt-playful.la-on .la-briefcase-conveyor-belt-playful__roll { animation: la-briefcase-conveyor-belt-playful-roll 1.25s both; }
.la-briefcase-conveyor-belt-playful:hover .la-briefcase-conveyor-belt-playful__leg, .la-briefcase-conveyor-belt-playful.la-on .la-briefcase-conveyor-belt-playful__leg { animation: la-briefcase-conveyor-belt-playful-leg 1.25s both; }
.la-briefcase-conveyor-belt-playful:hover .la-briefcase-conveyor-belt-playful__fx-legs, .la-briefcase-conveyor-belt-playful.la-on .la-briefcase-conveyor-belt-playful__fx-legs { animation: la-briefcase-conveyor-belt-playful-legs 1.25s both; }
.la-briefcase-conveyor-belt-playful:hover .la-briefcase-conveyor-belt-playful__beam, .la-briefcase-conveyor-belt-playful.la-on .la-briefcase-conveyor-belt-playful__beam { animation: la-briefcase-conveyor-belt-playful-beam 1.25s both; }
.la-briefcase-conveyor-belt-playful:hover .la-briefcase-conveyor-belt-playful__fx-ray, .la-briefcase-conveyor-belt-playful.la-on .la-briefcase-conveyor-belt-playful__fx-ray { animation: la-briefcase-conveyor-belt-playful-ray 1.25s both; }
.la-briefcase-conveyor-belt-playful:hover .la-briefcase-conveyor-belt-playful__fx-passed, .la-briefcase-conveyor-belt-playful.la-on .la-briefcase-conveyor-belt-playful__fx-passed { animation: la-briefcase-conveyor-belt-playful-ray 1.25s both; }
.la-briefcase-conveyor-belt-playful:hover .la-briefcase-conveyor-belt-playful__duck, .la-briefcase-conveyor-belt-playful.la-on .la-briefcase-conveyor-belt-playful__duck { animation: la-briefcase-conveyor-belt-playful-duck 1.25s both; }
@keyframes la-briefcase-conveyor-belt-playful-roll {
  0%, 4.8% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  20.8% { transform: translateX(-4px); animation-timing-function: linear; }
  33.6% { transform: translateX(-8px); animation-timing-function: linear; }
  46.4% { transform: translateX(-12px); animation-timing-function: linear; }
  59.2% { transform: translateX(-16px); animation-timing-function: linear; }
  72% { transform: translateX(-20px); animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  89.6% { transform: translateX(-24px); animation-timing-function: steps(1, end); }
  90%, 100% { transform: none; }
}
@keyframes la-briefcase-conveyor-belt-playful-leg {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4.8% { opacity: 0; animation-timing-function: steps(1, end); }
  89.6%, 100% { opacity: 1; }
}
@keyframes la-briefcase-conveyor-belt-playful-legs {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.8% { opacity: 1; animation-timing-function: steps(1, end); }
  89.6%, 100% { opacity: 0; }
}
@keyframes la-briefcase-conveyor-belt-playful-beam {
  0% { transform: none; animation-timing-function: steps(1, end); }
  0.8%, 14.4% { transform: translateX(-18px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32%, 66.4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.2% { transform: translateX(18px); animation-timing-function: steps(1, end); }
  84% { transform: translateX(-18px); animation-timing-function: steps(1, end); }
  84.8%, 100% { transform: none; }
}
@keyframes la-briefcase-conveyor-belt-playful-ray {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.4% { opacity: 1; animation-timing-function: steps(1, end); }
  83.2%, 100% { opacity: 0; }
}
@keyframes la-briefcase-conveyor-belt-playful-duck {
  0%, 38.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49.6%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-briefcase-conveyor-belt-playful .la-briefcase-conveyor-belt-playful__roll, .la-briefcase-conveyor-belt-playful .la-briefcase-conveyor-belt-playful__leg, .la-briefcase-conveyor-belt-playful .la-briefcase-conveyor-belt-playful__fx-legs, .la-briefcase-conveyor-belt-playful .la-briefcase-conveyor-belt-playful__beam, .la-briefcase-conveyor-belt-playful .la-briefcase-conveyor-belt-playful__fx-ray, .la-briefcase-conveyor-belt-playful .la-briefcase-conveyor-belt-playful__fx-passed, .la-briefcase-conveyor-belt-playful .la-briefcase-conveyor-belt-playful__duck { animation: none !important; } }
`

export function BriefcaseConveyorBeltPlayfulIcon({ size = 24, animate, className, ...props }: BriefcaseConveyorBeltPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const beltId = `la-briefcase-conveyor-belt-playful-belt-${uid}`
  const scanId = `la-briefcase-conveyor-belt-playful-scan-${uid}`
  const slideId = `la-briefcase-conveyor-belt-playful-slide-${uid}`
  const bareId = `la-briefcase-conveyor-belt-playful-bare-${uid}`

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
      className={`la-briefcase-conveyor-belt-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={beltId}>
          <path d="M4.5 19h15v5h-15z" />
        </clipPath>
        <clipPath id={scanId}>
          <path className="la-briefcase-conveyor-belt-playful__beam" d="M3 5h18v12H3z" />
        </clipPath>
        <mask id={slideId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-briefcase-conveyor-belt-playful__duck" fill="#000" stroke="none" d="M5.9 9.7l2-.7a2.4 2.4 0 1 1 4.5 1.5c1.7.6 3.7.2 5.2-1.1.9 3.2-1 5.4-4.3 5.4H10c-2.6 0-3.6-2.2-2.3-4l-1.7-.3z" />
        </mask>
        <mask id={bareId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-briefcase-conveyor-belt-playful__fx-passed" clipPath={`url(#${scanId})`}>
            <path className="la-briefcase-conveyor-belt-playful__duck" fill="#000" stroke="none" d="M5.9 9.7l2-.7a2.4 2.4 0 1 1 4.5 1.5c1.7.6 3.7.2 5.2-1.1.9 3.2-1 5.4-4.3 5.4H10c-2.6 0-3.6-2.2-2.3-4l-1.7-.3z" />
          </g>
        </mask>
      </defs>
      <g className="la-briefcase-conveyor-belt-playful__leg">
        <path d="M10 20v2" />
        <path d="M14 20v2" />
        <path d="M18 20v2" />
        <path d="M6 20v2" />
      </g>
      <g clipPath={`url(#${beltId})`}>
        <g className="la-briefcase-conveyor-belt-playful__roll">
          <path className="la-briefcase-conveyor-belt-playful__fx-legs" d="M6 20v2M10 20v2M14 20v2M18 20v2M22 20v2M26 20v2M30 20v2M34 20v2M38 20v2M42 20v2" />
        </g>
      </g>
      <path d="M21 20H3" />
      <path mask={`url(#${bareId})`} d="M8 16V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v12" />
      <rect x="4" y="6" width="16" height="10" rx="2" />
      <g mask={`url(#${slideId})`}>
        <g clipPath={`url(#${scanId})`}>
          <path className="la-briefcase-conveyor-belt-playful__fx-ray" fill="currentColor" stroke="none" d="M4 6h16v10H4z" />
        </g>
      </g>
    </svg>
  )
}

export default BriefcaseConveyorBeltPlayfulIcon
