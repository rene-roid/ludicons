import type { SVGProps } from 'react'

export interface BroomIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sweeping: the broom is lifted and drawn back, then swept hard twice, swinging from the hand at the top of the
// handle (shrunk a little toward it, line weight held, so the head stays in the frame); the bristles drag a beat
// behind the handle on every stroke, and it eases back to rest after the second.
const css = `
.la-broom__sweep { transform-box: view-box; transform-origin: 22px 2px; }
.la-broom__head { transform-box: view-box; transform-origin: 13.5px 10.5px; }
.la-broom:hover .la-broom__sweep, .la-broom.la-on .la-broom__sweep { animation: la-broom-sweep 1.15s both; }
.la-broom:hover .la-broom__head, .la-broom.la-on .la-broom__head { animation: la-broom-drag 1.15s .05s both; }
@keyframes la-broom-sweep {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  13.9% { transform: rotate(12deg) scale(.88); stroke-width: 2.27px; animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  30% { transform: rotate(-13deg) scale(.88); stroke-width: 2.27px; animation-timing-function: ease-in-out; }
  43.9% { transform: rotate(11deg) scale(.88); stroke-width: 2.27px; animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  58% { transform: rotate(-13deg) scale(.88); stroke-width: 2.27px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-broom-drag {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  13.9% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  30% { transform: rotate(7deg); animation-timing-function: ease-in-out; }
  43.9% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  58% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-broom .la-broom__sweep, .la-broom .la-broom__head { animation: none !important; } }
`

export function BroomIcon({ size = 24, animate, className, ...props }: BroomIconProps) {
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
      className={`la-broom${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-broom__sweep">
        <path d="M13.5 10.5 22 2" />
        <g className="la-broom__head">
          <path d="M14.734 13.841a2 2 0 0 0-.314-2.42L12.58 9.58a2 2 0 0 0-2.421-.314l-7.657 4.461A1 1 0 0 0 2.3 15.3l6.403 6.403a1 1 0 0 0 1.571-.204z" />
          <path d="m5 18 2-2" />
          <path d="m7.699 10.7 5.602 5.601" />
        </g>
      </g>
    </svg>
  )
}

export default BroomIcon
