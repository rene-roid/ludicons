import { type SVGProps, useId } from 'react'

export interface TelescopeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Raised to the sky: the tube tilts up on its stand, its front end fills with the light it gathers, is held on it for
// a moment, and the light clears as the tube comes down again.
const css = `
.la-telescope .la-telescope__tube { transform-box: view-box; transform-origin: 12px 13px; }
.la-telescope .la-telescope__hole { transform-box: view-box; transform-origin: 19.1px 7.6px; }
.la-telescope .la-telescope__fx-light { opacity: 0; }
.la-telescope:hover .la-telescope__tube, .la-telescope.la-on .la-telescope__tube { animation: la-telescope-tube 1.05s both; }
.la-telescope:hover .la-telescope__hole, .la-telescope.la-on .la-telescope__hole { animation: la-telescope-hole 1.05s both; }
.la-telescope:hover .la-telescope__fx-light, .la-telescope.la-on .la-telescope__fx-light { animation: la-telescope-fx-light 1.05s both; }
@keyframes la-telescope-tube {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31.43%, 57.14% { transform: rotate(-17deg); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  95.24%, 100% { transform: none; }
}
@keyframes la-telescope-hole {
  0%, 19.05% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.9%, 57.14% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  85.71%, 100% { transform: none; }
}
@keyframes la-telescope-fx-light {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  85.81%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-telescope .la-telescope__tube, .la-telescope .la-telescope__hole, .la-telescope .la-telescope__fx-light { animation: none !important; } }
`

export function TelescopeIcon({ size = 24, animate, className, ...props }: TelescopeIconProps) {
  const id = `la-telescope-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-telescope${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-light`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path className="la-telescope__hole" fill="#000" stroke="#000" d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z" />
        </mask>
      </defs>
      <g className="la-telescope__tube">
        <path d="m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44" />
        <path d="m13.56 11.747 4.332-.924" />
        <path d="m6.158 8.633 1.114 4.456" />
        <g mask={`url(#${id}-light)`}>
          <path className="la-telescope__fx-light" fill="currentColor" stroke="none" d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z" />
        </g>
        <path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z" />
      </g>
      <path d="m16 21-3.105-6.21" />
      <path d="m8 21 3.105-6.21" />
      <circle cx="12" cy="13" r="2" />
    </svg>
  )
}

export default TelescopeIcon
