import { type SVGProps } from 'react'

export interface CircleFadingCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loaded, then done: the progress ring goes round once while the tick is drawn back into its corner like a pen; as
// the ring comes to a stop the tick is flicked out in one stroke.
const css = `
.la-circle-fading-check .la-circle-fading-check__ring { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-fading-check .la-circle-fading-check__tick { transform-box: view-box; transform-origin: 10.5px 14.5px; }
.la-circle-fading-check:hover .la-circle-fading-check__ring, .la-circle-fading-check.la-on .la-circle-fading-check__ring { animation: la-circle-fading-check-ring 1s both; }
.la-circle-fading-check:hover .la-circle-fading-check__mark, .la-circle-fading-check.la-on .la-circle-fading-check__mark { animation: la-circle-fading-check-mark 1s both; }
.la-circle-fading-check:hover .la-circle-fading-check__tick, .la-circle-fading-check.la-on .la-circle-fading-check__tick { animation: la-circle-fading-check-tick 1s both; }
@keyframes la-circle-fading-check-ring {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  76% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  76.2%, 100% { transform: none; }
}
@keyframes la-circle-fading-check-mark {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28%, 54% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.56; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  76%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-circle-fading-check-tick {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28%, 54% { transform: translate(-0.4px, 1px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  74% { transform: scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-fading-check .la-circle-fading-check__ring, .la-circle-fading-check .la-circle-fading-check__mark, .la-circle-fading-check .la-circle-fading-check__tick { animation: none !important; } }
`

export function CircleFadingCheckIcon({ size = 24, animate, className, ...props }: CircleFadingCheckIconProps) {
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
      className={`la-circle-fading-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circle-fading-check__ring">
        <path d="M12 2a10 10 0 0 1 7.38 16.75" />
        <path d="M2.5 8.875a10 10 0 0 0-.5 3" />
        <path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
        <path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
        <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
      </g>
      <g className="la-circle-fading-check__tick">
        <path className="la-circle-fading-check__mark" pathLength={1} d="m16 9-5.5 5.5L8 12" />
      </g>
    </svg>
  )
}

export default CircleFadingCheckIcon
