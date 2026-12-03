import type { SVGProps } from 'react'

export interface AngleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-angle:hover .la-angle__legs, .la-angle.la-on .la-angle__legs { animation: la-angle-draw .5s cubic-bezier(.45, 0, .25, 1) both; }
.la-angle:hover .la-angle__arc, .la-angle.la-on .la-angle__arc { animation: la-angle-draw .45s .38s ease-out both; }
@keyframes la-angle-draw {
  from { stroke-dasharray: 1 1; stroke-dashoffset: 1; }
  to { stroke-dasharray: 1 1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-angle .la-angle__legs, .la-angle .la-angle__arc { animation: none !important; } }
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
      <path className="la-angle__legs" pathLength={1} d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path className="la-angle__arc" pathLength={1} d="M3 11a10 10 0 0 1 10 10" />
    </svg>
  )
}

export default AngleIcon
