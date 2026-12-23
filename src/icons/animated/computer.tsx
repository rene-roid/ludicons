import type { SVGProps } from 'react'

export interface ComputerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on and off, like an old CRT: a bright line flashes across the middle of the screen, opens out top and
// bottom until the picture fills the screen, holds lit, then the set is switched off and the picture collapses back
// into a line, the line shrinks to a dot in the middle, and the dot goes out. The picture is an unstroked __fx
// rect a unit inside the screen's stroke, so it never touches the bezel.
const css = `
.la-computer__fx-picture { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-computer:hover .la-computer__fx-picture, .la-computer.la-on .la-computer__fx-picture { animation: la-computer-crt 1.2s both, la-computer-power 1.2s steps(1, end) both; }
@keyframes la-computer-crt {
  0%, 4% { transform: scale(.06, .14); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  14% { transform: scale(1, .14); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26%, 58% { transform: none; animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  66% { transform: scale(1, .12); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  76%, 100% { transform: scale(.07, .12); }
}
@keyframes la-computer-power {
  0%, 4% { opacity: 0; }
  4.1%, 84% { opacity: 1; }
  84.1%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-computer .la-computer__fx-picture { animation: none !important; } }
`

export function ComputerIcon({ size = 24, animate, className, ...props }: ComputerIconProps) {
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
      className={`la-computer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 18h6" />
      <path d="M6 18h.01" />
      <path d="M8 6h1" />
      <rect x="2" y="14" width="20" height="8" rx="2" />
      <rect x="4" y="2" width="16" height="12" rx="2" />
      <rect className="la-computer__fx-picture" x="6" y="4" width="12" height="8" rx="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default ComputerIcon
