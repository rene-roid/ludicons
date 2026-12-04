import type { SVGProps } from 'react'

export interface AppWindowMacMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-app-window-mac-minus__sym { transform-box: fill-box; transform-origin: center; }
.la-app-window-mac-minus:hover .la-app-window-mac-minus__sym, .la-app-window-mac-minus.la-on .la-app-window-mac-minus__sym { animation: la-app-window-mac-minus-grow .35s cubic-bezier(.2,.9,.3,1) both; }
.la-app-window-mac-minus:hover .la-app-window-mac-minus__win, .la-app-window-mac-minus.la-on .la-app-window-mac-minus__win { animation: la-app-window-mac-minus-minimise .6s .25s ease-in-out both; }
.la-app-window-mac-minus__win { transform-box: view-box; transform-origin: 19px 17px; }
@keyframes la-app-window-mac-minus-grow {
  from { transform: scaleX(0); }
  to { transform: none; }
}
@keyframes la-app-window-mac-minus-minimise {
  0% { transform: none; }
  40% { transform: scale(.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-app-window-mac-minus .la-app-window-mac-minus__win, .la-app-window-mac-minus .la-app-window-mac-minus__sym { animation: none !important; } }
`

export function AppWindowMacMinusIcon({ size = 24, animate, className, ...props }: AppWindowMacMinusIconProps) {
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
      className={`la-app-window-mac-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-app-window-mac-minus__win">
        <path d="M13.354 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v7" />
        <path d="M6 8h.01" />
        <path d="M10 8h.01" />
      </g>
      <path className="la-app-window-mac-minus__sym" d="M16 17h6" />
    </svg>
  )
}

export default AppWindowMacMinusIcon
