import type { SVGProps } from 'react'

export interface AppWindowMacPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-app-window-mac-plus__sym { transform-box: view-box; transform-origin: 19px 17px; }
.la-app-window-mac-plus:hover .la-app-window-mac-plus__sym, .la-app-window-mac-plus.la-on .la-app-window-mac-plus__sym { animation: la-app-window-mac-plus-turn .45s ease-in-out both; }
.la-app-window-mac-plus:hover .la-app-window-mac-plus__win, .la-app-window-mac-plus.la-on .la-app-window-mac-plus__win { animation: la-app-window-mac-plus-expand .55s .3s ease-in-out both; }
.la-app-window-mac-plus__win { transform-box: view-box; transform-origin: 2px 4px; }
@keyframes la-app-window-mac-plus-turn {
  0% { transform: none; }
  28% { transform: rotate(-12deg) scale(.72); }
  62% { transform: rotate(8deg) scale(1.09); }
  100% { transform: none; }
}
@keyframes la-app-window-mac-plus-expand {
  0%, 100% { transform: none; }
  45% { transform: scale(1.06); }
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
