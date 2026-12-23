import type { SVGProps } from 'react'
import { useId } from 'react'

export interface HouseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Home: the front door swings shut on its hinges with a slam that rocks the whole house up onto its
// corner; it drops back flat, and the door is opened again (shared by house-*).
// The door is a solid leaf that only shows inside the doorway.
const css = `
.la-house .la-house__fx-door { opacity: 0; transform-box: view-box; transform-origin: 9.4px 12px; transform: scaleX(0) skewY(-28deg); }
.la-house .la-house__house { transform-box: view-box; transform-origin: 20px 22px; }
.la-house:hover .la-house__house, .la-house.la-on .la-house__house { animation: la-house-rock 1s both; }
.la-house:hover .la-house__fx-door, .la-house.la-on .la-house__fx-door { animation: la-house-door 1s both; }
@keyframes la-house-door {
  0%, 0% { opacity: 1; transform: scaleX(0) skewY(-28deg); animation-timing-function: cubic-bezier(.45, .1, .8, .7); }
  28%, 58% { opacity: 1; transform: scaleX(1) skewY(0deg); animation-timing-function: cubic-bezier(.35, .1, .5, 1); }
  98%, 100% { opacity: 1; transform: scaleX(0) skewY(-28deg); }
}
@keyframes la-house-rock {
  0%, 27.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.5% { transform: rotate(4.5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49.5%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-house .la-house__house, .la-house .la-house__fx-door { animation: none !important; } }
`

export function HouseIcon({ size = 24, animate, className, ...props }: HouseIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
        <clipPath id={`${id}-house-doorway`}>
          <path d="M9.2 12.2h5.6v8.8H9.2z" />
        </clipPath>
      </defs>
      <g className="la-house__house">
        <g clipPath={`url(#${id}-house-doorway)`} fill="currentColor" stroke="none">
          <path className="la-house__fx-door" fillRule="evenodd" d="M9.4 12h5.2v9H9.4zM12.9 16a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6z" />
        </g>
        <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
        <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      </g>
    </svg>
  )
}

export default HouseIcon
