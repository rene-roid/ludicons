import { useId, type SVGProps } from 'react'

export interface TrainHighSpeedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bullet train: it draws back along the track until just the nose is showing, then shoots in at full speed and the
// air streaks back over its nose.
const css = `
.la-train-high-speed__fx-air-a, .la-train-high-speed__fx-air-b { opacity: 0; }
.la-train-high-speed:hover .la-train-high-speed__train, .la-train-high-speed.la-on .la-train-high-speed__train { animation: la-train-high-speed-shoot 1.05s both; }
.la-train-high-speed:hover .la-train-high-speed__fx-air-a, .la-train-high-speed.la-on .la-train-high-speed__fx-air-a { animation: la-train-high-speed-air .4s .49s linear both; }
.la-train-high-speed:hover .la-train-high-speed__fx-air-b, .la-train-high-speed.la-on .la-train-high-speed__fx-air-b { animation: la-train-high-speed-air .34s .56s linear both; }
@keyframes la-train-high-speed-shoot {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  32%, 37% { transform: translateX(-15px); animation-timing-function: cubic-bezier(.6, 0, .15, 1); }
  76%, 100% { transform: none; }
}
@keyframes la-train-high-speed-air {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; }
  1%, 84% { opacity: 1; }
  99% { opacity: 1; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.9; }
}
@media (prefers-reduced-motion: reduce) { .la-train-high-speed .la-train-high-speed__train, .la-train-high-speed .la-train-high-speed__fx-air-a, .la-train-high-speed .la-train-high-speed__fx-air-b { animation: none !important; } }
`

export function TrainHighSpeedIcon({ size = 24, animate, className, ...props }: TrainHighSpeedIconProps) {
  const clipId = `la-train-high-speed-clip-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-train-high-speed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clipId}>
          <rect x="1" y="0" width="23" height="20" />
        </clipPath>
      </defs>
      <path d="M2 21h20" />
      <g clipPath={`url(#${clipId})`}>
        <g className="la-train-high-speed__train">
          <path d="M2 3c4 0 11 0 18 7 2 2 4 7-2 7H2" />
          <path d="M2 9h3a1 1 0 0 1 0 4H2" />
          <path d="M9 4c0 4 3 7 11 7" />
        </g>
      </g>
      {/* air streaking back over the nose as it shoots in */}
      <path className="la-train-high-speed__fx-air-a" pathLength={1} d="M22.5 2h-8" />
      <path className="la-train-high-speed__fx-air-b" pathLength={1} d="M22.5 5.4h-3.5" />
    </svg>
  )
}

export default TrainHighSpeedIcon
