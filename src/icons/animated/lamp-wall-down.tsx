import type { SVGProps } from 'react'

export interface LampWallDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: the wall lamp flickers once, then catches: the shade glows solid and a broad beam pours straight down
// out of it; then it is switched off and the light is drawn back up into the shade.
const css = `
.la-lamp-wall-down { overflow: visible; }
.la-lamp-wall-down .la-lamp-wall-down__fx-glow, .la-lamp-wall-down .la-lamp-wall-down__fx-beam { opacity: 0; }
.la-lamp-wall-down .la-lamp-wall-down__fx-beam { transform-box: view-box; transform-origin: 14px 22.2px; }
.la-lamp-wall-down:hover .la-lamp-wall-down__fx-glow, .la-lamp-wall-down.la-on .la-lamp-wall-down__fx-glow { animation: la-lamp-wall-down-glow 1.15s both; }
.la-lamp-wall-down:hover .la-lamp-wall-down__fx-beam, .la-lamp-wall-down.la-on .la-lamp-wall-down__fx-beam { animation: la-lamp-wall-down-beam 1.15s both; }
@keyframes la-lamp-wall-down-glow {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9% { opacity: 1; animation-timing-function: steps(1, end); }
  15% { opacity: 0; animation-timing-function: steps(1, end); }
  22% { opacity: 1; animation-timing-function: steps(1, end); }
  82%, 100% { opacity: 0; }
}
@keyframes la-lamp-wall-down-beam {
  0% { opacity: 0; transform: scaleY(0); animation-timing-function: steps(1, end); }
  9% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  15% { opacity: 0; transform: scaleY(0); animation-timing-function: steps(1, end); }
  22% { opacity: 1; transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { opacity: 1; transform: none; animation-timing-function: linear; }
  66% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  81% { opacity: 1; transform: scaleY(.05); animation-timing-function: steps(1, end); }
  82%, 100% { opacity: 0; transform: scaleY(0); }
}
@media (prefers-reduced-motion: reduce) { .la-lamp-wall-down .la-lamp-wall-down__fx-glow, .la-lamp-wall-down .la-lamp-wall-down__fx-beam { animation: none !important; } }
`

export function LampWallDownIcon({ size = 24, animate, className, ...props }: LampWallDownIconProps) {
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
      className={`la-lamp-wall-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-lamp-wall-down__fx-glow" fill="currentColor" d="M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z" />
      <path className="la-lamp-wall-down__fx-beam" fill="currentColor" stroke="none" d="M8.6 22.4h10.8l3.4 7.6a.7.7 0 0 1-.6 1H5.8a.7.7 0 0 1-.6-1z" />
      <path d="M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z" />
      <path d="M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
      <path d="M8 6h4a2 2 0 0 1 2 2v5" />
    </svg>
  )
}

export default LampWallDownIcon
