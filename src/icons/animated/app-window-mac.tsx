import type { SVGProps } from 'react'

export interface AppWindowMacIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Minimised like app-window: the window drops down into the dock, opens back out, and its three round lights come on
// one after another along the title bar.
const css = `
.la-app-window-mac .la-app-window-mac__frame { transform-box: view-box; transform-origin: 12px 20px; }
.la-app-window-mac .la-app-window-mac__d1 { transform-box: view-box; transform-origin: 6px 8px; }
.la-app-window-mac .la-app-window-mac__d2 { transform-box: view-box; transform-origin: 10px 8px; }
.la-app-window-mac .la-app-window-mac__d3 { transform-box: view-box; transform-origin: 14px 8px; }
.la-app-window-mac:hover .la-app-window-mac__frame, .la-app-window-mac.la-on .la-app-window-mac__frame { animation: la-app-window-mac-open .95s both; }
.la-app-window-mac:hover .la-app-window-mac__d1, .la-app-window-mac.la-on .la-app-window-mac__d1 { animation: la-app-window-mac-light-1 .95s both; }
.la-app-window-mac:hover .la-app-window-mac__d2, .la-app-window-mac.la-on .la-app-window-mac__d2 { animation: la-app-window-mac-light-2 .95s both; }
.la-app-window-mac:hover .la-app-window-mac__d3, .la-app-window-mac.la-on .la-app-window-mac__d3 { animation: la-app-window-mac-light-3 .95s both; }
@keyframes la-app-window-mac-open {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .75, .4); }
  28% { transform: scale(.55); animation-timing-function: ease-in-out; }
  38% { transform: scale(.55); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-app-window-mac-light-1 {
  0%, 6% { transform: none; animation-timing-function: ease-in; }
  18%, 56% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { transform: scale(1.65); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-app-window-mac-light-2 {
  0%, 6% { transform: none; animation-timing-function: ease-in; }
  18%, 65% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73% { transform: scale(1.65); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  89%, 100% { transform: none; }
}
@keyframes la-app-window-mac-light-3 {
  0%, 6% { transform: none; animation-timing-function: ease-in; }
  18%, 74% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82% { transform: scale(1.65); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-app-window-mac .la-app-window-mac__frame, .la-app-window-mac .la-app-window-mac__d1, .la-app-window-mac .la-app-window-mac__d2, .la-app-window-mac .la-app-window-mac__d3 { animation: none !important; } }
`

export function AppWindowMacIcon({ size = 24, animate, className, ...props }: AppWindowMacIconProps) {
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
      className={`la-app-window-mac${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-app-window-mac__frame">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path className="la-app-window-mac__d1" d="M6 8h.01" />
        <path className="la-app-window-mac__d2" d="M10 8h.01" />
        <path className="la-app-window-mac__d3" d="M14 8h.01" />
      </g>
    </svg>
  )
}

export default AppWindowMacIcon
