import type { SVGProps } from 'react'

export interface TelescopeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Is anybody out there? The telescope tilts up and searches the sky ahead, and right behind its back a flying saucer
// drops in, hovers, and shoots off again just before it swings round to look.
const css = `
.la-telescope .la-telescope__tube { transform-box: view-box; transform-origin: 12px 13px; }
.la-telescope .la-telescope__fx-ufo { opacity: 0; transform-box: view-box; transform-origin: 5px 3.5px; }
.la-telescope:hover .la-telescope__tube, .la-telescope.la-on .la-telescope__tube { animation: la-telescope-tube 1.2s both; }
.la-telescope:hover .la-telescope__fx-ufo, .la-telescope.la-on .la-telescope__fx-ufo { animation: la-telescope-fx-ufo 1.2s both; }
@keyframes la-telescope-tube {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: rotate(-17deg); animation-timing-function: ease-in-out; }
  40% { transform: rotate(-14deg); animation-timing-function: ease-in-out; }
  60% { transform: rotate(-17deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75%, 80% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-telescope-fx-ufo {
  0% { opacity: 0; transform: translate(-3px, -2px) scale(.1); animation-timing-function: steps(1, end); }
  13.33% { opacity: 1; transform: translate(-3px, -2px) scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.17% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  41.67% { opacity: 1; transform: translateY(.8px); animation-timing-function: ease-in-out; }
  55% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.33% { opacity: 1; transform: translate(6px, -2.6px) scale(.1); animation-timing-function: steps(1, end); }
  68.42%, 100% { opacity: 0; transform: translate(6px, -2.6px) scale(.1); }
}
@media (prefers-reduced-motion: reduce) { .la-telescope .la-telescope__tube, .la-telescope .la-telescope__fx-ufo { animation: none !important; } }
`

export function TelescopeIcon({ size = 24, animate, className, ...props }: TelescopeIconProps) {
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
      <g className="la-telescope__tube">
        <path d="m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44" />
        <path d="m13.56 11.747 4.332-.924" />
        <path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z" />
        <path d="m6.158 8.633 1.114 4.456" />
      </g>
      <path d="m16 21-3.105-6.21" />
      <path d="m8 21 3.105-6.21" />
      <circle cx="12" cy="13" r="2" />
      <g className="la-telescope__fx-ufo">
        <path className="la-telescope__fx-ufo-dome" strokeWidth={1.3} d="M2.9 3.1a2.2 2.2 0 0 1 4.4 0" />
        <path className="la-telescope__fx-ufo-saucer" fill="currentColor" strokeWidth={1} d="M1 4.5C2 3.4 3.4 3.1 5.1 3.1S8.2 3.4 9.2 4.5C8 5.2 6.8 5.5 5.1 5.5S2.2 5.2 1 4.5Z" />
      </g>
    </svg>
  )
}

export default TelescopeIcon
