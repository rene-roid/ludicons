import { type SVGProps } from 'react'

export interface ArchiveXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Locked: the lid jolts twice on its hinge but will not open, then the X is crossed onto the box.
const css = `
.la-archive-x__lid { transform-box: view-box; transform-origin: 2px 8px; }
.la-archive-x:hover .la-archive-x__lid, .la-archive-x.la-on .la-archive-x__lid { animation: la-archive-x-jolt .5s ease-in-out both; }
.la-archive-x:hover .la-archive-x__x1, .la-archive-x.la-on .la-archive-x__x1 { animation: la-archive-x-draw .18s .42s ease-out both; }
.la-archive-x:hover .la-archive-x__x2, .la-archive-x.la-on .la-archive-x__x2 { animation: la-archive-x-draw .18s .58s ease-out both; }
@keyframes la-archive-x-jolt {
  0%, 30%, 60%, 100% { transform: none; }
  14% { transform: rotate(-3deg); }
  44% { transform: rotate(-2.2deg); }
  78% { transform: rotate(-.8deg); }
}
@keyframes la-archive-x-draw {
  from { stroke-dasharray: 1 2; stroke-dashoffset: 1; }
  to   { stroke-dasharray: 1 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-archive-x .la-archive-x__lid, .la-archive-x .la-archive-x__x1, .la-archive-x .la-archive-x__x2 { animation: none !important; } }
`

export function ArchiveXIcon({ size = 24, animate, className, ...props }: ArchiveXIconProps) {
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
      className={`la-archive-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-archive-x__lid" width="20" height="5" x="2" y="3" rx="1" />
      <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
      <path className="la-archive-x__x1" pathLength={1} d="m9.5 12 5 5" />
      <path className="la-archive-x__x2" pathLength={1} d="m9.5 17 5-5" />
    </svg>
  )
}

export default ArchiveXIcon
