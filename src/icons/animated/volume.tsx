import { type SVGProps } from 'react'

export interface VolumeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turned down low: a single small wave comes out of the speaker and dies away close to it, and then one more. Shared by the volumes: the
// louder the setting, the further the waves get. The stroke width is counter-scaled, so a wave keeps its line weight as it grows.
const css = `
.la-volume .la-volume__fx-wave { opacity: 0; }
.la-volume .la-volume__fx-wave { transform-box: view-box; transform-origin: 12px 12px; }
.la-volume:hover .la-volume__fx-wave, .la-volume.la-on .la-volume__fx-wave { animation: la-volume-wave 0.76s both; }
@keyframes la-volume-wave {
  0% { opacity: 0; transform: scale(.45); stroke-width: 4.4px; animation-timing-function: steps(1, end); }
  1.32% { opacity: 1; transform: scale(0.45); stroke-width: 4.44px; animation-timing-function: linear; }
  8.42% { opacity: 1; transform: scale(0.8); stroke-width: 2.49px; animation-timing-function: linear; }
  15.53% { opacity: 1; transform: scale(1.05); stroke-width: 1.9px; animation-timing-function: linear; }
  22.63% { opacity: 1; transform: scale(1.21); stroke-width: 1.66px; animation-timing-function: linear; }
  29.74% { opacity: 1; transform: scale(1.28); stroke-width: 1.56px; animation-timing-function: linear; }
  36.84% { opacity: 1; transform: scale(1.3); stroke-width: 1.54px; animation-timing-function: linear; }
  47.37% { opacity: 1; transform: scale(1.45); stroke-width: 0px; animation-timing-function: steps(1, end); }
  49.34% { opacity: 1; transform: scale(0.45); stroke-width: 4.44px; animation-timing-function: linear; }
  56.45% { opacity: 1; transform: scale(0.8); stroke-width: 2.49px; animation-timing-function: linear; }
  63.55% { opacity: 1; transform: scale(1.05); stroke-width: 1.9px; animation-timing-function: linear; }
  70.66% { opacity: 1; transform: scale(1.21); stroke-width: 1.66px; animation-timing-function: linear; }
  77.76% { opacity: 1; transform: scale(1.28); stroke-width: 1.56px; animation-timing-function: linear; }
  84.87% { opacity: 1; transform: scale(1.3); stroke-width: 1.54px; animation-timing-function: linear; }
  95.39% { opacity: 1; transform: scale(1.45); stroke-width: 0px; animation-timing-function: steps(1, end); }
  95.53%, 100% { opacity: 0; transform: scale(1.45); stroke-width: 0px; }
}
@media (prefers-reduced-motion: reduce) { .la-volume .la-volume__fx-wave { animation: none !important; } }
`

export function VolumeIcon({ size = 24, animate, className, ...props }: VolumeIconProps) {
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
      className={`la-volume${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
      <path className="la-volume__fx-wave" d="M16 9a5 5 0 0 1 0 6" />
    </svg>
  )
}

export default VolumeIcon
