import type { SVGProps } from 'react'

export interface AntennaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-antenna__r1, .la-antenna__r2, .la-antenna__r3, .la-antenna__r4 { transform-box: view-box; }
.la-antenna__r1 { transform-origin: 4.5px 7px; }
.la-antenna__r2 { transform-origin: 9.5px 7px; }
.la-antenna__r3 { transform-origin: 14.5px 7px; }
.la-antenna__r4 { transform-origin: 19.5px 7px; }
.la-antenna:hover .la-antenna__r4, .la-antenna.la-on .la-antenna__r4 { animation: la-antenna-catch .55s 0.00s ease-in-out both; }
.la-antenna:hover .la-antenna__r3, .la-antenna.la-on .la-antenna__r3 { animation: la-antenna-catch .55s 0.08s ease-in-out both; }
.la-antenna:hover .la-antenna__r2, .la-antenna.la-on .la-antenna__r2 { animation: la-antenna-catch .55s 0.16s ease-in-out both; }
.la-antenna:hover .la-antenna__r1, .la-antenna.la-on .la-antenna__r1 { animation: la-antenna-catch .55s 0.24s ease-in-out both; }
/* a signal arrives: each element twangs on the boom as it passes */
@keyframes la-antenna-catch {
  0%, 100% { transform: none; }
  28% { transform: rotate(-12deg); }
  60% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
}
@media (prefers-reduced-motion: reduce) {
  .la-antenna .la-antenna__r1, .la-antenna .la-antenna__r2, .la-antenna .la-antenna__r3, .la-antenna .la-antenna__r4 { animation: none !important; }
}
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
