import type { SVGProps } from 'react'

export interface AppWindowMacPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// New window: the plus is picked up off its corner toward you with a slight tilt, held a beat, then pressed in hard; the
// window is knocked back by the blow and slides home.
const css = `
.la-app-window-mac-plus .la-app-window-mac-plus__sym { transform-box: view-box; transform-origin: 19px 17px; }
.la-app-window-mac-plus:hover .la-app-window-mac-plus__win, .la-app-window-mac-plus.la-on .la-app-window-mac-plus__win { animation: la-app-window-mac-plus-knock .85s both; }
.la-app-window-mac-plus:hover .la-app-window-mac-plus__sym, .la-app-window-mac-plus.la-on .la-app-window-mac-plus__sym { animation: la-app-window-mac-plus-press .85s both; }
@keyframes la-app-window-mac-plus-press {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24%, 36% { transform: rotate(-13deg) scale(1.32); stroke-width: 1.65px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-app-window-mac-plus-knock {
  0%, 44% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49%, 55% { transform: translate(-1px, 1.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-app-window-mac-plus .la-app-window-mac-plus__win, .la-app-window-mac-plus .la-app-window-mac-plus__sym { animation: none !important; } }
`

export function AppWindowMacPlusIcon({ size = 24, animate, className, ...props }: AppWindowMacPlusIconProps) {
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
      className={`la-app-window-mac-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-app-window-mac-plus__win">
        <path d="M22 11V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h9" />
        <path d="M6 8h.01" />
        <path d="M10 8h.01" />
      </g>
      <g className="la-app-window-mac-plus__sym">
        <path d="M16 17h6" />
        <path d="M19 14v6" />
      </g>
    </svg>
  )
}

export default AppWindowMacPlusIcon
