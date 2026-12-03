import type { SVGProps } from 'react'

export interface AppWindowMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-app-window-minus__sym { transform-box: fill-box; transform-origin: center; }
.la-app-window-minus:hover .la-app-window-minus__sym, .la-app-window-minus.la-on .la-app-window-minus__sym { animation: la-app-window-minus-grow .35s cubic-bezier(.34,1.56,.64,1) both; }
.la-app-window-minus:hover .la-app-window-minus__win, .la-app-window-minus.la-on .la-app-window-minus__win { animation: la-app-window-minus-minimise .6s .25s ease-in-out both; }
.la-app-window-minus__win { transform-box: view-box; transform-origin: 19px 17px; }
@keyframes la-app-window-minus-grow {
  from { transform: scaleX(0); }
  to { transform: none; }
}
@keyframes la-app-window-minus-minimise {
  0%, 100% { transform: none; }
  40% { transform: scale(.86); }
  70% { transform: scale(1.02); }
}
@media (prefers-reduced-motion: reduce) { .la-app-window-minus .la-app-window-minus__win, .la-app-window-minus .la-app-window-minus__sym { animation: none !important; } }
`

export function AppWindowMinusIcon({ size = 24, animate, className, ...props }: AppWindowMinusIconProps) {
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
      className={`la-app-window-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-app-window-minus__win">
        <path d="M13.354 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v7" />
        <path d="M14 4v4" />
        <path d="M18 4v4" />
        <path d="M22 8H2" />
      </g>
      <path className="la-app-window-minus__sym" d="M16 17h6" />
    </svg>
  )
}

export default AppWindowMinusIcon
