import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BrickWallFireIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Firewall: the flame crouches and roars up solid, and its heat spreads out from it through the wall, brick by
// brick to the far corners; as the fire dies down the bricks cool again, the far ones first. A halo that moves with
// the flame keeps the bricks clear of it.
const css = `
.la-brick-wall-fire .la-brick-wall-fire__fx-hot, .la-brick-wall-fire .la-brick-wall-fire__fx-glow { opacity: 0; }
.la-brick-wall-fire .la-brick-wall-fire__flame { transform-box: view-box; transform-origin: 17px 22px; }
.la-brick-wall-fire .la-brick-wall-fire__heat { transform-box: view-box; transform-origin: 17px 18px; }
.la-brick-wall-fire:hover .la-brick-wall-fire__flame, .la-brick-wall-fire.la-on .la-brick-wall-fire__flame { animation: la-brick-wall-fire-flame 1.15s both; }
.la-brick-wall-fire:hover .la-brick-wall-fire__fx-hot, .la-brick-wall-fire.la-on .la-brick-wall-fire__fx-hot { animation: la-brick-wall-fire-hot 1.15s both; }
.la-brick-wall-fire:hover .la-brick-wall-fire__fx-glow, .la-brick-wall-fire.la-on .la-brick-wall-fire__fx-glow { animation: la-brick-wall-fire-glow 1.15s both; }
.la-brick-wall-fire:hover .la-brick-wall-fire__level, .la-brick-wall-fire.la-on .la-brick-wall-fire__level { animation: la-brick-wall-fire-level 1.15s both; }
.la-brick-wall-fire:hover .la-brick-wall-fire__heat, .la-brick-wall-fire.la-on .la-brick-wall-fire__heat { animation: la-brick-wall-fire-heat 1.15s both; }
@keyframes la-brick-wall-fire-flame {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.83% { transform: scale(1.05, .92); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.48% { transform: scale(1.04, 1.3) skewX(4deg); animation-timing-function: ease-in-out; }
  40.87% { transform: scale(1.04, 1.17) skewX(-6deg); animation-timing-function: ease-in-out; }
  58.26% { transform: scale(1.03, 1.27) skewX(4deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  90.43%, 100% { transform: none; }
}
@keyframes la-brick-wall-fire-hot {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.35% { opacity: 1; animation-timing-function: steps(1, end); }
  92.17%, 100% { opacity: 0; }
}
@keyframes la-brick-wall-fire-glow {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.04% { opacity: 1; animation-timing-function: steps(1, end); }
  85.22%, 100% { opacity: 0; }
}
@keyframes la-brick-wall-fire-level {
  0%, 4.35% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  22.61%, 64.35% { transform: translateY(-15px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  91.74%, 100% { transform: none; }
}
@keyframes la-brick-wall-fire-heat {
  0%, 13.04% { transform: scale(.3); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  41.74%, 55.65% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  85.22% { transform: scale(.3); animation-timing-function: steps(1, end); }
  85.65%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-brick-wall-fire .la-brick-wall-fire__flame, .la-brick-wall-fire .la-brick-wall-fire__fx-hot, .la-brick-wall-fire .la-brick-wall-fire__fx-glow, .la-brick-wall-fire .la-brick-wall-fire__level, .la-brick-wall-fire .la-brick-wall-fire__heat { animation: none !important; } }
`

export function BrickWallFireIcon({ size = 24, animate, className, ...props }: BrickWallFireIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-brick-wall-fire-halo-${uid}`
  const planId = `la-brick-wall-fire-plan-${uid}`
  const wallId = `la-brick-wall-fire-wall-${uid}`
  const heatId = `la-brick-wall-fire-heat-${uid}`
  const fuelId = `la-brick-wall-fire-fuel-${uid}`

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
      className={`la-brick-wall-fire${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-brick-wall-fire__flame" d="M17 9c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 22 17a5 5 0 0 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C13 11.5 16 9 17 9" fill="#000" stroke="#000" strokeWidth={5.2} />
        </mask>
        <clipPath id={heatId}>
          <circle className="la-brick-wall-fire__heat" cx="17" cy="18" r="23" />
        </clipPath>
        <mask id={planId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g clipPath={`url(#${heatId})`}>
            <g className="la-brick-wall-fire__fx-glow" fill="#000" stroke="none">
              <rect x="7" y="14" width="10" height="9" />
              <rect x="1" y="8" width="12" height="8" />
              <rect x="7" y="1" width="10" height="9" />
              <rect x="15" y="1" width="8" height="9" />
              <rect x="1" y="14" width="8" height="9" />
              <rect x="1" y="1" width="8" height="9" />
            </g>
          </g>
        </mask>
        <clipPath id={wallId}>
          <rect x="2" y="2" width="20" height="20" rx="3" />
        </clipPath>
        <clipPath id={fuelId}>
          <rect className="la-brick-wall-fire__level" x="8" y="22.5" width="18" height="17" />
        </clipPath>
      </defs>
      <g mask={`url(#${haloId})`}>
        <g mask={`url(#${planId})`}>
          <path d="M16 3v2.107" />
          <path d="M21 8.274V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.938" />
          <path d="M3 15h5.253" />
          <path d="M3 9h8.228" />
          <path d="M8 15v6" />
          <path d="M8 3v6" />
        </g>
        <g clipPath={`url(#${heatId})`}>
          <g className="la-brick-wall-fire__fx-glow" clipPath={`url(#${wallId})`} fill="currentColor" stroke="none">
            <rect className="la-brick-wall-fire__fx-glow-brick" x="8.75" y="15.75" width="6.5" height="6.25" rx=".6" />
            <rect className="la-brick-wall-fire__fx-glow-brick" x="2" y="9.75" width="9.25" height="4.5" rx=".6" />
            <rect className="la-brick-wall-fire__fx-glow-brick" x="8.75" y="2" width="6.5" height="6.25" rx=".6" />
            <rect className="la-brick-wall-fire__fx-glow-brick" x="16.75" y="2" width="5.25" height="6.25" rx=".6" />
            <rect className="la-brick-wall-fire__fx-glow-brick" x="2" y="15.75" width="5.25" height="6.25" rx=".6" />
            <rect className="la-brick-wall-fire__fx-glow-brick" x="2" y="2" width="5.25" height="6.25" rx=".6" />
          </g>
        </g>
      </g>
      <g className="la-brick-wall-fire__flame">
        <path d="M17 9c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 22 17a5 5 0 0 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C13 11.5 16 9 17 9" />
        <g clipPath={`url(#${fuelId})`}>
          <path className="la-brick-wall-fire__fx-hot" d="M17 9c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 22 17a5 5 0 0 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C13 11.5 16 9 17 9" fill="currentColor" />
        </g>
      </g>
    </svg>
  )
}

export default BrickWallFireIcon
