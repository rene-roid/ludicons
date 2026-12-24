import { type SVGProps, useId } from 'react'

export interface CardSimIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Connected: the chip is pressed flat and signal bars climb up out of it one after the other, the card lights up at
// full signal, and the bars go down into the chip again.
const css = `
.la-card-sim__chip { transform-box: view-box; transform-origin: 12px 18px; }
.la-card-sim__fx-low, .la-card-sim__fx-mid, .la-card-sim__fx-high, .la-card-sim__fx-lit { opacity: 0; }
.la-card-sim:hover .la-card-sim__chip, .la-card-sim.la-on .la-card-sim__chip { animation: la-card-sim-chip 1.2s both; }
.la-card-sim:hover .la-card-sim__ink, .la-card-sim.la-on .la-card-sim__ink { animation: la-card-sim-ink 1.2s both; }
.la-card-sim:hover .la-card-sim__fx-low, .la-card-sim.la-on .la-card-sim__fx-low { animation: la-card-sim-low 1.2s both; }
.la-card-sim:hover .la-card-sim__fx-mid, .la-card-sim.la-on .la-card-sim__fx-mid { animation: la-card-sim-mid 1.2s both; }
.la-card-sim:hover .la-card-sim__fx-high, .la-card-sim.la-on .la-card-sim__fx-high { animation: la-card-sim-high 1.2s both; }
.la-card-sim:hover .la-card-sim__fx-lit, .la-card-sim.la-on .la-card-sim__fx-lit { animation: la-card-sim-lit 1.2s both; }
@keyframes la-card-sim-chip {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13% { opacity: 1; transform: scaleY(.12); animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; transform: scaleY(.12); animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: scaleY(.12); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-card-sim-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  48% { opacity: 0; animation-timing-function: steps(1, end); }
  68% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-card-sim-low {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.6; animation-timing-function: steps(1, end); }
  13% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.6; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  71% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.6; animation-timing-function: steps(1, end); }
  80.1% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.6; }
  100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.6; }
}
@keyframes la-card-sim-mid {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  23% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  71% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  80.1% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; }
  100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; }
}
@keyframes la-card-sim-high {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  34% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  71% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; animation-timing-function: steps(1, end); }
  80.1% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; }
  100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.9; }
}
@keyframes la-card-sim-lit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  48% { opacity: 1; animation-timing-function: steps(1, end); }
  68% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-card-sim .la-card-sim__chip, .la-card-sim .la-card-sim__ink, .la-card-sim .la-card-sim__fx-low, .la-card-sim .la-card-sim__fx-mid, .la-card-sim .la-card-sim__fx-high, .la-card-sim .la-card-sim__fx-lit { animation: none !important; } }
`

export function CardSimIcon({ size = 24, animate, className, ...props }: CardSimIconProps) {
  const id = `la-card-sim-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-card-sim${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-bars`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M8 18v-2M12 18v-5.5M16 18v-9" stroke="#000" />
        </mask>
      </defs>
      <path d="M14.172 2a2 2 0 0 1 1.414.586l3.828 3.828A2 2 0 0 1 20 7.828V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
      <g className="la-card-sim__chip">
        <path d="M12 14v4" />
        <path d="M8 14h8" />
        <rect x="8" y="10" width="8" height="8" rx="2" />
      </g>
      <g className="la-card-sim__ink">
        <path className="la-card-sim__fx-low" pathLength={1} d="M8 18v-2" />
        <path className="la-card-sim__fx-mid" pathLength={1} d="M12 18v-5.5" />
        <path className="la-card-sim__fx-high" pathLength={1} d="M16 18v-9" />
      </g>
      <path className="la-card-sim__fx-lit" mask={`url(#${id}-bars)`} fill="currentColor" stroke="none" d="M14.172 2a2 2 0 0 1 1.414.586l3.828 3.828A2 2 0 0 1 20 7.828V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
    </svg>
  )
}

export default CardSimIcon
