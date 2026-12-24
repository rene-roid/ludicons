import { useId, type SVGProps } from 'react'

export interface WebcamOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Camera off: the slash pulls back into its corner and the webcam heals, its lens opens wide and solid with a
// white record light, as in webcam; then the slash strikes through it and it goes out at once.
const css = `
.la-webcam-off .la-webcam-off__fx-lens { opacity: 0; transform-box: view-box; transform-origin: 12px 10px; }
.la-webcam-off .la-webcam-off__fx-top, .la-webcam-off .la-webcam-off__fx-side { opacity: 0; }
.la-webcam-off:hover .la-webcam-off__webcam, .la-webcam-off.la-on .la-webcam-off__webcam { animation: la-webcam-off-thud 1s both; }
.la-webcam-off:hover .la-webcam-off__slash, .la-webcam-off.la-on .la-webcam-off__slash { animation: la-webcam-off-slash 1s both; }
.la-webcam-off:hover .la-webcam-off__iris, .la-webcam-off.la-on .la-webcam-off__iris { animation: la-webcam-off-iris 1s both; }
.la-webcam-off:hover .la-webcam-off__fx-side, .la-webcam-off.la-on .la-webcam-off__fx-side { animation: la-webcam-off-side 1s both; }
.la-webcam-off:hover .la-webcam-off__fx-top, .la-webcam-off.la-on .la-webcam-off__fx-top { animation: la-webcam-off-top 1s both; }
.la-webcam-off:hover .la-webcam-off__fx-lens, .la-webcam-off.la-on .la-webcam-off__fx-lens { animation: la-webcam-off-lens 1s both; }
.la-webcam-off:hover .la-webcam-off__light, .la-webcam-off.la-on .la-webcam-off__light { animation: la-webcam-off-light 1s both; }
.la-webcam-off:hover .la-webcam-off__cut, .la-webcam-off.la-on .la-webcam-off__cut { animation: la-webcam-off-cut 1s both; }
@keyframes la-webcam-off-thud {
  0% { transform: none; animation-timing-function: linear; }
  63% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85%, 100% { transform: none; }
}
@keyframes la-webcam-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  15.1% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-webcam-off-iris {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12% { opacity: 0; animation-timing-function: steps(1, end); }
  77%, 100% { opacity: 1; }
}
@keyframes la-webcam-off-side {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.5% { opacity: 1; animation-timing-function: steps(1, end); }
  61.5%, 100% { opacity: 0; }
}
@keyframes la-webcam-off-top {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13% { opacity: 1; animation-timing-function: steps(1, end); }
  56.5%, 100% { opacity: 0; }
}
@keyframes la-webcam-off-lens {
  0% { opacity: 0; transform: none; stroke-width: 2px; animation-timing-function: steps(1, end); }
  12% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29%, 66% { opacity: 1; transform: scale(1.5); stroke-width: 1.34px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77%, 100% { opacity: 0; transform: none; stroke-width: 2px; }
}
@keyframes la-webcam-off-light {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  42% { opacity: 0; animation-timing-function: steps(1, end); }
  50%, 100% { opacity: 1; }
}
@keyframes la-webcam-off-cut {
  0% { opacity: 0; stroke-width: 6px; animation-timing-function: steps(1, end); }
  59% { opacity: 1; stroke-width: 6px; animation-timing-function: linear; }
  66% { opacity: 1; stroke-width: 6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77%, 100% { opacity: 1; stroke-width: 15px; }
}
@media (prefers-reduced-motion: reduce) { .la-webcam-off .la-webcam-off__webcam, .la-webcam-off .la-webcam-off__slash, .la-webcam-off .la-webcam-off__iris, .la-webcam-off .la-webcam-off__fx-side, .la-webcam-off .la-webcam-off__fx-top, .la-webcam-off .la-webcam-off__fx-lens, .la-webcam-off .la-webcam-off__light, .la-webcam-off .la-webcam-off__cut { animation: none !important; } }
`

export function WebcamOffIcon({ size = 24, animate, className, ...props }: WebcamOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
        <mask id={`la-webcam-off-lit-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-webcam-off__light" cx="12" cy="10" r="1.9" fill="#000" stroke="none" />
          <path className="la-webcam-off__cut" stroke="#000" strokeWidth={6} d="m0 0 24 24" />
        </mask>
      </defs>
      <g className="la-webcam-off__webcam">
        <path d="M12 22v-4" />
        <g className="la-webcam-off__iris">
          <path d="M12.754 7.096a3 3 0 0 1 2.15 2.15" />
          <path d="M12.863 12.873a3 3 0 0 1-3.736-3.735" />
        </g>
        <path d="M16.566 16.57A8 8 0 0 1 5.43 5.433" />
        <path d="M7 22h10" />
        <path d="M8.478 2.817a8 8 0 0 1 10.705 10.705" />
        <path className="la-webcam-off__fx-top" d="M5.43 5.433a8 8 0 0 1 3.048-2.616" />
        <path className="la-webcam-off__fx-side" d="M19.183 13.522a8 8 0 0 1-2.617 3.048" />
        <g mask={`url(#la-webcam-off-lit-${uid})`}>
          <circle className="la-webcam-off__fx-lens" cx="12" cy="10" r="3" fill="currentColor" />
        </g>
        <path className="la-webcam-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default WebcamOffIcon
