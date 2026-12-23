import type { SVGProps } from 'react'

export interface DockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Launching an app: the bar breaks up into three app icons that swell one after another as if a pointer ran over
// them, the last one is clicked, hops up out of the dock and opens into a window that fills the screen, then shrinks
// back into the dock.
const css = `
.la-dock .la-dock__fx-a, .la-dock .la-dock__fx-b, .la-dock .la-dock__fx-c { opacity: 0; transform-box: fill-box; transform-origin: 50% 100%; }
.la-dock .la-dock__fx-window { opacity: 0; transform-box: view-box; transform-origin: 18.2px 10.6px; }
.la-dock:hover .la-dock__bar, .la-dock.la-on .la-dock__bar { animation: la-dock-bar 1.3s both; }
.la-dock:hover .la-dock__fx-a, .la-dock.la-on .la-dock__fx-a { animation: la-dock-a 1.3s both; }
.la-dock:hover .la-dock__fx-b, .la-dock.la-on .la-dock__fx-b { animation: la-dock-b 1.3s both; }
.la-dock:hover .la-dock__fx-c, .la-dock.la-on .la-dock__fx-c { animation: la-dock-c 1.3s both; }
.la-dock:hover .la-dock__fx-window, .la-dock.la-on .la-dock__fx-window { animation: la-dock-window 1.3s both; }
@keyframes la-dock-bar {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2% { opacity: 0; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 1; }
}
@keyframes la-dock-a {
  0% { opacity: 0; transform: scale(1.41, .59); animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: scale(1.41, .59); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { opacity: 1; transform: translate(-0.5px, 0px) scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29% { opacity: 1; transform: translate(-0.9px, 0px) scale(1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; transform: scale(1.41, .59); animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: scale(1.41, .59); }
}
@keyframes la-dock-b {
  0% { opacity: 0; transform: scale(1.41, .59); animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: scale(1.41, .59); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { opacity: 1; transform: translate(0.9px, 0px) scale(1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29% { opacity: 1; transform: translate(0px, 0px) scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38% { opacity: 1; transform: translate(-0.9px, 0px) scale(1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; transform: scale(1.41, .59); animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: scale(1.41, .59); }
}
@keyframes la-dock-c {
  0% { opacity: 0; transform: scale(1.41, .59); animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: scale(1.41, .59); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29% { opacity: 1; transform: translate(0.9px, 0px) scale(1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38% { opacity: 1; transform: translate(0.4px, 0px) scale(1.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { opacity: 1; transform: translate(0px, 0px) scale(1.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { opacity: 1; transform: translate(0px, -3.2px) scale(1); animation-timing-function: linear; }
  78% { opacity: 1; transform: translate(0px, -3.2px) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; transform: scale(1.41, .59); animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: scale(1.41, .59); }
}
@keyframes la-dock-window {
  0% { opacity: 0; transform: scale(.224, .47); animation-timing-function: steps(1, end); }
  52% { opacity: 1; transform: scale(.224, .47); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62% { opacity: 1; transform: none; animation-timing-function: linear; }
  70% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  79% { opacity: 1; transform: scale(.224, .47); animation-timing-function: steps(1, end); }
  79.1%, 100% { opacity: 0; transform: scale(.224, .47); }
}
@media (prefers-reduced-motion: reduce) { .la-dock .la-dock__bar, .la-dock .la-dock__fx-a, .la-dock .la-dock__fx-b, .la-dock .la-dock__fx-c, .la-dock .la-dock__fx-window { animation: none !important; } }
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
      <rect className="la-dock__fx-a" x="5.5" y="13.7" width="3.4" height="3.4" rx="1" fill="currentColor" stroke="none" />
      <rect className="la-dock__fx-b" x="10.3" y="13.7" width="3.4" height="3.4" rx="1" fill="currentColor" stroke="none" />
      <rect className="la-dock__fx-c" x="15.1" y="13.7" width="3.4" height="3.4" rx="1" fill="currentColor" stroke="none" />
      <rect className="la-dock__fx-window" x="4.4" y="10.4" width="15.2" height="7.2" rx="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default DockIcon
