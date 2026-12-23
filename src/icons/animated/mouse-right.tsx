import type { SVGProps } from 'react'

export interface MouseRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A double click with the right button: the click mark is pushed down into the corner of the mouse and swallowed, the
// whole right button turns solid and the mouse leans over onto it; it lets go and does it again, held a little
// longer, then the mark comes back up. The solid button is a stand-in that switches on and off in one step.
const css = `
.la-mouse-right .la-mouse-right__mouse { transform-box: view-box; transform-origin: 12px 22px; }
.la-mouse-right .la-mouse-right__fx-button { opacity: 0; }
.la-mouse-right:hover .la-mouse-right__mouse, .la-mouse-right.la-on .la-mouse-right__mouse { animation: la-mouse-right-lean 1.05s both; }
.la-mouse-right:hover .la-mouse-right__mark, .la-mouse-right.la-on .la-mouse-right__mark { animation: la-mouse-right-swallowed 1.05s steps(1, end) both, la-mouse-right-press 1.05s both; }
.la-mouse-right:hover .la-mouse-right__fx-button, .la-mouse-right.la-on .la-mouse-right__fx-button { animation: la-mouse-right-button 1.05s steps(1, end) both; }
@keyframes la-mouse-right-lean {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16%, 28% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 40% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 66% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.3, .6, .3, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-mouse-right-swallowed {
  0% { opacity: 1; }
  14.5% { opacity: 0; }
  29% { opacity: 1; }
  46.5% { opacity: 0; }
  67%, 100% { opacity: 1; }
}
@keyframes la-mouse-right-press {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16%, 28% { transform: translate(-0.6px, 3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 40% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 66% { transform: translate(-0.6px, 3px); animation-timing-function: cubic-bezier(.3, .6, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-mouse-right-button {
  0% { opacity: 0; }
  14.5% { opacity: 1; }
  29% { opacity: 0; }
  46.5% { opacity: 1; }
  67%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-right .la-mouse-right__mouse, .la-mouse-right .la-mouse-right__mark, .la-mouse-right .la-mouse-right__fx-button { animation: none !important; } }
`

export function MouseRightIcon({ size = 24, animate, className, ...props }: MouseRightIconProps) {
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
      className={`la-mouse-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-mouse-right__mouse">
        <path d="M12 7.318V10" />
        <path d="M19 10v5a7 7 0 0 1-14 0V9c0-3.527 2.608-6.515 6-7" />
        <circle className="la-mouse-right__mark" cx="17" cy="4" r="2" />
        <path className="la-mouse-right__fx-button" fill="currentColor" d="M15.6 3.2C17.7 4.4 19 6.6 19 9v1.5h-3.4z" />
      </g>
    </svg>
  )
}

export default MouseRightIcon
