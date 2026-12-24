import { type SVGProps } from 'react'

export interface ScreenShareOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sharing stopped: one stroke of the x is pulled out and the other opens into an arrow, which is drawn back into
// the screen and shoots out as in screen-share; but there its point folds in and the second stroke strikes across
// it.
const css = `
.la-screen-share-off .la-screen-share-off__fx-head { opacity: 0; }
.la-screen-share-off:hover .la-screen-share-off__arrow, .la-screen-share-off.la-on .la-screen-share-off__arrow { animation: la-screen-share-off-arrow 1.05s both; }
.la-screen-share-off:hover .la-screen-share-off__fx-head, .la-screen-share-off.la-on .la-screen-share-off__fx-head { animation: la-screen-share-off-fx-head 1.05s both; }
.la-screen-share-off:hover .la-screen-share-off__slash, .la-screen-share-off.la-on .la-screen-share-off__slash { animation: la-screen-share-off-slash 1.05s both; }
@keyframes la-screen-share-off-arrow {
  0%, 5.71% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30.48%, 33.33% { transform: translate(-6px, 6px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  53.33%, 100% { transform: none; }
}
@keyframes la-screen-share-off-fx-head {
  0% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.5; animation-timing-function: steps(1, end); }
  5.71% { opacity: 1; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.5; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  21.9%, 55.24% { opacity: 1; stroke-dasharray: 1.02 2.1; stroke-dashoffset: 0.01; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.38% { opacity: 1; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.5; animation-timing-function: steps(1, end); }
  72.57%, 100% { opacity: 0; stroke-dasharray: 0 2.1; stroke-dashoffset: -0.5; }
}
@keyframes la-screen-share-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  12.38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  12.48% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  62.86% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  81.9%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-screen-share-off .la-screen-share-off__arrow, .la-screen-share-off .la-screen-share-off__fx-head, .la-screen-share-off .la-screen-share-off__slash { animation: none !important; } }
`

export function ScreenShareOffIcon({ size = 24, animate, className, ...props }: ScreenShareOffIconProps) {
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
      className={`la-screen-share-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3" />
      <path d="M8 21h8" />
      <path d="M12 17v4" />
      <g className="la-screen-share-off__arrow">
        <path d="m22 3-5 5" />
        <path className="la-screen-share-off__fx-head" pathLength={1} d="M17 3h5v5" />
      </g>
      <path className="la-screen-share-off__slash" pathLength={1} d="m17 3 5 5" />
    </svg>
  )
}

export default ScreenShareOffIcon
