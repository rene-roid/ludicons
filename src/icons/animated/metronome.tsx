import { useId } from 'react'
import type { SVGProps } from 'react'

export interface MetronomeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Keeping time: the weighted arm swings from its pivot all the way over to the left and back, twice, slowing at each
// end like a pendulum; at each end it ticks, two short strokes sparking off the weight. The case's right wall, which Lucide breaks behind the arm, is whole
// while the arm is away; a gap travels with the arm, so it always passes in front of the case.
const css = `
.la-metronome .la-metronome__arm { transform-box: view-box; transform-origin: 12px 17px; }
.la-metronome .la-metronome__fx-wall, .la-metronome .la-metronome__fx-tick, .la-metronome .la-metronome__fx-tock { opacity: 0; }
.la-metronome:hover .la-metronome__arm, .la-metronome.la-on .la-metronome__arm { animation: la-metronome-swing 1.2s ease-in-out both; }
.la-metronome:hover .la-metronome__fx-wall, .la-metronome.la-on .la-metronome__fx-wall { animation: la-metronome-wall 1.2s steps(1, end) both; }
.la-metronome:hover .la-metronome__fx-tick, .la-metronome.la-on .la-metronome__fx-tick { animation: la-metronome-tick 1.2s steps(1, end) both; }
.la-metronome:hover .la-metronome__fx-tock, .la-metronome.la-on .la-metronome__fx-tock { animation: la-metronome-tock 1.2s steps(1, end) both; }
@keyframes la-metronome-swing {
  0% { transform: none; }
  25% { transform: rotate(-90deg); }
  50% { transform: none; }
  75% { transform: rotate(-90deg); }
  100% { transform: none; }
}
@keyframes la-metronome-tick {
  0% { opacity: 0; }
  20% { opacity: 1; }
  32% { opacity: 0; }
  70% { opacity: 1; }
  82%, 100% { opacity: 0; }
}
@keyframes la-metronome-tock {
  0% { opacity: 0; }
  45% { opacity: 1; }
  57%, 100% { opacity: 0; }
}
@keyframes la-metronome-wall {
  0% { opacity: 0; }
  5% { opacity: 1; }
  95%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-metronome .la-metronome__arm, .la-metronome .la-metronome__fx-wall, .la-metronome .la-metronome__fx-tick, .la-metronome .la-metronome__fx-tock { animation: none !important; } }
`

export function MetronomeIcon({ size = 24, animate, className, ...props }: MetronomeIconProps) {
  const maskId = `la-metronome-mask-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-metronome${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-metronome__arm" stroke="#000">
            <path d="m12 17 6.59-6.59" strokeWidth={5.6} strokeLinecap="butt" />
            <circle cx="20" cy="9" r="4.5" fill="#000" stroke="none" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <path d="M12 11.4V9.1" />
        <path d="m15.05 5.7-.218-.691a3 3 0 0 0-5.663 0L4.418 19.695A1 1 0 0 0 5.37 21h13.253a1 1 0 0 0 .951-1.31L18.45 16.2" />
        <path className="la-metronome__fx-wall" d="M15.05 5.7 18.45 16.2" />
      </g>
      <g className="la-metronome__arm">
        <path d="m12 17 6.59-6.59" />
        <circle cx="20" cy="9" r="2" />
      </g>
      <path className="la-metronome__fx-tick" d="M2.8 4 2.1 2M6.3 4 7 2" />
      <path className="la-metronome__fx-tock" d="M21.2 4l.7-2M17.7 4 17 2" />
    </svg>
  )
}

export default MetronomeIcon
