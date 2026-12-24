import { type SVGProps, useId } from 'react'

export interface SofaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Upholstered: the fabric colour rises over the sofa from the seat to the back, with the seams of the cushions and
// arms showing white, stays for a beat and runs down out of it again.
const css = `
.la-sofa .la-sofa__fx-gone { opacity: 0; }
.la-sofa .la-sofa__fx-fabric { opacity: 0; }
.la-sofa:hover .la-sofa__level, .la-sofa.la-on .la-sofa__level { animation: la-sofa-level 1.05s both; }
.la-sofa:hover .la-sofa__fx-fabric, .la-sofa.la-on .la-sofa__fx-fabric { animation: la-sofa-fx-fabric 1.05s both; }
.la-sofa:hover .la-sofa__fx-gone, .la-sofa.la-on .la-sofa__fx-gone { animation: la-sofa-fx-gone 1.05s both; }
@keyframes la-sofa-level {
  0% { transform: translate(0px, 16.6px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  40%, 58.1% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  95.24% { transform: translate(0px, 16.6px); animation-timing-function: steps(1, end); }
  100% { transform: translate(0px, 0px); }
}
@keyframes la-sofa-fx-fabric {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.19%, 100% { opacity: 0; }
}
@keyframes la-sofa-fx-gone {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.19%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-sofa .la-sofa__level, .la-sofa .la-sofa__fx-fabric, .la-sofa .la-sofa__fx-gone { animation: none !important; } }
`

export function SofaIcon({ size = 24, animate, className, ...props }: SofaIconProps) {
  const id = `la-sofa-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-sofa${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-sofa__fx-gone">
            <rect className="la-sofa__level" y="2.6" width="24" height="16.6" fill="#000" stroke="none" />
          </g>
        </mask>
        <clipPath id={`${id}-level`}>
          <rect className="la-sofa__level" y="2.6" width="24" height="16.6" />
        </clipPath>
        <mask id={`${id}-seams`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth="1.5" d="M12 5.5v7M4.2 9.1A2 2 0 0 1 6 11v1.5a.5.5 0 0 0 .5.5h11a.5.5 0 0 0 .5-.5V11a2 2 0 0 1 1.8-1.9" />
        </mask>
      </defs>
      <path d="M4 18v2" />
      <path d="M20 18v2" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" />
        <path d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" />
        <path d="M12 4v9" />
      </g>
      <g mask={`url(#${id}-seams)`}>
        <g clipPath={`url(#${id}-level)`}>
          <path className="la-sofa__fx-fabric" fill="currentColor" d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3a2 2 0 0 0-2 2z" />
        </g>
      </g>
    </svg>
  )
}

export default SofaIcon
