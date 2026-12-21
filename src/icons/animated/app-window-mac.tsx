import type { SVGProps } from 'react'

export interface AppWindowMacIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-app-window-mac__d1 { transform-box: view-box; transform-origin: 6px 8px; }
.la-app-window-mac__d2 { transform-box: view-box; transform-origin: 10px 8px; }
.la-app-window-mac__d3 { transform-box: view-box; transform-origin: 14px 8px; }
.la-app-window-mac:hover .la-app-window-mac__d1, .la-app-window-mac.la-on .la-app-window-mac__d1 { animation: la-app-window-mac-light .35s .1s ease-in-out both; }
.la-app-window-mac:hover .la-app-window-mac__d2, .la-app-window-mac.la-on .la-app-window-mac__d2 { animation: la-app-window-mac-light .35s .2s ease-in-out both; }
.la-app-window-mac:hover .la-app-window-mac__d3, .la-app-window-mac.la-on .la-app-window-mac__d3 { animation: la-app-window-mac-light .35s .3s ease-in-out both; }
@keyframes la-app-window-mac-light {
  0%, 90%, 100% { transform: none; }
  42% { transform: scale(1.55); }
}
@media (prefers-reduced-motion: reduce) { .la-app-window-mac .la-app-window-mac__d1, .la-app-window-mac .la-app-window-mac__d2, .la-app-window-mac .la-app-window-mac__d3 { animation: none !important; } }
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
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path className="la-app-window-mac__d1" d="M6 8h.01" />
      <path className="la-app-window-mac__d2" d="M10 8h.01" />
      <path className="la-app-window-mac__d3" d="M14 8h.01" />
    </svg>
  )
}

export default AppWindowMacIcon
