import { type SVGProps, useId } from 'react'

export interface MouseLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Double click: the left button is pressed, click, click, and turns solid each time, and out of it a window flies open over the
// mouse, with a solid title bar and a page that fills up with text; then it is closed again.
// The window, drawn fatter in a mask, keeps a clear edge round it.
const css = `
.la-mouse-left .la-mouse-left__button { transform-box: view-box; transform-origin: 7px 4px; }
.la-mouse-left .la-mouse-left__fx-window { opacity: 0; transform-box: view-box; transform-origin: 7px 6px; }
.la-mouse-left:hover .la-mouse-left__knock, .la-mouse-left.la-on .la-mouse-left__knock { animation: la-mouse-left-knock 1.35s both; }
.la-mouse-left:hover .la-mouse-left__button, .la-mouse-left.la-on .la-mouse-left__button { animation: la-mouse-left-button 1.35s both; }
.la-mouse-left:hover .la-mouse-left__fx-window, .la-mouse-left.la-on .la-mouse-left__fx-window { animation: la-mouse-left-window 1.35s both; }
.la-mouse-left:hover .la-mouse-left__fx-window-a, .la-mouse-left.la-on .la-mouse-left__fx-window-a { animation: la-mouse-left-window-a 1.35s both; }
.la-mouse-left:hover .la-mouse-left__fx-window-b, .la-mouse-left.la-on .la-mouse-left__fx-window-b { animation: la-mouse-left-window-b 1.35s both; }
@keyframes la-mouse-left-knock {
  0%, 4.37% { transform: none; animation-timing-function: steps(1, end); }
  4.44% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.56%, 17.7% { transform: none; animation-timing-function: steps(1, end); }
  17.78% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.89%, 100% { transform: none; }
}
@keyframes la-mouse-left-button {
  0%, 1.48% { transform: none; fill: transparent; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  5.19%, 8.15% { transform: scale(1.3); fill: currentColor; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.33%, 14.81% { transform: none; fill: transparent; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.52%, 23.7% { transform: scale(1.3); fill: currentColor; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.89%, 100% { transform: none; fill: transparent; }
}
@keyframes la-mouse-left-window {
  0% { opacity: 0; transform: scale(.15); animation-timing-function: steps(1, end); }
  22.22% { opacity: 1; transform: scale(.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33%, 81.48% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.37% { opacity: 1; transform: scale(.15); animation-timing-function: steps(1, end); }
  90.44%, 100% { opacity: 0; transform: scale(.15); }
}
@keyframes la-mouse-left-window-a {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  34.81% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: steps(5, end); }
  47.41%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-mouse-left-window-b {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  48.89% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.85; animation-timing-function: steps(4, end); }
  59.26%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-left .la-mouse-left__knock, .la-mouse-left .la-mouse-left__button, .la-mouse-left .la-mouse-left__fx-window, .la-mouse-left .la-mouse-left__fx-window-a, .la-mouse-left .la-mouse-left__fx-window-b { animation: none !important; } }
`

export function MouseLeftIcon({ size = 24, animate, className, ...props }: MouseLeftIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-mouse-left-behind-${uid}`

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
      className={`la-mouse-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={behindId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <rect className="la-mouse-left__fx-window" x="3" y="8" width="18" height="14" rx="2" fill="black" stroke="black" strokeWidth={5} />
        </mask>
      </defs>
      <g mask={`url(#${behindId})`}>
        <g className="la-mouse-left__knock">
          <path d="M12 7.318V10" />
          <path d="M5 10v5a7 7 0 0 0 14 0V9c0-3.527-2.608-6.515-6-7" />
          <circle className="la-mouse-left__button" cx="7" cy="4" r="2" />
        </g>
      </g>
      <g className="la-mouse-left__fx-window">
        <path className="la-mouse-left__fx-window-bar" fill="currentColor" stroke="none" d="M5 7.5h14a2 2 0 0 1 2 2V12H3V9.5a2 2 0 0 1 2-2z" />
        <rect className="la-mouse-left__fx-window-frame" x="3" y="8" width="18" height="14" rx="2" />
        <path className="la-mouse-left__fx-window-a" pathLength={1} d="M7 15h10" />
        <path className="la-mouse-left__fx-window-b" pathLength={1} d="M7 18.5h6" />
      </g>
    </svg>
  )
}

export default MouseLeftIcon
