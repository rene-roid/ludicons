import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BarrelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Somebody is hiding in the barrel: a slot slides open between the hoops, dark inside, and two eyes look out; they
// glance one way, then the other, blink, and the slot is pulled shut.
const css = `
.la-barrel .la-barrel__fx-dark, .la-barrel .la-barrel__fx-eyes, .la-barrel .la-barrel__fx-look { opacity: 0; }
.la-barrel .la-barrel__fx-dark { transform-box: view-box; transform-origin: 12px 12px; }
.la-barrel .la-barrel__fx-eyes { transform-box: view-box; transform-origin: 12px 12px; }
.la-barrel:hover .la-barrel__fx-dark, .la-barrel.la-on .la-barrel__fx-dark { animation: la-barrel-fx-dark 1250ms both; }
.la-barrel:hover .la-barrel__fx-eyes, .la-barrel.la-on .la-barrel__fx-eyes { animation: la-barrel-fx-eyes 1250ms both; }
.la-barrel:hover .la-barrel__fx-look, .la-barrel.la-on .la-barrel__fx-look { animation: la-barrel-fx-look 1250ms both; }
@keyframes la-barrel-fx-dark {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.2% { opacity: 1; transform: scale(1, 0.12); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  77.6% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88% { opacity: 1; transform: scale(1, 0.12); animation-timing-function: steps(1, end); }
  88.08% { opacity: 0; transform: scale(1, 0.12); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(1, 0.12); }
}
@keyframes la-barrel-fx-eyes {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  13.6% { opacity: 1; transform: scale(1, 0.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  60.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64.8% { opacity: 1; transform: scale(1, 0.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70.4% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  74.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.2% { opacity: 1; transform: scale(1, 0.1); animation-timing-function: steps(1, end); }
  79.28% { opacity: 0; transform: scale(1, 0.1); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(1, 0.1); }
}
@keyframes la-barrel-fx-look {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  13.6% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  24% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.2% { opacity: 1; transform: translate(-1px, 0); animation-timing-function: steps(1, end); }
  41.6% { opacity: 1; transform: translate(-1px, 0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.2% { opacity: 1; transform: translate(1px, 0); animation-timing-function: steps(1, end); }
  79.28% { opacity: 0; transform: translate(1px, 0); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(1px, 0); }
}
@media (prefers-reduced-motion: reduce) { .la-barrel .la-barrel__fx-dark, .la-barrel .la-barrel__fx-eyes, .la-barrel .la-barrel__fx-look { animation: none !important; } }
`

export function BarrelIcon({ size = 24, animate, className, ...props }: BarrelIconProps) {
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
      className={`la-barrel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-barrel-wood-${id}`}><path d="M6.23 3.06a19 19 0 0 0 0 17.88A2 2 0 0 0 8 22h8a2 2 0 0 0 1.77-1.06 19 19 0 0 0 0-17.88A2 2 0 0 0 16 2H8a2 2 0 0 0-1.77 1.06" /></clipPath>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-barrel-slot-${id}`}><rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" /><rect className="la-barrel__fx-dark" fill="#000" stroke="none" x="3" y="7" width="18" height="10" /></mask>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-barrel-eyes-${id}`}>
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <g className="la-barrel__fx-eyes" stroke="none">
            <ellipse cx="8.8" cy="12" rx="2.2" ry="2.7" fill="#000" />
            <ellipse cx="15.2" cy="12" rx="2.2" ry="2.7" fill="#000" />
            <g className="la-barrel__fx-look">
              <circle cx="8.8" cy="12.2" r="1.1" fill="#fff" />
              <circle cx="15.2" cy="12.2" r="1.1" fill="#fff" />
            </g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-barrel-slot-${id})`}>
        <path d="M10.5 2a34.5 34.5 0 0 0 0 20" />
        <path d="M13.5 2a34.5 34.5 0 0 1 0 20" />
      </g>
      <g clipPath={`url(#la-barrel-wood-${id})`}><g mask={`url(#la-barrel-eyes-${id})`}><rect className="la-barrel__fx-dark" fill="currentColor" stroke="none" x="3" y="7" width="18" height="10" /></g></g>
      <path d="M4.67 17h14.67" />
      <path d="M4.67 7h14.67" />
      <path d="M6.23 3.06a19 19 0 0 0 0 17.88A2 2 0 0 0 8 22h8a2 2 0 0 0 1.77-1.06 19 19 0 0 0 0-17.88A2 2 0 0 0 16 2H8a2 2 0 0 0-1.77 1.06" />
    </svg>
  )
}

export default BarrelIcon
