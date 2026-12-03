import type { SVGProps } from 'react'

export interface AngleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-angle__fx-leg, .la-angle__fx-floor, .la-angle__fx-corner { opacity: 0; }
.la-angle__fx-leg { transform-box: view-box; transform-origin: 3px 21px; }
.la-angle:hover .la-angle__legs, .la-angle.la-on .la-angle__legs { animation: la-angle-reveal .7s steps(1, end) both; }
.la-angle:hover .la-angle__fx-floor, .la-angle.la-on .la-angle__fx-floor { animation: la-angle-stand-in .7s steps(1, end) both; }
.la-angle:hover .la-angle__fx-leg, .la-angle.la-on .la-angle__fx-leg { animation: la-angle-stand-in .7s steps(1, end) both, la-angle-swing .7s cubic-bezier(.3, .8, .35, 1) both; }
.la-angle:hover .la-angle__fx-corner, .la-angle.la-on .la-angle__fx-corner { animation: la-angle-stand-in .7s steps(1, end) both, la-angle-bend .7s cubic-bezier(.3, .8, .35, 1) both; }
.la-angle:hover .la-angle__arc, .la-angle.la-on .la-angle__arc { animation: la-angle-sweep .7s cubic-bezier(.3, .8, .35, 1) both; }
@keyframes la-angle-reveal {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-angle-stand-in {
  0% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-angle-swing {
  from { transform: rotate(90deg); }
  to { transform: none; }
}
@keyframes la-angle-bend {
  from { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
  to { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-angle-sweep {
  from { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.05; }
  to { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-angle .la-angle__legs, .la-angle .la-angle__arc, .la-angle .la-angle__fx-leg, .la-angle .la-angle__fx-floor, .la-angle .la-angle__fx-corner { animation: none !important; } }
`

export function AngleIcon({ size = 24, animate, className, ...props }: AngleIconProps) {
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
      className={`la-angle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-angle__legs" d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path className="la-angle__arc" pathLength={1} d="M3 11a10 10 0 0 1 10 10" />
      {/* stand-ins for the L while it hinges: the leg swings up off the floor and the rounded corner bends in behind it */}
      <path className="la-angle__fx-floor" d="M5 21h16" />
      <path className="la-angle__fx-corner" pathLength={1} d="M5 21c-1.105 0-2-.895-2-2" />
      <path className="la-angle__fx-leg" d="M3 19V3" />
    </svg>
  )
}

export default AngleIcon
