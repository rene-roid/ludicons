import { type SVGProps } from 'react'

export interface FullscreenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Full screen: the window draws in a little, then grows until its edges join the four corners into one big screen; it
// stays there for a beat and shrinks back to a window.
const css = `
.la-fullscreen:hover .la-fullscreen__window, .la-fullscreen.la-on .la-fullscreen__window { animation: la-fullscreen-window 0.9s both; }
@keyframes la-fullscreen-window {
  0% { x: 7px; y: 8px; width: 10px; height: 8px; rx: 1px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { x: 8px; y: 9px; width: 8px; height: 6px; rx: 1px; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  44.44%, 60% { x: 3px; y: 3px; width: 18px; height: 18px; rx: 2px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  95.56%, 100% { x: 7px; y: 8px; width: 10px; height: 8px; rx: 1px; }
}
@media (prefers-reduced-motion: reduce) { .la-fullscreen .la-fullscreen__window { animation: none !important; } }
`

export function FullscreenIcon({ size = 24, animate, className, ...props }: FullscreenIconProps) {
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
      className={`la-fullscreen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <rect className="la-fullscreen__window" width="10" height="8" x="7" y="8" rx="1" />
    </svg>
  )
}

export default FullscreenIcon
