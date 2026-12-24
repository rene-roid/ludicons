import type { SVGProps } from 'react'

export interface HandFistPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A punch straight at you: the fist is drawn back, small and cocked to one side, holds there for an instant and is
// thrown so hard that it bursts out of the frame, then it is pulled back to guard.
const css = `
.la-hand-fist-playful { overflow: visible; }
.la-hand-fist-playful .la-hand-fist-playful__fist { transform-box: view-box; transform-origin: 12px 13px; }
.la-hand-fist-playful:hover .la-hand-fist-playful__fist, .la-hand-fist-playful.la-on .la-hand-fist-playful__fist { animation: la-hand-fist-playful-punch .95s both; }
@keyframes la-hand-fist-playful-punch {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26% { transform: translateY(1px) rotate(-14deg) scale(.7); stroke-width: 2.6px; animation-timing-function: ease-in-out; }
  36% { transform: translateY(1.4px) rotate(-16deg) scale(.68); stroke-width: 2.6px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46%, 58% { transform: rotate(3deg) scale(1.24); stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-hand-fist-playful .la-hand-fist-playful__fist { animation: none !important; } }
`

export function HandFistPlayfulIcon({ size = 24, animate, className, ...props }: HandFistPlayfulIconProps) {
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
      className={`la-hand-fist-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-hand-fist-playful__fist">
        <path d="M12.035 17.012a3 3 0 0 0-3-3l-.311-.002a.72.72 0 0 1-.505-1.229l1.195-1.195A2 2 0 0 1 10.828 11H12a2 2 0 0 0 0-4H9.243a3 3 0 0 0-2.122.879l-2.707 2.707A4.83 4.83 0 0 0 3 14a8 8 0 0 0 8 8h2a8 8 0 0 0 8-8V7a2 2 0 1 0-4 0v2a2 2 0 1 0 4 0" />
        <path d="M13.888 9.662A2 2 0 0 0 17 8V5a2 2 0 1 0-4 0" />
        <path d="M9 5a2 2 0 1 0-4 0v5" />
        <path d="M9 7V4a2 2 0 1 1 4 0v3.268" />
      </g>
    </svg>
  )
}

export default HandFistPlayfulIcon
