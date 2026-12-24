import type { SVGProps } from 'react'

export interface MinimizeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Made small: the four corners step back and close in together on the middle until they almost touch, hold it there,
// and glide home.
const css = `
.la-minimize:hover .la-minimize__nw, .la-minimize.la-on .la-minimize__nw { animation: la-minimize-nw 0.88s both; }
.la-minimize:hover .la-minimize__ne, .la-minimize.la-on .la-minimize__ne { animation: la-minimize-ne 0.88s both; }
.la-minimize:hover .la-minimize__se, .la-minimize.la-on .la-minimize__se { animation: la-minimize-se 0.88s both; }
.la-minimize:hover .la-minimize__sw, .la-minimize.la-on .la-minimize__sw { animation: la-minimize-sw 0.88s both; }
@keyframes la-minimize-nw {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.05%, 19.32% { transform: translate(-1.6px, -1.6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  43.18%, 61.36% { transform: translate(2.5px, 2.5px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.73%, 100% { transform: none; }
}
@keyframes la-minimize-ne {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.05%, 19.32% { transform: translate(1.6px, -1.6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  43.18%, 61.36% { transform: translate(-2.5px, 2.5px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.73%, 100% { transform: none; }
}
@keyframes la-minimize-se {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.05%, 19.32% { transform: translate(1.6px, 1.6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  43.18%, 61.36% { transform: translate(-2.5px, -2.5px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.73%, 100% { transform: none; }
}
@keyframes la-minimize-sw {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.05%, 19.32% { transform: translate(-1.6px, 1.6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  43.18%, 61.36% { transform: translate(2.5px, -2.5px); animation-timing-function: cubic-bezier(.35, 0, .1, 1); }
  97.73%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-minimize .la-minimize__nw, .la-minimize .la-minimize__ne, .la-minimize .la-minimize__se, .la-minimize .la-minimize__sw { animation: none !important; } }
`

export function MinimizeIcon({ size = 24, animate, className, ...props }: MinimizeIconProps) {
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
      className={`la-minimize${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-minimize__nw" d="M8 3v3a2 2 0 0 1-2 2H3" />
      <path className="la-minimize__ne" d="M21 8h-3a2 2 0 0 1-2-2V3" />
      <path className="la-minimize__sw" d="M3 16h3a2 2 0 0 1 2 2v3" />
      <path className="la-minimize__se" d="M16 21v-3a2 2 0 0 1 2-2h3" />
    </svg>
  )
}

export default MinimizeIcon
