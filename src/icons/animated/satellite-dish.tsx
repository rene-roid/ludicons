import { useId, type SVGProps } from 'react'

export interface SatelliteDishIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Catching a broadcast: the waves roll in and are gathered one after the other into the feed, each runs down the arm as a bright blip
// and floods the dish a bit more; then the full dish answers and sends them out again, the far one first.
const css = `
.la-satellite-dish .la-satellite-dish__near, .la-satellite-dish .la-satellite-dish__far { transform-box: view-box; transform-origin: 12px 12px; }
.la-satellite-dish .la-satellite-dish__fx-blip { opacity: 0; }
.la-satellite-dish .la-satellite-dish__fx-flood { transform: scale(0); transform-box: view-box; transform-origin: 9px 15px; }
.la-satellite-dish:hover .la-satellite-dish__near, .la-satellite-dish.la-on .la-satellite-dish__near { animation: la-satellite-dish-near 1.14s both; }
.la-satellite-dish:hover .la-satellite-dish__far, .la-satellite-dish.la-on .la-satellite-dish__far { animation: la-satellite-dish-far 1.14s both; }
.la-satellite-dish:hover .la-satellite-dish__fx-blip, .la-satellite-dish.la-on .la-satellite-dish__fx-blip { animation: la-satellite-dish-blip 1.14s both; }
.la-satellite-dish:hover .la-satellite-dish__fx-flood, .la-satellite-dish.la-on .la-satellite-dish__fx-flood { animation: la-satellite-dish-flood 1.14s both; }
@keyframes la-satellite-dish-near {
  0% { opacity: 1; transform: scale(1); stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  2.49% { opacity: 1; transform: scale(0.97); stroke-width: 2.06; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  4.97% { opacity: 1; transform: scale(0.92); stroke-width: 2.18; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  7.46% { opacity: 1; transform: scale(0.84); stroke-width: 2.38; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  9.94% { opacity: 1; transform: scale(0.74); stroke-width: 2.72; stroke-dasharray: 0.83 2; stroke-dashoffset: -0.09; animation-timing-function: linear; }
  12.43% { opacity: 1; transform: scale(0.61); stroke-width: 3.3; stroke-dasharray: 0.6 2; stroke-dashoffset: -0.2; animation-timing-function: linear; }
  14.91% { opacity: 1; transform: scale(0.47); stroke-width: 4.29; stroke-dasharray: 0.35 2; stroke-dashoffset: -0.32; animation-timing-function: linear; }
  15% { opacity: 0; transform: scale(0.5); stroke-width: 4; stroke-dasharray: 0.5 2; stroke-dashoffset: -0.25; animation-timing-function: steps(1, end); }
  75.44% { opacity: 1; transform: scale(0.5); stroke-width: 4; stroke-dasharray: 0.5 2; stroke-dashoffset: -0.25; animation-timing-function: linear; }
  78.07% { opacity: 1; transform: scale(0.71); stroke-width: 2.81; stroke-dasharray: 0.82 2; stroke-dashoffset: -0.09; animation-timing-function: linear; }
  80.7% { opacity: 1; transform: scale(0.86); stroke-width: 2.33; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  83.33% { opacity: 1; transform: scale(0.93); stroke-width: 2.14; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  85.96% { opacity: 1; transform: scale(0.98); stroke-width: 2.05; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  88.6% { opacity: 1; transform: scale(0.99); stroke-width: 2.01; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  91.23%, 100% { opacity: 1; transform: scale(1); stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
}
@keyframes la-satellite-dish-far {
  0% { opacity: 1; transform: scale(1); stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  5.26% { opacity: 1; transform: scale(1); stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  9.65% { opacity: 1; transform: scale(0.96); stroke-width: 2.08; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  14.04% { opacity: 1; transform: scale(0.89); stroke-width: 2.25; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  18.42% { opacity: 1; transform: scale(0.79); stroke-width: 2.55; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  22.81% { opacity: 1; transform: scale(0.64); stroke-width: 3.1; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  27.19% { opacity: 1; transform: scale(0.47); stroke-width: 4.26; stroke-dasharray: 0.91 2; stroke-dashoffset: -0.05; animation-timing-function: linear; }
  31.58% { opacity: 1; transform: scale(0.28); stroke-width: 7.14; stroke-dasharray: 0.35 2; stroke-dashoffset: -0.32; animation-timing-function: linear; }
  31.67% { opacity: 0; transform: scale(0.3); stroke-width: 6.67; stroke-dasharray: 0.5 2; stroke-dashoffset: -0.25; animation-timing-function: steps(1, end); }
  60.53% { opacity: 1; transform: scale(0.3); stroke-width: 6.67; stroke-dasharray: 0.5 2; stroke-dashoffset: -0.25; animation-timing-function: linear; }
  64.47% { opacity: 1; transform: scale(0.6); stroke-width: 3.35; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  68.42% { opacity: 1; transform: scale(0.8); stroke-width: 2.5; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  72.37% { opacity: 1; transform: scale(0.91); stroke-width: 2.2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  76.32% { opacity: 1; transform: scale(0.97); stroke-width: 2.07; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  80.26% { opacity: 1; transform: scale(0.99); stroke-width: 2.01; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  84.21%, 100% { opacity: 1; transform: scale(1); stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; animation-timing-function: linear; }
}
@keyframes la-satellite-dish-blip {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  15.35% { opacity: 1; transform: none; animation-timing-function: linear; }
  22.81% { opacity: 1; transform: translate(-4px, 4px); animation-timing-function: steps(1, end); }
  22.85% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  32.02% { opacity: 1; transform: none; animation-timing-function: linear; }
  39.47% { opacity: 1; transform: translate(-4px, 4px); animation-timing-function: steps(1, end); }
  39.52% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  52.63% { opacity: 1; transform: translate(-4px, 4px); animation-timing-function: linear; }
  60.53% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  60.57% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  67.54% { opacity: 1; transform: translate(-4px, 4px); animation-timing-function: linear; }
  75.44% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  75.48%, 100% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
}
@keyframes la-satellite-dish-flood {
  0%, 22.37% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.7%, 39.04% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 57.02% { transform: scale(1.1); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  67.54%, 70.18% { transform: scale(.55); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  82.46%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-satellite-dish .la-satellite-dish__near, .la-satellite-dish .la-satellite-dish__far, .la-satellite-dish .la-satellite-dish__fx-blip, .la-satellite-dish .la-satellite-dish__fx-flood { animation: none !important; } }
`

export function SatelliteDishIcon({ size = 24, animate, className, ...props }: SatelliteDishIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const bowlId = `la-satellite-dish-bowl-${uid}`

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
      className={`la-satellite-dish${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={bowlId}>
          <path d="M2.824 10.459a8 8 0 0 0 10.717 10.717c.558-.276.623-1.012.183-1.452l-9.448-9.448c-.44-.44-1.176-.375-1.452.183" />
        </clipPath>
      </defs>
      <path className="la-satellite-dish__near" pathLength={1} d="M18 12a6 6 0 0 0-6-6" />
      <path className="la-satellite-dish__far" pathLength={1} d="M22 12A10 10 0 0 0 12 2" />
      <g clipPath={`url(#${bowlId})`}>
        <circle className="la-satellite-dish__fx-flood" cx="9" cy="15" r="8.4" fill="currentColor" stroke="none" />
      </g>
      <path d="M2.824 10.459a8 8 0 0 0 10.717 10.717c.558-.276.623-1.012.183-1.452l-9.448-9.448c-.44-.44-1.176-.375-1.452.183" />
      <path d="m9 15 4-4" />
      <circle className="la-satellite-dish__fx-blip" cx="13" cy="11" r="2.4" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default SatelliteDishIcon
