import type { SVGProps } from 'react'

export interface PersonSittingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Leans back in the chair: the figure tucks its feet, pushes off and tips the chair back on its hind end with a leg kicked
// out, balances there, then drops forward onto its foot again.
// Lucide draws the body and the leg as one path, so while it moves it is swapped for exact stand-ins split at the joints;
// the original comes back on the last frame.
const css = `
.la-person-sitting .la-person-sitting__fx-limb { opacity: 0; }
.la-person-sitting .la-person-sitting__seat { transform-box: view-box; transform-origin: 8.5px 18px; }
.la-person-sitting .la-person-sitting__shin { transform-box: view-box; transform-origin: 16.707px 14.293px; }
.la-person-sitting:hover .la-person-sitting__fx-limb, .la-person-sitting.la-on .la-person-sitting__fx-limb { animation: la-person-sitting-show 1.1s both; }
.la-person-sitting:hover .la-person-sitting__joined, .la-person-sitting.la-on .la-person-sitting__joined { animation: la-person-sitting-hide 1.1s both; }
.la-person-sitting:hover .la-person-sitting__seat, .la-person-sitting.la-on .la-person-sitting__seat { animation: la-person-sitting-seat 1.1s linear both; }
.la-person-sitting:hover .la-person-sitting__shin, .la-person-sitting.la-on .la-person-sitting__shin { animation: la-person-sitting-shin 1.1s linear both; }
@keyframes la-person-sitting-show { 0% { opacity: 0; animation-timing-function: steps(1, end); } .5% { opacity: 1; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 0; } }
@keyframes la-person-sitting-hide { 0% { opacity: 1; animation-timing-function: steps(1, end); } .5% { opacity: 0; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 1; } }
@keyframes la-person-sitting-seat {
  0% { transform: none; }
  12.5% { transform: rotate(2.4deg); }
  15% { transform: rotate(.5deg); }
  17.5% { transform: rotate(-3.9deg); }
  22.5% { transform: rotate(-10.4deg); }
  27.5% { transform: rotate(-14.3deg); }
  35% { transform: rotate(-16.7deg); }
  42.5% { transform: rotate(-17deg); }
  60% { transform: rotate(-16.9deg); }
  65% { transform: rotate(-15.3deg); }
  72.5% { transform: rotate(-8.6deg); }
  77.5% { transform: rotate(-.9deg); }
  80% { transform: rotate(0deg); }
  100% { transform: none; }
}
@keyframes la-person-sitting-shin {
  0% { transform: none; }
  2.5% { transform: rotate(1.2deg); }
  10% { transform: rotate(11.2deg); }
  12.5% { transform: rotate(13.6deg); }
  15% { transform: rotate(6.1deg); }
  17.5% { transform: rotate(-11.1deg); }
  20% { transform: rotate(-25.1deg); }
  22.5% { transform: rotate(-36.3deg); }
  25% { transform: rotate(-45deg); }
  27.5% { transform: rotate(-51.4deg); }
  30% { transform: rotate(-56deg); }
  35% { transform: rotate(-60.8deg); }
  42.5% { transform: rotate(-62deg); }
  60% { transform: rotate(-61.7deg); }
  62.5% { transform: rotate(-60.1deg); }
  65% { transform: rotate(-57deg); }
  67.5% { transform: rotate(-52.2deg); }
  70% { transform: rotate(-45.7deg); }
  72.5% { transform: rotate(-37.2deg); }
  75% { transform: rotate(-26.8deg); }
  77.5% { transform: rotate(-14.5deg); }
  80% { transform: rotate(0deg); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person-sitting .la-person-sitting__fx-limb, .la-person-sitting .la-person-sitting__joined, .la-person-sitting .la-person-sitting__seat, .la-person-sitting .la-person-sitting__shin { animation: none !important; } }
`

export function PersonSittingIcon({ size = 24, animate, className, ...props }: PersonSittingIconProps) {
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
      className={`la-person-sitting${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-person-sitting__seat">
        <path d="M13 18h-2.959a3 3 0 0 1-2.959-2.507L6 9" />
        <circle cx="10" cy="4" r="1" fill="currentColor" />
        <path className="la-person-sitting__joined" d="M17 21v-6a1 1 0 0 0-1-1h-4.153a1 1 0 0 1-.986-.836L10 8" />
        <path className="la-person-sitting__fx-limb" d="M16.707 14.293A1 1 0 0 0 16 14L11.847 14A1 1 0 0 1 10.861 13.164L10 8" />
        <g className="la-person-sitting__shin"><path className="la-person-sitting__fx-limb" d="M17 21L17 15A1 1 0 0 0 16.707 14.293" /></g>
      </g>
    </svg>
  )
}

export default PersonSittingIcon
