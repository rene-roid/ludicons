import type { SVGProps } from 'react'

export interface AntennaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-antenna__r1, .la-antenna__r2, .la-antenna__r3, .la-antenna__r4 { transform-box: fill-box; transform-origin: 0% 100%; }
.la-antenna:hover .la-antenna__r1, .la-antenna.la-on .la-antenna__r1 { animation: la-antenna-catch .8s ease-in-out both; }
.la-antenna:hover .la-antenna__r2, .la-antenna.la-on .la-antenna__r2 { animation: la-antenna-catch .8s .07s ease-in-out both; }
.la-antenna:hover .la-antenna__r3, .la-antenna.la-on .la-antenna__r3 { animation: la-antenna-catch .8s .14s ease-in-out both; }
.la-antenna:hover .la-antenna__r4, .la-antenna.la-on .la-antenna__r4 { animation: la-antenna-catch .8s .21s ease-in-out both; }
@keyframes la-antenna-catch {
  0% { transform: none; }
  30% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
  70%, 100% { transform: none; }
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
