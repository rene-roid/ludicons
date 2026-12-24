import { useId } from 'react'
import type { SVGProps } from 'react'

export interface HouseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Home for the night: dusk comes down over the house from the roof, the light in the attic goes on and the door
// stays bright, until day breaks and the dark lifts off again.
const css = `
.la-house .la-house__fx-night { opacity: 0; }
.la-house .la-house__lamp { transform-box: view-box; transform-origin: 12px 7.6px; transform: scale(0); }
.la-house:hover .la-house__fx-night, .la-house.la-on .la-house__fx-night { animation: la-house-fx-night 1.1s both; }
.la-house:hover .la-house__lamp, .la-house.la-on .la-house__lamp { animation: la-house-lamp 1.1s both; }
@keyframes la-house-fx-night {
  0%, 2.73% { opacity: 1; transform: translate(0px, -21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.09%, 61.82% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.36%, 100% { opacity: 1; transform: translate(0px, -21px); }
}
@keyframes la-house-lamp {
  0%, 27.27% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.18%, 74.55% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.27%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-house .la-house__fx-night, .la-house .la-house__lamp { animation: none !important; } }
`

export function HouseIcon({ size = 24, animate, className, ...props }: HouseIconProps) {
  const id = `la-house-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-house${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-walls`}>
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </clipPath>
        <mask id={`${id}-lit`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path fill="#000" stroke="none" d="M15 22v-9a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v9z" />
          <rect className="la-house__lamp" x="10.1" y="5.7" width="3.8" height="3.8" rx=".6" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-lit)`}>
        <g clipPath={`url(#${id}-walls)`}>
          <path className="la-house__fx-night" fill="currentColor" stroke="none" d="M2 1h20v21H2z" />
        </g>
      </g>
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  )
}

export default HouseIcon
