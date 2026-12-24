import { type SVGProps } from 'react'

export interface DockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The dock comes alive: its bar parts into three apps, they swell one after another as if a pointer ran along them,
// and close up into the bar again.
const css = `
.la-dock .la-dock__fx-a, .la-dock .la-dock__fx-b, .la-dock .la-dock__fx-c { opacity: 0; transform-box: fill-box; transform-origin: 50% 100%; }
.la-dock:hover .la-dock__bar, .la-dock.la-on .la-dock__bar { animation: la-dock-bar 1s both; }
.la-dock:hover .la-dock__fx-a, .la-dock.la-on .la-dock__fx-a { animation: la-dock-fx-a 1s both; }
.la-dock:hover .la-dock__fx-b, .la-dock.la-on .la-dock__fx-b { animation: la-dock-fx-b 1s both; }
.la-dock:hover .la-dock__fx-c, .la-dock.la-on .la-dock__fx-c { animation: la-dock-fx-c 1s both; }
@keyframes la-dock-bar {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2% { opacity: 0; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 1; }
}
@keyframes la-dock-fx-a {
  0% { opacity: 0; transform: scale(1.41, .59); animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: scale(1.41, .59); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27% { opacity: 1; transform: translateX(-0.4px) scale(1.6); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39% { opacity: 1; transform: translateX(-0.7px) scale(1.1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  64%, 68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; transform: scale(1.41, .59); animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; transform: scale(1.41, .59); }
}
@keyframes la-dock-fx-b {
  0% { opacity: 0; transform: scale(1.41, .59); animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: scale(1.41, .59); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27% { opacity: 1; transform: translateX(0.8px) scale(1.1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39% { opacity: 1; transform: translateX(0px) scale(1.6); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51% { opacity: 1; transform: translateX(-0.8px) scale(1.1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  64%, 68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; transform: scale(1.41, .59); animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; transform: scale(1.41, .59); }
}
@keyframes la-dock-fx-c {
  0% { opacity: 0; transform: scale(1.41, .59); animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: scale(1.41, .59); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39% { opacity: 1; transform: translateX(0.7px) scale(1.1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51% { opacity: 1; transform: translateX(0.4px) scale(1.6); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  64%, 68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; transform: scale(1.41, .59); animation-timing-function: steps(1, end); }
  90.1%, 100% { opacity: 0; transform: scale(1.41, .59); }
}
@media (prefers-reduced-motion: reduce) { .la-dock .la-dock__bar, .la-dock .la-dock__fx-a, .la-dock .la-dock__fx-b, .la-dock .la-dock__fx-c { animation: none !important; } }
`

export function DockIcon({ size = 24, animate, className, ...props }: DockIconProps) {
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
      className={`la-dock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2 8h20" />
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path className="la-dock__bar" d="M6 16h12" />
      <g fill="currentColor" stroke="none">
        <rect className="la-dock__fx-a" x="5.5" y="13.7" width="3.4" height="3.4" rx="1" />
        <rect className="la-dock__fx-b" x="10.3" y="13.7" width="3.4" height="3.4" rx="1" />
        <rect className="la-dock__fx-c" x="15.1" y="13.7" width="3.4" height="3.4" rx="1" />
      </g>
    </svg>
  )
}

export default DockIcon
