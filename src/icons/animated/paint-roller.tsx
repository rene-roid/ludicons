import { useId, type SVGProps } from 'react'

export interface PaintRollerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One long pull: the roller is set to the top of the wall and drawn down, leaving a solid band of paint as wide
// as itself behind it; it holds a beat, and as the roller goes back to its place the paint runs dry from where
// it began, as with paintbrush.
const css = `
.la-paint-roller .la-paint-roller__tool, .la-paint-roller .la-paint-roller__over { transform-box: view-box; transform-origin: 10px 2px; }
.la-paint-roller .la-paint-roller__fx-paint { opacity: 0; }
.la-paint-roller:hover .la-paint-roller__tool, .la-paint-roller.la-on .la-paint-roller__tool { animation: la-paint-roller-tool 1.15s both; }
.la-paint-roller:hover .la-paint-roller__over, .la-paint-roller.la-on .la-paint-roller__over { animation: la-paint-roller-over 1.15s both; }
.la-paint-roller:hover .la-paint-roller__fx-paint, .la-paint-roller.la-on .la-paint-roller__fx-paint { animation: la-paint-roller-paint 1.15s both; }
@keyframes la-paint-roller-tool {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18%, 21% { transform: translate(1.6px, 0px) scale(0.68); stroke-width: 2.94px; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  50%, 60% { transform: translate(1.6px, 7.2px) scale(0.68); stroke-width: 2.94px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-paint-roller-over {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  18%, 21% { transform: translate(1.6px, 0px) scale(0.68); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  50%, 60% { transform: translate(1.6px, 7.2px) scale(0.68); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93%, 100% { transform: none; }
}
@keyframes la-paint-roller-paint {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  21% { opacity: 1; stroke-dasharray: .12 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  50%, 58% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .7, 1); }
  77% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.06; animation-timing-function: steps(1, end); }
  77.1%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.06; }
}
@media (prefers-reduced-motion: reduce) { .la-paint-roller .la-paint-roller__tool, .la-paint-roller .la-paint-roller__over, .la-paint-roller .la-paint-roller__fx-paint { animation: none !important; } }
`

export function PaintRollerIcon({ size = 24, animate, className, ...props }: PaintRollerIconProps) {
  const id = `la-paint-roller-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-paint-roller${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-clear`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
        <rect className="la-paint-roller__over" width="16" height="6" x="2" y="2" rx="2" fill="#000" stroke="#000" strokeWidth={4.6} />
        </mask>
      </defs>
      <g mask={`url(#${id}-clear)`}>
        <path className="la-paint-roller__fx-paint" pathLength={1} strokeWidth={12.8} strokeLinecap="butt" d="M11.6 1v9" />
      </g>
      <g className="la-paint-roller__tool">
        <rect width="16" height="6" x="2" y="2" rx="2" />
        <path d="M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
        <rect width="4" height="6" x="8" y="16" rx="1" />
      </g>
    </svg>
  )
}

export default PaintRollerIcon
