import type { SVGProps } from 'react'

export interface AppWindowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-app-window__frame { transform-box: view-box; transform-origin: 12px 20px; }
.la-app-window:hover .la-app-window__frame, .la-app-window.la-on .la-app-window__frame { animation: la-app-window-open .95s both; }
.la-app-window:hover .la-app-window__b1, .la-app-window.la-on .la-app-window__b1 { animation: la-app-window-b1 .95s ease-in-out both; }
.la-app-window:hover .la-app-window__b2, .la-app-window.la-on .la-app-window__b2 { animation: la-app-window-b2 .95s ease-in-out both; }
/* the window is minimised down to the taskbar, opens back out, and its two controls drop into the title bar */
@keyframes la-app-window-open {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, .4); }
  28% { transform: scale(.55); animation-timing-function: ease-in-out; }
  38% { transform: scale(.55); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-app-window-b1 {
  0%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  20%, 66% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.1; }
  82% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-app-window-b2 {
  0%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  20%, 78% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.1; }
  94% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .la-app-window .la-app-window__frame, .la-app-window .la-app-window__b1, .la-app-window .la-app-window__b2 { animation: none !important; }
}
`

export function AppWindowIcon({ size = 24, animate, className, ...props }: AppWindowIconProps) {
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
      className={`la-app-window${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-app-window__frame">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path className="la-app-window__b1" pathLength={1} d="M14 4v4" />
        <path className="la-app-window__b2" pathLength={1} d="M18 4v4" />
        <path d="M2 8h20" />
      </g>
    </svg>
  )
}

export default AppWindowIcon
