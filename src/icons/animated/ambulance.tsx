import type { SVGProps } from 'react'

export interface AmbulanceIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-ambulance:hover .la-ambulance__body, .la-ambulance.la-on .la-ambulance__body { animation: la-ambulance-bump .9s ease-in-out both; }
.la-ambulance:hover .la-ambulance__cross, .la-ambulance.la-on .la-ambulance__cross { animation: la-ambulance-siren .9s steps(1, end) both; }
@keyframes la-ambulance-bump {
  0%, 30%, 60%, 100% { transform: none; }
  15% { transform: translateY(-1.2px) rotate(-2deg); }
  45% { transform: translateY(-.8px) rotate(1.5deg); }
}
@keyframes la-ambulance-siren {
  0%, 30%, 60%, 90%, 100% { opacity: 1; }
  15%, 45%, 75% { opacity: .15; }
}
.la-ambulance__body { transform-box: view-box; transform-origin: 7px 18px; }
@media (prefers-reduced-motion: reduce) { .la-ambulance .la-ambulance__body, .la-ambulance .la-ambulance__cross { animation: none !important; } }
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
      <g className="la-ambulance__body">
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
        <path d="M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14" />
        <path d="M9 18h6" />
        <g className="la-ambulance__cross">
          <path d="M10 10H6" />
          <path d="M8 8v4" />
        </g>
      </g>
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
    </svg>
  )
}

export default AmbulanceIcon
