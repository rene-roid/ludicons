import { type SVGProps } from 'react'

export interface CircleFadingPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Adding: the plus is pressed in, which sets the progress ring going round once; as the ring comes to a stop the four
// arms of the plus shoot out together and ease back to their length.
const css = `
.la-circle-fading-plus .la-circle-fading-plus__ring { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-fading-plus .la-circle-fading-plus__plus { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-fading-plus:hover .la-circle-fading-plus__ring, .la-circle-fading-plus.la-on .la-circle-fading-plus__ring { animation: la-circle-fading-plus-ring 1s both; }
.la-circle-fading-plus:hover .la-circle-fading-plus__plus, .la-circle-fading-plus.la-on .la-circle-fading-plus__plus { animation: la-circle-fading-plus-plus 1s both; }
@keyframes la-circle-fading-plus-ring {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  76% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  76.2%, 100% { transform: none; }
}
@keyframes la-circle-fading-plus-plus {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 50% { transform: scale(0.62); stroke-width: 2.9; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71% { transform: scale(1.3); stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-fading-plus .la-circle-fading-plus__ring, .la-circle-fading-plus .la-circle-fading-plus__plus { animation: none !important; } }
`

export function CircleFadingPlusIcon({ size = 24, animate, className, ...props }: CircleFadingPlusIconProps) {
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
      className={`la-circle-fading-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-circle-fading-plus__ring">
        <path d="M12 2a10 10 0 0 1 7.38 16.75" />
        <path d="M2.5 8.875a10 10 0 0 0-.5 3" />
        <path d="M2.83 16a10 10 0 0 0 2.43 3.4" />
        <path d="M4.636 5.235a10 10 0 0 1 .891-.857" />
        <path d="M8.644 21.42a10 10 0 0 0 7.631-.38" />
      </g>
      <g className="la-circle-fading-plus__plus">
        <path d="M12 8v8" />
        <path d="M16 12H8" />
      </g>
    </svg>
  )
}

export default CircleFadingPlusIcon
