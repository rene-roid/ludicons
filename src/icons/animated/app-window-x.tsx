import type { SVGProps } from 'react'

export interface AppWindowXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-app-window-x:hover .la-app-window-x__x1, .la-app-window-x.la-on .la-app-window-x__x1 { animation: la-app-window-x-draw .18s ease-out both; }
.la-app-window-x:hover .la-app-window-x__x2, .la-app-window-x.la-on .la-app-window-x__x2 { animation: la-app-window-x-draw .18s .16s ease-out both; }
.la-app-window-x:hover .la-app-window-x__win, .la-app-window-x.la-on .la-app-window-x__win { animation: la-app-window-x-shake .5s .32s ease-in-out both; }
@keyframes la-app-window-x-draw {
  from { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
  to { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-app-window-x-shake {
  0%, 100% { transform: none; }
  18% { transform: translateX(-1px); }
  38% { transform: translateX(1px); }
  58% { transform: translateX(-.6px); }
  78% { transform: translateX(.3px); }
}
@media (prefers-reduced-motion: reduce) { .la-app-window-x .la-app-window-x__win, .la-app-window-x .la-app-window-x__x1, .la-app-window-x .la-app-window-x__x2 { animation: none !important; } }
`

export function AppWindowXIcon({ size = 24, animate, className, ...props }: AppWindowXIconProps) {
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
      className={`la-app-window-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-app-window-x__win">
        <path d="M12.5 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4.5" />
        <path d="M14 4v4" />
        <path d="M18 4v4" />
        <path d="M2 8h20" />
      </g>
      <path className="la-app-window-x__x1" pathLength={1} d="m16.5 14.5 5 5" />
      <path className="la-app-window-x__x2" pathLength={1} d="m21.5 14.5-5 5" />
    </svg>
  )
}

export default AppWindowXIcon
