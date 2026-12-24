import { type SVGProps, useId } from 'react'

export interface WebcamOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Camera off: the slash pulls out and the webcam opens its lens and shows its record light as in webcam; then the
// slash is drawn across it, the light goes and the lens closes.
const css = `
.la-webcam-off .la-webcam-off__light { transform: scale(0); }
.la-webcam-off .la-webcam-off__lens, .la-webcam-off .la-webcam-off__fx-ink { transform-box: view-box; transform-origin: 12px 10px; }
.la-webcam-off .la-webcam-off__light { transform-box: view-box; transform-origin: 12px 10px; }
.la-webcam-off .la-webcam-off__fx-whole, .la-webcam-off .la-webcam-off__fx-ink { opacity: 0; }
.la-webcam-off:hover .la-webcam-off__slash, .la-webcam-off.la-on .la-webcam-off__slash { animation: la-webcam-off-slash 1.05s both; }
.la-webcam-off:hover .la-webcam-off__cut, .la-webcam-off.la-on .la-webcam-off__cut { animation: la-webcam-off-cut 1.05s both; }
.la-webcam-off:hover .la-webcam-off__parts, .la-webcam-off.la-on .la-webcam-off__parts { animation: la-webcam-off-parts 1.05s both; }
.la-webcam-off:hover .la-webcam-off__fx-whole, .la-webcam-off.la-on .la-webcam-off__fx-whole { animation: la-webcam-off-fx-whole 1.05s both; }
.la-webcam-off:hover .la-webcam-off__lens, .la-webcam-off.la-on .la-webcam-off__lens { animation: la-webcam-off-lens 1.05s both; }
.la-webcam-off:hover .la-webcam-off__fx-ink, .la-webcam-off.la-on .la-webcam-off__fx-ink { animation: la-webcam-off-fx-ink 1.05s both; }
.la-webcam-off:hover .la-webcam-off__light, .la-webcam-off.la-on .la-webcam-off__light { animation: la-webcam-off-light 1.05s both; }
@keyframes la-webcam-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  14.38% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  44.76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  55.24%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-webcam-off-cut {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  14.38% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  44.76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  55.24%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-webcam-off-parts {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14.29% { opacity: 0; animation-timing-function: steps(1, end); }
  55.43%, 100% { opacity: 1; }
}
@keyframes la-webcam-off-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.29% { opacity: 1; animation-timing-function: steps(1, end); }
  55.43%, 100% { opacity: 0; }
}
@keyframes la-webcam-off-lens {
  0%, 12.38% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.48%, 60.95% { transform: scale(1.5); stroke-width: 1.33px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.43%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-webcam-off-fx-ink {
  0%, 12.38% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.48%, 60.95% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.48%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-webcam-off-light {
  0%, 29.52% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.95%, 51.43% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.76%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-webcam-off .la-webcam-off__slash, .la-webcam-off .la-webcam-off__cut, .la-webcam-off .la-webcam-off__parts, .la-webcam-off .la-webcam-off__fx-whole, .la-webcam-off .la-webcam-off__lens, .la-webcam-off .la-webcam-off__fx-ink, .la-webcam-off .la-webcam-off__light { animation: none !important; } }
`

export function WebcamOffIcon({ size = 24, animate, className, ...props }: WebcamOffIconProps) {
  const id = `la-webcam-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-webcam-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path className="la-webcam-off__cut" pathLength={1} stroke="#000" strokeWidth={3.6} strokeLinecap="butt" d="m3.24.76 20 20" />
          <circle className="la-webcam-off__light" cx="12" cy="10" r="1.9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M12 22v-4" />
      <path d="M7 22h10" />
      <g className="la-webcam-off__parts">
        <path className="la-webcam-off__lens" d="M12.754 7.096a3 3 0 0 1 2.15 2.15" />
        <path className="la-webcam-off__lens" d="M12.863 12.873a3 3 0 0 1-3.736-3.735" />
        <path d="M16.566 16.57A8 8 0 0 1 5.43 5.433" />
        <path d="M8.478 2.817a8 8 0 0 1 10.705 10.705" />
      </g>
      <g mask={`url(#${id}-gap)`}>
        <g className="la-webcam-off__fx-whole">
          <circle className="la-webcam-off__fx-whole-p" cx="12" cy="10" r="8" />
          <circle className="la-webcam-off__fx-whole-p la-webcam-off__lens" cx="12" cy="10" r="3" />
        </g>
        <circle className="la-webcam-off__fx-ink" cx="12" cy="10" r="4.6" fill="currentColor" stroke="none" />
      </g>
      <path className="la-webcam-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default WebcamOffIcon
