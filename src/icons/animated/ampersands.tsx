import type { SVGProps } from 'react'

export interface AmpersandsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-ampersands:hover .la-ampersands__first, .la-ampersands.la-on .la-ampersands__first { animation: la-ampersands-write .55s ease-out both; }
.la-ampersands:hover .la-ampersands__second, .la-ampersands.la-on .la-ampersands__second { animation: la-ampersands-clone .5s .45s cubic-bezier(.34,1.56,.64,1) both; }
@keyframes la-ampersands-write {
  from { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
  to { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-ampersands-clone {
  0% { transform: translateX(-12px); opacity: 0; }
  30% { opacity: 1; }
  100% { transform: none; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-ampersands .la-ampersands__first, .la-ampersands .la-ampersands__second { animation: none !important; } }
`

export function AmpersandsIcon({ size = 24, animate, className, ...props }: AmpersandsIconProps) {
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
      className={`la-ampersands${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-ampersands__first" pathLength={1} d="M10 17c-5-3-7-7-7-9a2 2 0 0 1 4 0c0 2.5-5 2.5-5 6 0 1.7 1.3 3 3 3 2.8 0 5-2.2 5-5" />
      <path className="la-ampersands__second" d="M22 17c-5-3-7-7-7-9a2 2 0 0 1 4 0c0 2.5-5 2.5-5 6 0 1.7 1.3 3 3 3 2.8 0 5-2.2 5-5" />
    </svg>
  )
}

export default AmpersandsIcon
