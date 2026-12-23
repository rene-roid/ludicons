import type { SVGProps } from 'react'

export interface MouseLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A double click with the left button: the click mark is pushed down into the corner of the mouse and swallowed, the
// whole left button turns solid and the mouse leans over onto it; it lets go and does it again, held a little longer,
// then the mark comes back up. The solid button is a stand-in that switches on and off in one step.
const css = `
.la-mouse-left .la-mouse-left__mouse { transform-box: view-box; transform-origin: 12px 22px; }
.la-mouse-left .la-mouse-left__fx-button { opacity: 0; }
.la-mouse-left:hover .la-mouse-left__mouse, .la-mouse-left.la-on .la-mouse-left__mouse { animation: la-mouse-left-lean 1.05s both; }
.la-mouse-left:hover .la-mouse-left__mark, .la-mouse-left.la-on .la-mouse-left__mark { animation: la-mouse-left-swallowed 1.05s steps(1, end) both, la-mouse-left-press 1.05s both; }
.la-mouse-left:hover .la-mouse-left__fx-button, .la-mouse-left.la-on .la-mouse-left__fx-button { animation: la-mouse-left-button 1.05s steps(1, end) both; }
@keyframes la-mouse-left-lean {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16%, 28% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 40% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 66% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.3, .6, .3, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-mouse-left-swallowed {
  0% { opacity: 1; }
  14.5% { opacity: 0; }
  29% { opacity: 1; }
  46.5% { opacity: 0; }
  67%, 100% { opacity: 1; }
}
@keyframes la-mouse-left-press {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16%, 28% { transform: translate(0.6px, 3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 40% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 66% { transform: translate(0.6px, 3px); animation-timing-function: cubic-bezier(.3, .6, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-mouse-left-button {
  0% { opacity: 0; }
  14.5% { opacity: 1; }
  29% { opacity: 0; }
  46.5% { opacity: 1; }
  67%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-left .la-mouse-left__mouse, .la-mouse-left .la-mouse-left__mark, .la-mouse-left .la-mouse-left__fx-button { animation: none !important; } }
`

export function MouseLeftIcon({ size = 24, animate, className, ...props }: MouseLeftIconProps) {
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
      <g className="la-mouse-left__mouse">
        <path d="M12 7.318V10" />
        <path d="M5 10v5a7 7 0 0 0 14 0V9c0-3.527-2.608-6.515-6-7" />
        <circle className="la-mouse-left__mark" cx="7" cy="4" r="2" />
        <path className="la-mouse-left__fx-button" fill="currentColor" d="M8.4 3.2C6.3 4.4 5 6.6 5 9v1.5h3.4z" />
      </g>
    </svg>
  )
}

export default MouseLeftIcon
