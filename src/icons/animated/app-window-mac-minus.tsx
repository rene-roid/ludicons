import { useId, type SVGProps } from 'react'

export interface AppWindowMacMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Minimised: the whole window is sucked down into its minus, which swells as it swallows it and is all that is left
// for a moment, and then the window shoots back out of it.
const css = `
.la-app-window-mac-minus .la-app-window-mac-minus__win { transform-box: view-box; transform-origin: 19px 17px; }
.la-app-window-mac-minus:hover .la-app-window-mac-minus__win, .la-app-window-mac-minus.la-on .la-app-window-mac-minus__win { animation: la-app-window-mac-minus-win 0.95s both; }
.la-app-window-mac-minus:hover .la-app-window-mac-minus__inner, .la-app-window-mac-minus.la-on .la-app-window-mac-minus__inner { animation: la-app-window-mac-minus-inner 0.95s steps(1, end) both; }
.la-app-window-mac-minus:hover .la-app-window-mac-minus__minus, .la-app-window-mac-minus.la-on .la-app-window-mac-minus__minus { animation: la-app-window-mac-minus-minus 0.95s both; }
@keyframes la-app-window-mac-minus-win {
  0% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  8% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: linear; }
  10.75% { opacity: 1; transform: scale(0.98); stroke-width: 2.03px; animation-timing-function: linear; }
  13.5% { opacity: 1; transform: scale(0.94); stroke-width: 2.12px; animation-timing-function: linear; }
  16.25% { opacity: 1; transform: scale(0.88); stroke-width: 2.28px; animation-timing-function: linear; }
  19% { opacity: 1; transform: scale(0.79); stroke-width: 2.55px; animation-timing-function: linear; }
  21.75% { opacity: 1; transform: scale(0.67); stroke-width: 2.97px; animation-timing-function: linear; }
  24.5% { opacity: 1; transform: scale(0.54); stroke-width: 3.73px; animation-timing-function: linear; }
  27.25% { opacity: 1; transform: scale(0.38); stroke-width: 5.27px; animation-timing-function: linear; }
  30% { opacity: 1; transform: scale(0.2); stroke-width: 10px; animation-timing-function: steps(1, end); }
  30.1% { opacity: 0; transform: scale(0.2); stroke-width: 10px; animation-timing-function: steps(1, end); }
  48% { opacity: 1; transform: scale(0.2); stroke-width: 10px; animation-timing-function: linear; }
  51% { opacity: 1; transform: scale(0.38); stroke-width: 5.28px; animation-timing-function: linear; }
  54% { opacity: 1; transform: scale(0.53); stroke-width: 3.76px; animation-timing-function: linear; }
  57% { opacity: 1; transform: scale(0.66); stroke-width: 3.03px; animation-timing-function: linear; }
  60% { opacity: 1; transform: scale(0.77); stroke-width: 2.61px; animation-timing-function: linear; }
  63% { opacity: 1; transform: scale(0.85); stroke-width: 2.36px; animation-timing-function: linear; }
  66% { opacity: 1; transform: scale(0.91); stroke-width: 2.19px; animation-timing-function: linear; }
  69% { opacity: 1; transform: scale(0.96); stroke-width: 2.09px; animation-timing-function: linear; }
  72% { opacity: 1; transform: scale(0.98); stroke-width: 2.03px; animation-timing-function: linear; }
  75% { opacity: 1; transform: scale(1); stroke-width: 2.01px; animation-timing-function: linear; }
  78% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; stroke-width: 2px; }
}
@keyframes la-app-window-mac-minus-inner {
  0% { opacity: 1; }
  21% { opacity: 0; }
  56%, 100% { opacity: 1; }
}
@keyframes la-app-window-mac-minus-minus {
  0%, 24% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33%, 42% { stroke-width: 4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-app-window-mac-minus .la-app-window-mac-minus__win, .la-app-window-mac-minus .la-app-window-mac-minus__inner, .la-app-window-mac-minus .la-app-window-mac-minus__minus { animation: none !important; } }
`

export function AppWindowMacMinusIcon({ size = 24, animate, className, ...props }: AppWindowMacMinusIconProps) {
  const uid = `la-app-window-mac-minus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      <defs>
        <mask id={`${uid}-m`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v14.4h-9.4v5.2H24V24H0z" />
        </mask>
      </defs>
      <g mask={`url(#${uid}-m)`}>
      <g className="la-app-window-mac-minus__win">
        <path d="M13.354 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v7" />
        <g className="la-app-window-mac-minus__inner">
          <path d="M6 8h.01" />
          <path d="M10 8h.01" />
        </g>
      </g>
      </g>
      <path className="la-app-window-mac-minus__minus" d="M16 17h6" />
    </svg>
  )
}

export default AppWindowMacMinusIcon
