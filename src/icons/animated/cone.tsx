import type { SVGProps } from 'react'

export interface ConeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Its cross-section: a thick solid slice starts as a point at the tip and sweeps down the cone, growing with it until it sits
// on the base; it rests there a beat, and is drawn back up to nothing at the tip.
const css = `
.la-cone .la-cone__fx-slice { transform-box: view-box; transform-origin: 12px 0.77px; transform: scale(0); }
.la-cone:hover .la-cone__fx-slice, .la-cone.la-on .la-cone__fx-slice { animation: la-cone-sweep 1.05s both; }
@keyframes la-cone-sweep {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  44%, 58% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  98%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-cone .la-cone__fx-slice { animation: none !important; } }
`

export function ConeIcon({ size = 24, animate, className, ...props }: ConeIconProps) {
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
      className={`la-cone${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-cone__fx-slice" d="M3 19a9 3 0 0 0 18 0l-2.52-5.1a6.48 2.16 0 0 0-12.96 0z" fill="currentColor" stroke="none" />
      <path d="m20.9 18.55-8-15.98a1 1 0 0 0-1.8 0l-8 15.98" />
      <ellipse cx="12" cy="19" rx="9" ry="3" />
    </svg>
  )
}

export default ConeIcon
