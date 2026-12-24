import { type SVGProps } from 'react'

export interface OrbitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A little big bang: the planets race round, reel in their trails and spiral down into the sun, which swallows them
// and swells up solid; it bursts, and they are flung out again, whirling round to their places with their orbits
// streaming out behind them.
const css = `
.la-orbit .la-orbit__fx-core { opacity: 0; }
.la-orbit .la-orbit__turn { transform-box: view-box; transform-origin: 12px 12px; }
.la-orbit .la-orbit__gather { transform-box: view-box; transform-origin: 12px 12px; }
.la-orbit .la-orbit__fx-core { transform-box: view-box; transform-origin: 12px 12px; }
.la-orbit:hover .la-orbit__turn, .la-orbit.la-on .la-orbit__turn { animation: la-orbit-turn 1.2s both; }
.la-orbit:hover .la-orbit__gather, .la-orbit.la-on .la-orbit__gather { animation: la-orbit-gather 1.2s both; }
.la-orbit:hover .la-orbit__planet-a, .la-orbit.la-on .la-orbit__planet-a { animation: la-orbit-planet-a 1.2s both; }
.la-orbit:hover .la-orbit__planet-b, .la-orbit.la-on .la-orbit__planet-b { animation: la-orbit-planet-b 1.2s both; }
.la-orbit:hover .la-orbit__trail-a, .la-orbit.la-on .la-orbit__trail-a { animation: la-orbit-trail-a 1.2s both; }
.la-orbit:hover .la-orbit__trail-b, .la-orbit.la-on .la-orbit__trail-b { animation: la-orbit-trail-b 1.2s both; }
.la-orbit:hover .la-orbit__fx-core, .la-orbit.la-on .la-orbit__fx-core { animation: la-orbit-prop-core 1.2s both; }
@keyframes la-orbit-turn {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.33% { transform: rotate(-300deg); animation-timing-function: steps(1, end); }
  43.33% { transform: rotate(-300deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  91.67% { transform: rotate(-720deg); animation-timing-function: steps(1, end); }
  91.75%, 100% { transform: none; }
}
@keyframes la-orbit-gather {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10% { transform: scale(.92); animation-timing-function: linear; }
  70.83% { transform: scale(.92); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.83%, 100% { transform: none; }
}
@keyframes la-orbit-planet-a {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  12.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.33% { opacity: 1; transform: translate(-7px, 7px); animation-timing-function: steps(1, end); }
  33.42% { opacity: 0; transform: translate(-7px, 7px); animation-timing-function: steps(1, end); }
  43.33% { opacity: 1; transform: translate(-3px, 3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.67%, 100% { opacity: 1; transform: none; }
}
@keyframes la-orbit-planet-b {
  0% { opacity: 1; transform: none; animation-timing-function: linear; }
  12.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.33% { opacity: 1; transform: translate(7px, -7px); animation-timing-function: steps(1, end); }
  33.42% { opacity: 0; transform: translate(7px, -7px); animation-timing-function: steps(1, end); }
  43.33% { opacity: 1; transform: translate(3px, -3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.67%, 100% { opacity: 1; transform: none; }
}
@keyframes la-orbit-trail-a {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21.67% { opacity: 1; stroke-dasharray: 0.12 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  21.75% { opacity: 0; stroke-dasharray: 0.12 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  51.67% { opacity: 1; stroke-dasharray: 0.08 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.67% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-orbit-trail-b {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21.67% { opacity: 1; stroke-dasharray: 0.12 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  21.75% { opacity: 0; stroke-dasharray: 0.12 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  51.67% { opacity: 1; stroke-dasharray: 0.08 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.67% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-orbit-prop-core {
  0% { opacity: 0; transform: scale(.8); animation-timing-function: steps(1, end); }
  31.67% { opacity: 1; transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.17% { opacity: 1; transform: scale(1.35); animation-timing-function: linear; }
  43.33% { opacity: 1; transform: scale(1.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.33% { opacity: 1; transform: scale(.8); animation-timing-function: linear; }
  68.33% { opacity: 1; transform: scale(.8); animation-timing-function: steps(1, end); }
  68.42%, 100% { opacity: 0; transform: scale(.8); }
}
@media (prefers-reduced-motion: reduce) { .la-orbit .la-orbit__turn, .la-orbit .la-orbit__gather, .la-orbit .la-orbit__planet-a, .la-orbit .la-orbit__planet-b, .la-orbit .la-orbit__trail-a, .la-orbit .la-orbit__trail-b, .la-orbit .la-orbit__fx-core { animation: none !important; } }
`

export function OrbitIcon({ size = 24, animate, className, ...props }: OrbitIconProps) {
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
      className={`la-orbit${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-orbit__gather">
      <g className="la-orbit__turn">
        <path className="la-orbit__trail-a" pathLength={1} d="M20.341 6.484A10 10 0 0 1 10.266 21.85" />
        <path className="la-orbit__trail-b" pathLength={1} d="M3.659 17.516A10 10 0 0 1 13.74 2.152" />
        <circle className="la-orbit__planet-a" cx="19" cy="5" r="2" />
        <circle className="la-orbit__planet-b" cx="5" cy="19" r="2" />
      </g>
      </g>
      <circle cx="12" cy="12" r="3" />
      <circle className="la-orbit__fx-core" cx="12" cy="12" r="5" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default OrbitIcon
