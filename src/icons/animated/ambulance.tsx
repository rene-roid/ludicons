import type { SVGProps } from 'react'

export interface AmbulanceIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-ambulance:hover .la-ambulance__front, .la-ambulance.la-on .la-ambulance__front { animation: la-ambulance-front .9s ease-in-out both; }
.la-ambulance:hover .la-ambulance__rear, .la-ambulance.la-on .la-ambulance__rear { animation: la-ambulance-rear .9s ease-in-out both; }
.la-ambulance:hover .la-ambulance__wheel-f, .la-ambulance.la-on .la-ambulance__wheel-f { animation: la-ambulance-wheel .9s ease-in-out both; }
.la-ambulance:hover .la-ambulance__wheel-r, .la-ambulance.la-on .la-ambulance__wheel-r { animation: la-ambulance-wheel .9s .3s ease-in-out both; }
.la-ambulance:hover .la-ambulance__cross, .la-ambulance.la-on .la-ambulance__cross { animation: la-ambulance-siren .9s .12s steps(1, end) both; }
/* one speed bump: the front wheel rides over it first, then the rear, and the body pitches on the other axle */
@keyframes la-ambulance-wheel {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  23% { transform: translateY(-.9px); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  40%, 100% { transform: none; }
}
@keyframes la-ambulance-front {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  23% { transform: translateX(.3px) rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  40%, 100% { transform: none; }
}
@keyframes la-ambulance-rear {
  0%, 41% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  56% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  73%, 100% { transform: none; }
}
@keyframes la-ambulance-siren {
  0%, 30%, 60%, 90%, 100% { opacity: 1; }
  15%, 45%, 75% { opacity: .15; }
}
.la-ambulance__front { transform-box: view-box; transform-origin: 7px 18px; }
.la-ambulance__rear { transform-box: view-box; transform-origin: 17px 18px; }
@media (prefers-reduced-motion: reduce) {
  .la-ambulance .la-ambulance__front, .la-ambulance .la-ambulance__rear, .la-ambulance .la-ambulance__wheel-f, .la-ambulance .la-ambulance__wheel-r, .la-ambulance .la-ambulance__cross { animation: none !important; }
}
`

export function AmbulanceIcon({ size = 24, animate, className, ...props }: AmbulanceIconProps) {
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
      className={`la-ambulance${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-ambulance__front">
        <g className="la-ambulance__rear">
          <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
          <path d="M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14" />
          <path d="M9 18h6" />
          <g className="la-ambulance__cross">
            <path d="M10 10H6" />
            <path d="M8 8v4" />
          </g>
        </g>
      </g>
      <circle className="la-ambulance__wheel-f" cx="17" cy="18" r="2" />
      <circle className="la-ambulance__wheel-r" cx="7" cy="18" r="2" />
    </svg>
  )
}

export default AmbulanceIcon
