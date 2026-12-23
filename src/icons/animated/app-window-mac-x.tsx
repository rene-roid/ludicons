import type { SVGProps } from 'react'

export interface AppWindowMacXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Close it: the X is peeled off its corner and tilted back, held a beat, then slammed down flat again; the window is
// knocked back by the blow and slides home.
const css = `
.la-app-window-mac-x .la-app-window-mac-x__sym { transform-box: view-box; transform-origin: 19px 17px; }
.la-app-window-mac-x:hover .la-app-window-mac-x__win, .la-app-window-mac-x.la-on .la-app-window-mac-x__win { animation: la-app-window-mac-x-knock .85s both; }
.la-app-window-mac-x:hover .la-app-window-mac-x__sym, .la-app-window-mac-x.la-on .la-app-window-mac-x__sym { animation: la-app-window-mac-x-slam .85s both; }
@keyframes la-app-window-mac-x-slam {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  24%, 36% { transform: rotate(-13deg) scale(1.32); stroke-width: 1.65px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-app-window-mac-x-knock {
  0%, 44% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49%, 55% { transform: translate(-1px, 1.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-app-window-mac-x .la-app-window-mac-x__win, .la-app-window-mac-x .la-app-window-mac-x__sym { animation: none !important; } }
`

export function AppWindowMacXIcon({ size = 24, animate, className, ...props }: AppWindowMacXIconProps) {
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
      className={`la-app-window-mac-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-app-window-mac-x__win">
        <path d="M12.5 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4.5" />
        <path d="M6 8h.01" />
        <path d="M10 8h.01" />
      </g>
      <g className="la-app-window-mac-x__sym">
        <path d="m16.5 14.5 5 5" />
        <path d="m21.5 14.5-5 5" />
      </g>
    </svg>
  )
}

export default AppWindowMacXIcon
