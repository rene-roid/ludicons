import type { SVGProps } from 'react'

export interface BellRingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rung: yanked to one side and let go, the bell swings hard from the top of its dome; at every turn the trailing clapper strikes the side and the bell shivers with the blow, each strike weaker, until it hangs still. With every strike both sound waves are knocked out from the bell and quiver.
const css = `
.la-bell-ring .la-bell-ring__swing, .la-bell-ring .la-bell-ring__shiver { transform-box: view-box; transform-origin: 12px 3px; }
.la-bell-ring .la-bell-ring__clapper { transform-box: view-box; transform-origin: 12px 5px; }
.la-bell-ring:hover .la-bell-ring__swing, .la-bell-ring.la-on .la-bell-ring__swing { animation: la-bell-ring-swing 1s both; }
.la-bell-ring:hover .la-bell-ring__shiver, .la-bell-ring.la-on .la-bell-ring__shiver { animation: la-bell-ring-shiver 1s linear both; }
.la-bell-ring:hover .la-bell-ring__clapper, .la-bell-ring.la-on .la-bell-ring__clapper { animation: la-bell-ring-clapper 1s linear both; }
.la-bell-ring .la-bell-ring__wave-l, .la-bell-ring .la-bell-ring__wave-r { transform-box: view-box; transform-origin: 12px 9px; }
.la-bell-ring:hover .la-bell-ring__wave-l, .la-bell-ring.la-on .la-bell-ring__wave-l { animation: la-bell-ring-wave-l 1s linear both; }
.la-bell-ring:hover .la-bell-ring__wave-r, .la-bell-ring.la-on .la-bell-ring__wave-r { animation: la-bell-ring-wave-r 1s linear both; }
@keyframes la-bell-ring-wave-l {
  0% { transform: none; }
  29% { transform: none; }
  32.5% { transform: scale(1.07) rotate(-4deg); }
  35% { transform: scale(0.97) rotate(3deg); }
  37.5% { transform: scale(1.02) rotate(-1.5deg); }
  40.5% { transform: none; }
  41% { transform: none; }
  44.5% { transform: scale(1.06) rotate(-3.33deg); }
  47% { transform: scale(0.97) rotate(2.5deg); }
  49.5% { transform: scale(1.02) rotate(-1.25deg); }
  52.5% { transform: none; }
  52% { transform: none; }
  55.5% { transform: scale(1.04) rotate(-2.17deg); }
  58% { transform: scale(0.98) rotate(1.63deg); }
  60.5% { transform: scale(1.01) rotate(-0.81deg); }
  63.5% { transform: none; }
  100% { transform: none; }
}
@keyframes la-bell-ring-wave-r {
  0% { transform: none; }
  29% { transform: none; }
  32.5% { transform: scale(1.07) rotate(4deg); }
  35% { transform: scale(0.97) rotate(-3deg); }
  37.5% { transform: scale(1.02) rotate(1.5deg); }
  40.5% { transform: none; }
  41% { transform: none; }
  44.5% { transform: scale(1.06) rotate(3.33deg); }
  47% { transform: scale(0.97) rotate(-2.5deg); }
  49.5% { transform: scale(1.02) rotate(1.25deg); }
  52.5% { transform: none; }
  52% { transform: none; }
  55.5% { transform: scale(1.04) rotate(2.17deg); }
  58% { transform: scale(0.98) rotate(-1.63deg); }
  60.5% { transform: scale(1.01) rotate(0.81deg); }
  63.5% { transform: none; }
  100% { transform: none; }
}
@keyframes la-bell-ring-swing {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  19% { transform: rotate(-9.5deg); animation-timing-function: ease-in-out; }
  30% { transform: rotate(9.5deg); animation-timing-function: ease-in-out; }
  42% { transform: rotate(-7.5deg); animation-timing-function: ease-in-out; }
  53% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  63% { transform: rotate(-2.8deg); animation-timing-function: ease-in-out; }
  72% { transform: rotate(1.1deg); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
@keyframes la-bell-ring-shiver {
  0% { transform: none; }
  30% { transform: none; }
  32.2% { transform: rotate(2.4deg); }
  34.4% { transform: rotate(-1.8deg); }
  36.6% { transform: rotate(1.2deg); }
  38.8% { transform: rotate(-0.72deg); }
  41% { transform: none; }
  42% { transform: none; }
  44.2% { transform: rotate(2deg); }
  46.4% { transform: rotate(-1.5deg); }
  48.6% { transform: rotate(1deg); }
  50.8% { transform: rotate(-0.6deg); }
  53% { transform: none; }
  53% { transform: none; }
  55.2% { transform: rotate(1.3deg); }
  57.4% { transform: rotate(-0.98deg); }
  59.6% { transform: rotate(0.65deg); }
  61.8% { transform: rotate(-0.39deg); }
  64% { transform: none; }
  100% { transform: none; }
}
@keyframes la-bell-ring-clapper {
  0% { transform: none; }
  3.5% { transform: rotate(1.35deg); }
  7% { transform: rotate(4.5deg); }
  10.5% { transform: rotate(7.47deg); }
  14% { transform: rotate(8.28deg); }
  17.5% { transform: rotate(7.18deg); }
  21% { transform: rotate(1.46deg); }
  24.5% { transform: rotate(-10.74deg); }
  28% { transform: rotate(-13.46deg); }
  31.5% { transform: rotate(-12.5deg); }
  35% { transform: rotate(2.91deg); }
  38.5% { transform: rotate(12.78deg); }
  42% { transform: rotate(12.78deg); }
  45.5% { transform: rotate(5.19deg); }
  49% { transform: rotate(-10.13deg); }
  52.5% { transform: rotate(-12.05deg); }
  56% { transform: rotate(-6.71deg); }
  59.5% { transform: rotate(6.64deg); }
  63% { transform: rotate(9.58deg); }
  66.5% { transform: rotate(4.03deg); }
  70% { transform: rotate(-4.53deg); }
  73.5% { transform: rotate(-5.05deg); }
  77% { transform: rotate(-0.89deg); }
  80.5% { transform: rotate(1.75deg); }
  84% { transform: rotate(1.04deg); }
  87.5% { transform: rotate(0.08deg); }
  91%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bell-ring .la-bell-ring__swing, .la-bell-ring .la-bell-ring__shiver, .la-bell-ring .la-bell-ring__clapper, .la-bell-ring .la-bell-ring__wave-l, .la-bell-ring .la-bell-ring__wave-r { animation: none !important; } }
`

export function BellRingIcon({ size = 24, animate, className, ...props }: BellRingIconProps) {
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
      className={`la-bell-ring${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bell-ring__swing">
        <g className="la-bell-ring__shiver">
          <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
          <path className="la-bell-ring__clapper" d="M10.268 21a2 2 0 0 0 3.464 0" />
        </g>
      </g>
      <path className="la-bell-ring__wave-r" d="M22 8c0-2.3-.8-4.3-2-6" />
      <path className="la-bell-ring__wave-l" d="M4 2C2.8 3.7 2 5.7 2 8" />
    </svg>
  )
}

export default BellRingIcon
