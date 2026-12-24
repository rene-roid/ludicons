import { type SVGProps, useId } from 'react'

export interface SpaceIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The space bar: two letters come up side by side, the bar is pressed and they move apart to leave a space between
// them; then they sink back behind it.
const css = `
.la-space .la-space__fx-a { opacity: 0; }
.la-space .la-space__fx-b { opacity: 0; }
.la-space:hover .la-space__bar, .la-space.la-on .la-space__bar { animation: la-space-bar 1.05s both; }
.la-space:hover .la-space__fx-a, .la-space.la-on .la-space__fx-a { animation: la-space-fx-a 1.05s both; }
.la-space:hover .la-space__fx-b, .la-space.la-on .la-space__fx-b { animation: la-space-fx-b 1.05s both; }
@keyframes la-space-bar {
  0%, 31.43% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 45.71% { transform: translate(0px, 2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.57%, 100% { transform: none; }
}
@keyframes la-space-fx-a {
  0% { opacity: 1; transform: translate(0px, 12px); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  24.76%, 36.19% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.19%, 68.57% { opacity: 1; transform: translate(-3px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93.33% { opacity: 1; transform: translate(-3px, 12px); animation-timing-function: steps(1, end); }
  93.81%, 100% { opacity: 0; transform: translate(-3px, 12px); }
}
@keyframes la-space-fx-b {
  0% { opacity: 1; transform: translate(0px, 12px); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  24.76%, 36.19% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.19%, 68.57% { opacity: 1; transform: translate(3px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93.33% { opacity: 1; transform: translate(3px, 12px); animation-timing-function: steps(1, end); }
  93.81%, 100% { opacity: 0; transform: translate(3px, 12px); }
}
@media (prefers-reduced-motion: reduce) { .la-space .la-space__bar, .la-space .la-space__fx-a, .la-space .la-space__fx-b { animation: none !important; } }
`

export function SpaceIcon({ size = 24, animate, className, ...props }: SpaceIconProps) {
  const id = `la-space-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-space${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-above`}>
          <rect y="2" width="24" height="13.6" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-above)`}>
        <path className="la-space__fx-a" d="m4.8 13.5 3-8 3 8M5.9 10.8h3.8" />
        <path className="la-space__fx-b" d="M14 5.5v8h2.6a2.1 2.1 0 0 0 0-4.2H14h2.2a1.9 1.9 0 0 0 0-3.8z" />
      </g>
      <path className="la-space__bar" d="M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1" />
    </svg>
  )
}

export default SpaceIcon
