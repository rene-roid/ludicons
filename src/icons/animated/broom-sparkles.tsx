import type { SVGProps } from 'react'

export interface BroomSparklesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Swept clean: the sparkles go out one after another, before the broom can reach them, as it is drawn back; it
// sweeps twice like broom (swung hard from the hand, the bristles dragging behind), and once it is done the
// sparkles pop back on in the same order, each swelling up from nothing a little past full size (line weight held).
const css = `
.la-broom-sparkles__sweep { transform-box: view-box; transform-origin: 22px 2px; }
.la-broom-sparkles__head { transform-box: view-box; transform-origin: 13.5px 10.5px; }
.la-broom-sparkles__sparkle { transform-box: fill-box; transform-origin: center; }
.la-broom-sparkles:hover .la-broom-sparkles__sweep, .la-broom-sparkles.la-on .la-broom-sparkles__sweep { animation: la-broom-sparkles-sweep 1.15s both; }
.la-broom-sparkles:hover .la-broom-sparkles__head, .la-broom-sparkles.la-on .la-broom-sparkles__head { animation: la-broom-sparkles-drag 1.15s .05s both; }
.la-broom-sparkles:hover .la-broom-sparkles__sparkle, .la-broom-sparkles.la-on .la-broom-sparkles__sparkle { animation: la-broom-sparkles-twinkle 1.15s both; }
.la-broom-sparkles .la-broom-sparkles__s2 { animation-delay: .06s !important; }
.la-broom-sparkles .la-broom-sparkles__s3 { animation-delay: .12s !important; }
@keyframes la-broom-sparkles-sweep {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  13.92% { transform: rotate(12deg) scale(.88); stroke-width: 2.27px; animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  30% { transform: rotate(-13deg) scale(.88); stroke-width: 2.27px; animation-timing-function: ease-in-out; }
  43.92% { transform: rotate(11deg) scale(.88); stroke-width: 2.27px; animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  58% { transform: rotate(-13deg) scale(.88); stroke-width: 2.27px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-broom-sparkles-drag {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  13.92% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  30% { transform: rotate(7deg); animation-timing-function: ease-in-out; }
  43.92% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.55, 0, .3, 1); }
  58% { transform: rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-broom-sparkles-twinkle {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  7.83%, 70.43% { transform: scale(0); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79.57% { transform: scale(1.3); stroke-width: 1.54px; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  93.91%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-broom-sparkles .la-broom-sparkles__sweep, .la-broom-sparkles .la-broom-sparkles__head, .la-broom-sparkles .la-broom-sparkles__sparkle { animation: none !important; } }
`

export function BroomSparklesIcon({ size = 24, animate, className, ...props }: BroomSparklesIconProps) {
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
      className={`la-broom-sparkles${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-broom-sparkles__sparkle">
        <path d="M4 4v4" />
        <path d="M6 6H2" />
      </g>
      <g className="la-broom-sparkles__sparkle la-broom-sparkles__s2">
        <path d="M11 2v2" />
        <path d="M12 3h-2" />
      </g>
      <g className="la-broom-sparkles__sparkle la-broom-sparkles__s3">
        <path d="M20 15v4" />
        <path d="M22 17h-4" />
      </g>
      <g className="la-broom-sparkles__sweep">
        <path d="M13.5 10.5 22 2" />
        <g className="la-broom-sparkles__head">
          <path d="M14.734 13.841a2 2 0 0 0-.314-2.42L12.58 9.58a2 2 0 0 0-2.421-.314l-7.657 4.461A1 1 0 0 0 2.3 15.3l6.403 6.403a1 1 0 0 0 1.571-.204z" />
          <path d="m5 18 2-2" />
          <path d="m7.699 10.7 5.602 5.601" />
        </g>
      </g>
    </svg>
  )
}

export default BroomSparklesIcon
