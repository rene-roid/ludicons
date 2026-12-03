import type { SVGProps } from 'react'

export interface AdIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-ad:hover .la-frame, .la-ad.la-on .la-frame { animation: la-ad-draw .7s ease-out both; }
.la-ad:hover .la-a, .la-ad.la-on .la-a { animation: la-ad-rise .4s .35s ease-out both; }
.la-ad:hover .la-d, .la-ad.la-on .la-d { animation: la-ad-rise .4s .5s ease-out both; }
@keyframes la-ad-draw {
  from { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
  to   { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-ad-rise {
  from { transform: translateY(3px); opacity: 0; }
  to   { transform: translateY(0); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-ad .la-frame, .la-ad .la-a, .la-ad .la-d { animation: none !important; } }
`

export function AdIcon({ size = 24, animate, className, ...props }: AdIconProps) {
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
      className={`la-ad${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-frame" pathLength={1} x="2" y="5" width="20" height="14" rx="2" />
      <g className="la-a">
        <path d="M10 13H6" />
        <path d="M10 15v-4a2 2 0 0 0-4 0v4" />
      </g>
      <path className="la-d" d="M14 14.5a.5.5 0 0 0 .5.5h1a2.5 2.5 0 0 0 2.5-2.5v-1A2.5 2.5 0 0 0 15.5 9h-1a.5.5 0 0 0-.5.5z" />
    </svg>
  )
}

export default AdIcon
