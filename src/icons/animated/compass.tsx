import type { SVGProps } from 'react'

export interface CompassIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Knocked off its bearing: the compass is jolted a unit to the left and back, and the needle, lagging behind the
// case, swings far round off its heading, swings back past it, and settles in swings that die away (swinging is the
// needle's job), easing onto its bearing at the end. The needle turns about the hub, 6u long inside the ring's 9u,
// so it never touches the ring.
const css = `
.la-compass__needle { transform-box: view-box; transform-origin: 12px 12px; }
.la-compass:hover .la-compass__case, .la-compass.la-on .la-compass__case { animation: la-compass-jolt 1.4s both; }
.la-compass:hover .la-compass__needle, .la-compass.la-on .la-compass__needle { animation: la-compass-swing 1.4s both; }
@keyframes la-compass-jolt {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  6% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  20%, 100% { transform: none; }
}
@keyframes la-compass-swing {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  17% { transform: rotate(-85deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37% { transform: rotate(52deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  55% { transform: rotate(-27deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  71% { transform: rotate(11deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-compass .la-compass__case, .la-compass .la-compass__needle { animation: none !important; } }
`

export function CompassIcon({ size = 24, animate, className, ...props }: CompassIconProps) {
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
      className={`la-compass${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-compass__case">
        <circle cx="12" cy="12" r="10" />
        <path className="la-compass__needle" d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
      </g>
    </svg>
  )
}

export default CompassIcon
