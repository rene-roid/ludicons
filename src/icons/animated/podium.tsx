import { type SVGProps, useId } from 'react'

export interface PodiumIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// First place: the 1 is wiped off and the middle block sinks level with the others, then it rises over them again, the 1 is written
// above it and the block fills up solid from the floor and drains.
const css = `
.la-podium .la-podium__fx-ink { opacity: 0; }
.la-podium:hover .la-podium__one, .la-podium.la-on .la-podium__one { animation: la-podium-one 1.05s both; }
.la-podium:hover .la-podium__block, .la-podium.la-on .la-podium__block { animation: la-podium-block 1.05s both; }
.la-podium:hover .la-podium__fx-ink, .la-podium.la-on .la-podium__fx-ink { animation: la-podium-fx-ink 1.05s both; }
@keyframes la-podium-one {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  12.38% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  12.48% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  49.52% { opacity: 1; stroke-dasharray: 0.05 3; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  64.76%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-podium-block {
  0% { transform: none; animation-timing-function: steps(1, end); }
  5.71% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.71%, 29.52% { transform: translateY(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.33%, 100% { transform: none; }
}
@keyframes la-podium-fx-ink {
  0% { opacity: 1; transform: translateY(12px); animation-timing-function: steps(1, end); }
  45.71% { opacity: 1; transform: translateY(12px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.57%, 75.24% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96.19% { opacity: 1; transform: translateY(12px); animation-timing-function: steps(1, end); }
  96.29%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-podium .la-podium__one, .la-podium .la-podium__block, .la-podium .la-podium__fx-ink { animation: none !important; } }
`

export function PodiumIcon({ size = 24, animate, className, ...props }: PodiumIconProps) {
  const id = `la-podium-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-podium${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-floor`}>
          <path d="M0 0h24v21H0z" />
        </clipPath>
        <clipPath id={`${id}-column`}>
          <path d="M9 21V11a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v10z" />
        </clipPath>
      </defs>
      <path className="la-podium__one" pathLength={1} d="M12 6V2h-1" />
      <path d="M9 15a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1" />
      <g clipPath={`url(#${id}-floor)`}>
        <path className="la-podium__block" d="M9 21V11a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v10" />
      </g>
      <g clipPath={`url(#${id}-column)`}>
        <path className="la-podium__fx-ink" fill="currentColor" stroke="none" d="M8 9h8v13H8z" />
      </g>
    </svg>
  )
}

export default PodiumIcon
