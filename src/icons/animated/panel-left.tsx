import { type SVGProps, useId } from 'react'

export interface PanelLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Click, click, click: ink runs down the sidebar and its three buttons shine white; the big one jumps from one to the next, and every time
// another page comes up beside it, a picture, a chart, a play button; then the ink runs back up and the window is empty.
// The buttons are cut out of the solid sidebar with a mask.
const css = `
.la-panel-left .la-panel-left__fx-side { opacity: 0; }
.la-panel-left .la-panel-left__fx-on { opacity: 0;  }
.la-panel-left .la-panel-left__fx-p1, .la-panel-left .la-panel-left__fx-p2, .la-panel-left .la-panel-left__fx-p3 { opacity: 0; transform-box: view-box; transform-origin: 15px 12px; }
.la-panel-left:hover .la-panel-left__fx-side, .la-panel-left.la-on .la-panel-left__fx-side { animation: la-panel-left-side 1.4s both; }
.la-panel-left:hover .la-panel-left__fx-on, .la-panel-left.la-on .la-panel-left__fx-on { animation: la-panel-left-on 1.4s both; }
.la-panel-left:hover .la-panel-left__fx-p1, .la-panel-left.la-on .la-panel-left__fx-p1 { animation: la-panel-left-p1 1.4s both; }
.la-panel-left:hover .la-panel-left__fx-p2, .la-panel-left.la-on .la-panel-left__fx-p2 { animation: la-panel-left-p2 1.4s both; }
.la-panel-left:hover .la-panel-left__fx-p3, .la-panel-left.la-on .la-panel-left__fx-p3 { animation: la-panel-left-p3 1.4s both; }
@keyframes la-panel-left-side {
  0% { opacity: 0; d: path('M3 3 9 3 9 3.2 3 3.2z'); animation-timing-function: steps(1, end); }
  2.14% { opacity: 1; d: path('M3 3 9 3 9 3.2 3 3.2z'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.57%, 85% { opacity: 1; d: path('M3 3 9 3 9 21 3 21z'); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95% { opacity: 1; d: path('M3 3 9 3 9 3.2 3 3.2z'); animation-timing-function: steps(1, end); }
  95.07%, 100% { opacity: 0; d: path('M3 3 9 3 9 3.2 3 3.2z'); }
}
@keyframes la-panel-left-on {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  13.57%, 34.29% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.71%, 57.86% { opacity: 1; transform: translateY(5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.29%, 95% { opacity: 1; transform: translateY(10px); animation-timing-function: steps(1, end); }
  95.07%, 100% { opacity: 0; transform: none; }
}
@keyframes la-panel-left-p1 {
  0% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  13.57% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.86%, 36.36% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  36.43%, 100% { opacity: 0; transform: none; }
}
@keyframes la-panel-left-p2 {
  0% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  36.43% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.71%, 59.93% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  60%, 100% { opacity: 0; transform: none; }
}
@keyframes la-panel-left-p3 {
  0% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  60% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.29%, 84.93% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  85%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-panel-left .la-panel-left__fx-side, .la-panel-left .la-panel-left__fx-on, .la-panel-left .la-panel-left__fx-p1, .la-panel-left .la-panel-left__fx-p2, .la-panel-left .la-panel-left__fx-p3 { animation: none !important; } }
`

export function PanelLeftIcon({ size = 24, animate, className, ...props }: PanelLeftIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-panel-left-frame-${uid}`
  const buttonsId = `la-panel-left-buttons-${uid}`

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
      className={`la-panel-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={frameId}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </clipPath>
        <mask id={buttonsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g fill="black" stroke="none">
            <path d="M5.9 6.2a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6zM5.9 11.2a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6zM5.9 16.2a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z" />
            <circle className="la-panel-left__fx-on" cx="5.9" cy="7" r="1.6" />
          </g>
        </mask>
      </defs>
      <g clipPath={`url(#${frameId})`}>
        <g mask={`url(#${buttonsId})`}>
          <path className="la-panel-left__fx-side" fill="currentColor" stroke="none" d="M3 3 9 3 9 21 3 21z" />
        </g>
      </g>
      <g fill="currentColor" stroke="none">
        <path className="la-panel-left__fx-p1" d="M11.6 17.5 14 12.5l1.7 2.7 1-1.3 2 3.6zM17.2 7.2a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" />
        <path className="la-panel-left__fx-p2" d="M11.7 12.5h1.8v5h-1.8zM14.3 9.5h1.8v8h-1.8zM16.9 6.5h1.8v11h-1.8z" />
        <path className="la-panel-left__fx-p3" d="M12.7 8.2a.8.8 0 0 1 1.2-.7l5.3 3.8a.8.8 0 0 1 0 1.4l-5.3 3.8a.8.8 0 0 1-1.2-.7z" />
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M9 3v18" />
    </svg>
  )
}

export default PanelLeftIcon
