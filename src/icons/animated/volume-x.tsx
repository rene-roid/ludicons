import { type SVGProps } from 'react'

export interface VolumeXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Muted: the cross is lifted off, a wave comes out of the speaker into its place, and the two strokes of the cross are struck through it
// one after the other; the sound is gone.
const css = `
.la-volume-x .la-volume-x__fx-wave { opacity: 0; }
.la-volume-x .la-volume-x__fx-wave { transform-box: view-box; transform-origin: 12px 12px; }
.la-volume-x:hover .la-volume-x__fx-wave, .la-volume-x.la-on .la-volume-x__fx-wave { animation: la-volume-x-wave 0.78s both; }
.la-volume-x:hover .la-volume-x__down, .la-volume-x.la-on .la-volume-x__down { animation: la-volume-x-down 0.78s both; }
.la-volume-x:hover .la-volume-x__up, .la-volume-x.la-on .la-volume-x__up { animation: la-volume-x-up 0.78s both; }
@keyframes la-volume-x-wave {
  0% { opacity: 0; transform: scale(.45); stroke-width: 4.4px; animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; transform: scale(0.45); stroke-width: 4.44px; animation-timing-function: linear; }
  23.33% { opacity: 1; transform: translate(0.33px, 0px) scale(0.89); stroke-width: 2.26px; animation-timing-function: linear; }
  30% { opacity: 1; transform: translate(0.57px, 0px) scale(1.19); stroke-width: 1.68px; animation-timing-function: linear; }
  36.67% { opacity: 1; transform: translate(0.71px, 0px) scale(1.38); stroke-width: 1.45px; animation-timing-function: linear; }
  43.33% { opacity: 1; transform: translate(0.78px, 0px) scale(1.48); stroke-width: 1.35px; animation-timing-function: linear; }
  50%, 56% { opacity: 1; transform: translate(0.8px, 0px) scale(1.5); stroke-width: 1.33px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78% { opacity: 1; transform: translate(0.8px, 0px) scale(1.5); stroke-width: 0px; animation-timing-function: steps(1, end); }
  78.1%, 100% { opacity: 0; transform: none; stroke-width: 2px; }
}
@keyframes la-volume-x-down {
  0%, 5.13% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19.23% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  19.49% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  71.79% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  82.05%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-volume-x-up {
  0%, 0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.1% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  14.36% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  56.41% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  66.67%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-volume-x .la-volume-x__fx-wave, .la-volume-x .la-volume-x__down, .la-volume-x .la-volume-x__up { animation: none !important; } }
`

export function VolumeXIcon({ size = 24, animate, className, ...props }: VolumeXIconProps) {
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
      className={`la-volume-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" />
      <path className="la-volume-x__fx-wave" d="M16 9a5 5 0 0 1 0 6" />
      <path className="la-volume-x__up" pathLength={1} d="m16.5 14.5 5-5" />
      <path className="la-volume-x__down" pathLength={1} d="m16.5 9.5 5 5" />
    </svg>
  )
}

export default VolumeXIcon
