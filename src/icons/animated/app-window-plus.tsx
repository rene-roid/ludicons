import { useId, type SVGProps } from 'react'

export interface AppWindowPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// New window: the plus is pressed, a little window pops up beside it in front of the old one, then opens out until
// it covers it completely, and its title bar and two dividers come on.
const css = `
.la-app-window-plus .la-app-window-plus__fx-new { opacity: 0; }
.la-app-window-plus .la-app-window-plus__fx-cover { opacity: 0; }
.la-app-window-plus:hover .la-app-window-plus__plus, .la-app-window-plus.la-on .la-app-window-plus__plus { animation: la-app-window-plus-plus 0.89s both; }
.la-app-window-plus:hover .la-app-window-plus__bar, .la-app-window-plus.la-on .la-app-window-plus__bar { animation: la-app-window-plus-bar 0.89s steps(1, end) both; }
.la-app-window-plus:hover .la-app-window-plus__tick-1, .la-app-window-plus.la-on .la-app-window-plus__tick-1 { animation: la-app-window-plus-tick-1 0.89s steps(1, end) both; }
.la-app-window-plus:hover .la-app-window-plus__tick-2, .la-app-window-plus.la-on .la-app-window-plus__tick-2 { animation: la-app-window-plus-tick-2 0.89s steps(1, end) both; }
.la-app-window-plus:hover .la-app-window-plus__fx-new, .la-app-window-plus.la-on .la-app-window-plus__fx-new { animation: la-app-window-plus-new 0.89s both; }
.la-app-window-plus:hover .la-app-window-plus__fx-cover, .la-app-window-plus.la-on .la-app-window-plus__fx-cover { animation: la-app-window-plus-new 0.89s both; }
@keyframes la-app-window-plus-plus {
  0% { stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  13.44% { stroke-width: 3.3px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  29.12%, 100% { stroke-width: 2px; }
}
@keyframes la-app-window-plus-bar {
  0% { opacity: 1; }
  64.96% { opacity: 0; }
  67.3%, 100% { opacity: 1; }
}
@keyframes la-app-window-plus-tick-1 {
  0% { opacity: 1; }
  64.96% { opacity: 0; }
  73.92%, 100% { opacity: 1; }
}
@keyframes la-app-window-plus-tick-2 {
  0% { opacity: 1; }
  64.96% { opacity: 0; }
  84%, 100% { opacity: 1; }
}
@keyframes la-app-window-plus-new {
  0% { opacity: 0; x: 12.6px; y: 15.6px; width: 0.5px; height: 0.5px; animation-timing-function: steps(1, end); }
  15.68% { opacity: 1; x: 12.6px; y: 15.6px; width: 0.5px; height: 0.5px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.08%, 47.04% { opacity: 1; x: 5.8px; y: 10.6px; width: 7.2px; height: 5.8px; animation-timing-function: cubic-bezier(.6, 0, .7, .8); }
  67.2% { opacity: 1; x: 2px; y: 4px; width: 20px; height: 16px; animation-timing-function: steps(1, end); }
  67.31%, 100% { opacity: 0; x: 2px; y: 4px; width: 20px; height: 16px; }
}
@media (prefers-reduced-motion: reduce) { .la-app-window-plus .la-app-window-plus__bar, .la-app-window-plus .la-app-window-plus__plus, .la-app-window-plus .la-app-window-plus__tick-1, .la-app-window-plus .la-app-window-plus__tick-2, .la-app-window-plus .la-app-window-plus__fx-new, .la-app-window-plus .la-app-window-plus__fx-cover { animation: none !important; } }
`

export function AppWindowPlusIcon({ size = 24, animate, className, ...props }: AppWindowPlusIconProps) {
  const uid = `la-app-window-plus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-app-window-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${uid}-old`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-app-window-plus__fx-cover" x="2" y="4" width="20" height="16" rx="2" fill="#000" stroke="none" />
        </mask>
        <mask id={`${uid}-gap`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v12H14v12H0z" />
        </mask>
      </defs>
      <g mask={`url(#${uid}-old)`}>
        <path d="M22 11V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h9" />
        <path className="la-app-window-plus__bar" d="M2 8h20" />
        <path className="la-app-window-plus__tick-1" d="M14 4v4" />
        <path className="la-app-window-plus__tick-2" d="M18 4v4" />
      </g>
      <g mask={`url(#${uid}-gap)`}>
        <rect className="la-app-window-plus__fx-new" x="2" y="4" width="20" height="16" rx="2" />
      </g>
      <g className="la-app-window-plus__plus">
        <path d="M16 17h6" />
        <path d="M19 14v6" />
      </g>
    </svg>
  )
}

export default AppWindowPlusIcon
