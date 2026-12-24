import { useId, type SVGProps } from 'react'

export interface ScalingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Resized by its corner: picked up, it turns solid; the arrow pushes the corner in and the whole tile gets smaller with it, then one
// long drag pulls it out to full size again, and it is let go.
const css = `
.la-scaling .la-scaling__fx-tile { opacity: 0; }
.la-scaling:hover .la-scaling__frame, .la-scaling.la-on .la-scaling__frame { animation: la-scaling-frame 1.08s both, la-scaling-off 1.08s steps(1, end) both; }
.la-scaling:hover .la-scaling__fx-tile, .la-scaling.la-on .la-scaling__fx-tile { animation: la-scaling-on 1.08s steps(1, end) both, la-scaling-tile 1.08s both; }
.la-scaling:hover .la-scaling__corner, .la-scaling.la-on .la-scaling__corner { animation: la-scaling-corner 1.08s both; }
.la-scaling:hover .la-scaling__shaft, .la-scaling.la-on .la-scaling__shaft { animation: la-scaling-shaft 1.08s both; }
.la-scaling:hover .la-scaling__arrow, .la-scaling.la-on .la-scaling__arrow { animation: la-scaling-off 1.08s steps(1, end) both; }
@keyframes la-scaling-frame {
  0% { d: path("M12 3H5a2 2 0 0 0 -2 2V19a2 2 0 0 0 2 2H19a2 2 0 0 0 2 -2V12"); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  25%, 37.04% { d: path("M9.3 8.4H5a2 2 0 0 0 -2 2V19a2 2 0 0 0 2 2H13.6a2 2 0 0 0 2 -2V14.7"); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  63.89% { d: path("M12 3H5a2 2 0 0 0 -2 2V19a2 2 0 0 0 2 2H19a2 2 0 0 0 2 -2V12"); }
  100% { d: path("M12 3H5a2 2 0 0 0 -2 2V19a2 2 0 0 0 2 2H19a2 2 0 0 0 2 -2V12"); }
}
@keyframes la-scaling-off {
  0% { opacity: 1; }
  4.63% { opacity: 0; }
  83.33%, 100% { opacity: 1; }
}
@keyframes la-scaling-on {
  0% { opacity: 0; }
  4.63% { opacity: 1; }
  83.33%, 100% { opacity: 0; }
}
@keyframes la-scaling-tile {
  0% { d: path("M4 2H20a2 2 0 0 1 2 2V20a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V4a2 2 0 0 1 2 -2z"); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  25%, 37.04% { d: path("M4 7.4H14.6a2 2 0 0 1 2 2V20a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V9.4a2 2 0 0 1 2 -2z"); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  63.89% { d: path("M4 2H20a2 2 0 0 1 2 2V20a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V4a2 2 0 0 1 2 -2z"); }
  100% { d: path("M4 2H20a2 2 0 0 1 2 2V20a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V4a2 2 0 0 1 2 -2z"); }
}
@keyframes la-scaling-corner {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  25%, 37.04% { transform: translate(-5.4px, 5.4px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  63.89% { transform: none; }
  100% { transform: none; }
}
@keyframes la-scaling-shaft {
  0% { stroke-dasharray: 17.07 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  25%, 37.04% { stroke-dasharray: 9.43 40; stroke-dashoffset: -7.64; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  63.89% { stroke-dasharray: 17.07 40; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 17.07 40; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-scaling .la-scaling__frame, .la-scaling .la-scaling__fx-tile, .la-scaling .la-scaling__corner, .la-scaling .la-scaling__shaft, .la-scaling .la-scaling__arrow { animation: none !important; } }
`

export function ScalingIcon({ size = 24, animate, className, ...props }: ScalingIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const inkId = `la-scaling-ink-${uid}`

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
      className={`la-scaling${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path d="M14 15H9v-5" />
            <path className="la-scaling__corner" d="M16 3h5v5" />
            <path className="la-scaling__shaft" d="M21 3 9 15" />
          </g>
        </mask>
      </defs>
      <path className="la-scaling__frame" d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <g className="la-scaling__arrow">
        <path d="M14 15H9v-5" />
        <path className="la-scaling__corner" d="M16 3h5v5" />
        <path className="la-scaling__shaft" d="M21 3 9 15" />
      </g>
      <g mask={`url(#${inkId})`}>
        <path className="la-scaling__fx-tile" fill="currentColor" stroke="none" d="M4 2H20a2 2 0 0 1 2 2V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
      </g>
    </svg>
  )
}

export default ScalingIcon
