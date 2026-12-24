import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BandageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Put on: the end of the plaster is rolled back to the pad, holds for a moment, and is rolled out again and pressed flat.
const css = `
.la-bandage .la-bandage__fx-roll { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-bandage:hover .la-bandage__keep, .la-bandage.la-on .la-bandage__keep { animation: la-bandage-keep .95s both; }
.la-bandage:hover .la-bandage__fx-roll, .la-bandage.la-on .la-bandage__fx-roll { animation: la-bandage-roll .95s both; }
@keyframes la-bandage-keep {
  0% { transform: translateX(-13px); animation-timing-function: linear; }
  9% { transform: translateX(-18px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 48% { transform: translateX(-27.6px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  84% { transform: translateX(-18px); animation-timing-function: linear; }
  96% { transform: translateX(-13px); animation-timing-function: steps(1, end); }
  96.1%, 100% { transform: none; }
}
@keyframes la-bandage-roll {
  0% { opacity: 1; transform: translateX(1.5px) scale(.05, .86); animation-timing-function: linear; }
  9% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36%, 48% { opacity: 1; transform: translateX(-9.6px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  84% { opacity: 1; transform: none; animation-timing-function: linear; }
  96% { opacity: 1; transform: translateX(1.5px) scale(.05, .86); animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bandage .la-bandage__keep, .la-bandage .la-bandage__fx-roll { animation: none !important; } }
`

export function BandageIcon({ size = 24, animate, className, ...props }: BandageIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-bandage${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-bandage-stuck-${id}`}><rect className="la-bandage__keep" x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" /></mask>
      </defs>
      <g mask={`url(#la-bandage-stuck-${id})`}>
        <path d="M10 10.01h.01" />
        <path d="M10 14.01h.01" />
        <path d="M14 10.01h.01" />
        <path d="M14 14.01h.01" />
        <path d="M18 6v12" />
        <path d="M6 6v12" />
        <rect x="2" y="6" width="20" height="12" rx="2" />
      </g>
      <rect className="la-bandage__fx-roll" x="18" y="5" width="4.4" height="14" rx="2.2" />
    </svg>
  )
}

export default BandageIcon
