import type { SVGProps } from 'react'

export interface AppWindowMacIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-app-window-mac__frame { transform-box: view-box; transform-origin: 12px 12px; }
.la-app-window-mac__d1, .la-app-window-mac__d2, .la-app-window-mac__d3 { transform-box: fill-box; transform-origin: center; }
.la-app-window-mac:hover .la-app-window-mac__frame, .la-app-window-mac.la-on .la-app-window-mac__frame { animation: la-app-window-mac-focus .5s ease-out both; }
.la-app-window-mac:hover .la-app-window-mac__d1, .la-app-window-mac.la-on .la-app-window-mac__d1 { animation: la-app-window-mac-light .35s .1s cubic-bezier(.34,1.56,.64,1) both; }
.la-app-window-mac:hover .la-app-window-mac__d2, .la-app-window-mac.la-on .la-app-window-mac__d2 { animation: la-app-window-mac-light .35s .2s cubic-bezier(.34,1.56,.64,1) both; }
.la-app-window-mac:hover .la-app-window-mac__d3, .la-app-window-mac.la-on .la-app-window-mac__d3 { animation: la-app-window-mac-light .35s .3s cubic-bezier(.34,1.56,.64,1) both; }
@keyframes la-app-window-mac-focus {
  0%, 100% { transform: none; }
  35% { transform: scale(1.05); }
}
@keyframes la-app-window-mac-light {
  0% { transform: scale(0); }
  60% { transform: scale(1.8); }
  100% { transform: none; }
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
      <rect className="la-app-window-mac__frame" width="20" height="16" x="2" y="4" rx="2" />
      <path className="la-app-window-mac__d1" d="M6 8h.01" />
      <path className="la-app-window-mac__d2" d="M10 8h.01" />
      <path className="la-app-window-mac__d3" d="M14 8h.01" />
    </svg>
  )
}

export default AppWindowMacIcon
