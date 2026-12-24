import { useId, type SVGProps } from 'react'

export interface ParkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A day in the park: the sun goes down behind the table, comes up again shining, solid, climbs back to its
// place and dims to its outline.
const css = `
.la-park .la-park__fx-shine { opacity: 0; }
.la-park .la-park__sun, .la-park .la-park__dim { transform-box: view-box; transform-origin: 19px 6px; }
.la-park:hover .la-park__sun, .la-park.la-on .la-park__sun { animation: la-park-sun 1.15s both; }
.la-park:hover .la-park__dim, .la-park.la-on .la-park__dim { animation: la-park-dim 1.15s both; }
.la-park:hover .la-park__fx-shine, .la-park.la-on .la-park__fx-shine { animation: la-park-show 1.15s both; }
@keyframes la-park-sun {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  30%, 35% { transform: translateY(10.5px) scale(1); animation-timing-function: cubic-bezier(.3, .3, .2, 1); }
  66%, 70% { transform: translateY(0px) scale(1.3); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-park-dim {
  0% { transform: none; animation-timing-function: steps(1, end); }
  33% { transform: scale(0); animation-timing-function: steps(1, end); }
  66% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-park-show {
  0%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-park .la-park__sun, .la-park .la-park__dim, .la-park .la-park__fx-shine { animation: none !important; } }
`

export function ParkIcon({ size = 24, animate, className, ...props }: ParkIconProps) {
  const id = `la-park-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-park${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-sky`}><path d="M0 0h24v13H0z" /></clipPath>
        <mask id={`${id}-rim`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
        <circle className="la-park__dim" cx="19" cy="6" r="2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M12 18h10" />
      <path d="M13.248 9.998A4.5 4.5 0 0 0 11.75 8.6V8a1 1 0 0 0-7.5 0 4.9 4.9 0 0 0 2.25 9H8" />
      <path d="m15 14-2 6" />
      <path d="m19 14 2 6" />
      <path d="M21 14h-8" />
      <path d="M8 20v-5.922a2 2 0 0 0-.586-1.414L6.5 11.75" />
      <path d="M9.205 12.795 8 14" />
      <g clipPath={`url(#${id}-sky)`}>
        <g className="la-park__sun">
          <circle cx="19" cy="6" r="2" />
          <g mask={`url(#${id}-rim)`}>
            <circle className="la-park__fx-shine" cx="19" cy="6" r="2" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default ParkIcon
