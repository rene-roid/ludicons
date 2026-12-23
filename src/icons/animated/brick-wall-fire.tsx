import { type SVGProps, useId } from 'react'

export interface BrickWallFireIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Firewall: the flame crouches, roars up solid and flickers, and the wall heats up with it: the bricks next to the
// fire glow solid first, then the ones behind them, right to the far corners; as the fire dies down they cool again,
// the far ones first. A halo riding with the flame keeps the bricks clear of it.
const css = `
.la-brick-wall-fire .la-brick-wall-fire__flame { transform-box: view-box; transform-origin: 17px 22px; }
.la-brick-wall-fire .la-brick-wall-fire__fx-hot { opacity: 0; }
.la-brick-wall-fire .la-brick-wall-fire__fx-b { opacity: 0; }
.la-brick-wall-fire .la-brick-wall-fire__gone-b { opacity: 0; }
.la-brick-wall-fire .la-brick-wall-fire__fx-d { opacity: 0; }
.la-brick-wall-fire .la-brick-wall-fire__gone-d { opacity: 0; }
.la-brick-wall-fire .la-brick-wall-fire__fx-g { opacity: 0; }
.la-brick-wall-fire .la-brick-wall-fire__gone-g { opacity: 0; }
.la-brick-wall-fire .la-brick-wall-fire__fx-h { opacity: 0; }
.la-brick-wall-fire .la-brick-wall-fire__gone-h { opacity: 0; }
.la-brick-wall-fire .la-brick-wall-fire__fx-a { opacity: 0; }
.la-brick-wall-fire .la-brick-wall-fire__gone-a { opacity: 0; }
.la-brick-wall-fire .la-brick-wall-fire__fx-f { opacity: 0; }
.la-brick-wall-fire .la-brick-wall-fire__gone-f { opacity: 0; }
.la-brick-wall-fire:hover .la-brick-wall-fire__flame, .la-brick-wall-fire.la-on .la-brick-wall-fire__flame { animation: la-brick-wall-fire-roar 1.3s both; }
.la-brick-wall-fire:hover .la-brick-wall-fire__fx-hot, .la-brick-wall-fire.la-on .la-brick-wall-fire__fx-hot { animation: la-brick-wall-fire-hot 1.3s steps(1, end) both; }
.la-brick-wall-fire:hover .la-brick-wall-fire__level, .la-brick-wall-fire.la-on .la-brick-wall-fire__level { animation: la-brick-wall-fire-level 1.3s both; }
.la-brick-wall-fire:hover .la-brick-wall-fire__gone-b, .la-brick-wall-fire.la-on .la-brick-wall-fire__gone-b { animation: la-brick-wall-fire-heat-230 1.3s steps(1, end) both; }
.la-brick-wall-fire:hover .la-brick-wall-fire__fx-b, .la-brick-wall-fire.la-on .la-brick-wall-fire__fx-b { animation: la-brick-wall-fire-heat-230 1.3s steps(1, end) both; }
.la-brick-wall-fire:hover .la-brick-wall-fire__gone-d, .la-brick-wall-fire.la-on .la-brick-wall-fire__gone-d { animation: la-brick-wall-fire-heat-230 1.3s steps(1, end) both; }
.la-brick-wall-fire:hover .la-brick-wall-fire__fx-d, .la-brick-wall-fire.la-on .la-brick-wall-fire__fx-d { animation: la-brick-wall-fire-heat-230 1.3s steps(1, end) both; }
.la-brick-wall-fire:hover .la-brick-wall-fire__gone-g, .la-brick-wall-fire.la-on .la-brick-wall-fire__gone-g { animation: la-brick-wall-fire-heat-330 1.3s steps(1, end) both; }
.la-brick-wall-fire:hover .la-brick-wall-fire__fx-g, .la-brick-wall-fire.la-on .la-brick-wall-fire__fx-g { animation: la-brick-wall-fire-heat-330 1.3s steps(1, end) both; }
.la-brick-wall-fire:hover .la-brick-wall-fire__gone-h, .la-brick-wall-fire.la-on .la-brick-wall-fire__gone-h { animation: la-brick-wall-fire-heat-330 1.3s steps(1, end) both; }
.la-brick-wall-fire:hover .la-brick-wall-fire__fx-h, .la-brick-wall-fire.la-on .la-brick-wall-fire__fx-h { animation: la-brick-wall-fire-heat-330 1.3s steps(1, end) both; }
.la-brick-wall-fire:hover .la-brick-wall-fire__gone-a, .la-brick-wall-fire.la-on .la-brick-wall-fire__gone-a { animation: la-brick-wall-fire-heat-430 1.3s steps(1, end) both; }
.la-brick-wall-fire:hover .la-brick-wall-fire__fx-a, .la-brick-wall-fire.la-on .la-brick-wall-fire__fx-a { animation: la-brick-wall-fire-heat-430 1.3s steps(1, end) both; }
.la-brick-wall-fire:hover .la-brick-wall-fire__gone-f, .la-brick-wall-fire.la-on .la-brick-wall-fire__gone-f { animation: la-brick-wall-fire-heat-430 1.3s steps(1, end) both; }
.la-brick-wall-fire:hover .la-brick-wall-fire__fx-f, .la-brick-wall-fire.la-on .la-brick-wall-fire__fx-f { animation: la-brick-wall-fire-heat-430 1.3s steps(1, end) both; }
@keyframes la-brick-wall-fire-roar {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6.92% { transform: scale(1.06, .9); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  17.69% { transform: scale(1.05, 1.32) skewX(5deg); animation-timing-function: ease-in-out; }
  28.46% { transform: scale(1.05, 1.16) skewX(-8deg); animation-timing-function: ease-in-out; }
  39.23% { transform: scale(1.05, 1.34) skewX(6deg); animation-timing-function: ease-in-out; }
  50% { transform: scale(1.05, 1.16) skewX(-8deg); animation-timing-function: ease-in-out; }
  60.77% { transform: scale(1.03, 1.28) skewX(4deg); animation-timing-function: ease-in-out; }
  73.85% { transform: scale(1.02, 1.08) skewX(-4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.23%, 100% { transform: none; }
}
@keyframes la-brick-wall-fire-hot {
  0% { opacity: 0; }
  4.62% { opacity: 1; }
  89.23% { opacity: 0; }
}
@keyframes la-brick-wall-fire-level {
  0%, 4.62% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  17.69%, 72.31% { transform: translateY(-15px); animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  88.46%, 100% { transform: none; }
}
@keyframes la-brick-wall-fire-heat-230 {
  0% { opacity: 0; }
  17.69% { opacity: 1; }
  73.85% { opacity: 0; }
}
@keyframes la-brick-wall-fire-heat-330 {
  0% { opacity: 0; }
  25.38% { opacity: 1; }
  67.69% { opacity: 0; }
}
@keyframes la-brick-wall-fire-heat-430 {
  0% { opacity: 0; }
  33.08% { opacity: 1; }
  61.54% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-brick-wall-fire .la-brick-wall-fire__flame, .la-brick-wall-fire .la-brick-wall-fire__fx-hot, .la-brick-wall-fire .la-brick-wall-fire__level, .la-brick-wall-fire .la-brick-wall-fire__gone-b, .la-brick-wall-fire .la-brick-wall-fire__fx-b, .la-brick-wall-fire .la-brick-wall-fire__gone-d, .la-brick-wall-fire .la-brick-wall-fire__fx-d, .la-brick-wall-fire .la-brick-wall-fire__gone-g, .la-brick-wall-fire .la-brick-wall-fire__fx-g, .la-brick-wall-fire .la-brick-wall-fire__gone-h, .la-brick-wall-fire .la-brick-wall-fire__fx-h, .la-brick-wall-fire .la-brick-wall-fire__gone-a, .la-brick-wall-fire .la-brick-wall-fire__fx-a, .la-brick-wall-fire .la-brick-wall-fire__gone-f, .la-brick-wall-fire .la-brick-wall-fire__fx-f { animation: none !important; } }
`

export function BrickWallFireIcon({ size = 24, animate, className, ...props }: BrickWallFireIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-brick-wall-fire-halo-${uid}`
  const planId = `la-brick-wall-fire-plan-${uid}`
  const wallId = `la-brick-wall-fire-wall-${uid}`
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
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-brick-wall-fire__flame" d="M17 9c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 22 17a5 5 0 0 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C13 11.5 16 9 17 9" fill="#000" stroke="#000" strokeWidth={5.2} />
        </mask>
        <mask id={planId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <rect className="la-brick-wall-fire__gone-b" x="7" y="14" width="10" height="9" />
            <rect className="la-brick-wall-fire__gone-d" x="1" y="8" width="12" height="8" />
            <rect className="la-brick-wall-fire__gone-g" x="7" y="1" width="10" height="9" />
            <rect className="la-brick-wall-fire__gone-h" x="15" y="1" width="8" height="9" />
            <rect className="la-brick-wall-fire__gone-a" x="1" y="14" width="8" height="9" />
            <rect className="la-brick-wall-fire__gone-f" x="1" y="1" width="8" height="9" />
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
        <g clipPath={`url(#${wallId})`} fill="currentColor" stroke="none">
          <rect className="la-brick-wall-fire__fx-b" x="8.75" y="15.75" width="6.5" height="6.25" rx=".6" />
          <rect className="la-brick-wall-fire__fx-d" x="2" y="9.75" width="9.25" height="4.5" rx=".6" />
          <rect className="la-brick-wall-fire__fx-g" x="8.75" y="2" width="6.5" height="6.25" rx=".6" />
          <rect className="la-brick-wall-fire__fx-h" x="16.75" y="2" width="5.25" height="6.25" rx=".6" />
          <rect className="la-brick-wall-fire__fx-a" x="2" y="15.75" width="5.25" height="6.25" rx=".6" />
          <rect className="la-brick-wall-fire__fx-f" x="2" y="2" width="5.25" height="6.25" rx=".6" />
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
