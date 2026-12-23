import type { SVGProps } from 'react'

export interface AntennaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A signal arrives from the right: each element of the antenna is bent back and twangs on the boom as the wave
// passes it, one after the other.
const css = `
.la-antenna .la-antenna__r1 { transform-box: view-box; transform-origin: 4.5px 7px; }
.la-antenna .la-antenna__r2 { transform-box: view-box; transform-origin: 9.5px 7px; }
.la-antenna .la-antenna__r3 { transform-box: view-box; transform-origin: 14.5px 7px; }
.la-antenna .la-antenna__r4 { transform-box: view-box; transform-origin: 19.5px 7px; }
.la-antenna:hover .la-antenna__r1, .la-antenna.la-on .la-antenna__r1 { animation: la-antenna-catch .62s .27s ease-in-out both; }
.la-antenna:hover .la-antenna__r2, .la-antenna.la-on .la-antenna__r2 { animation: la-antenna-catch .62s .18s ease-in-out both; }
.la-antenna:hover .la-antenna__r3, .la-antenna.la-on .la-antenna__r3 { animation: la-antenna-catch .62s .09s ease-in-out both; }
.la-antenna:hover .la-antenna__r4, .la-antenna.la-on .la-antenna__r4 { animation: la-antenna-catch .62s ease-in-out both; }
@keyframes la-antenna-catch {
  0% { transform: none; }
  30% { transform: rotate(-24deg); }
  62% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-antenna .la-antenna__r1, .la-antenna .la-antenna__r2, .la-antenna .la-antenna__r3, .la-antenna .la-antenna__r4 { animation: none !important; } }
`

export function AntennaIcon({ size = 24, animate, className, ...props }: AntennaIconProps) {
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
      className={`la-antenna${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-antenna__r1" d="M2 12 7 2" />
      <path className="la-antenna__r2" d="m7 12 5-10" />
      <path className="la-antenna__r3" d="m12 12 5-10" />
      <path className="la-antenna__r4" d="m17 12 5-10" />
      <path d="M4.5 7h15" />
      <path d="M12 16v6" />
    </svg>
  )
}

export default AntennaIcon
