import type { SVGProps } from 'react'

export interface PersonCyclingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pops a wheelie: the rider pedals round and round, pulls the front wheel up off the ground, rides on the back wheel for
// a moment and sets it down again, still pedalling.
// Lucide draws the leg, body and arm as one path, so while it moves it is swapped for exact stand-ins split at the joints;
// the original comes back on the last frame. The foot goes round a small crank under
// the rider and the knee is computed from it. The wheels are plain rings, so their turning would not show.
const css = `
.la-person-cycling .la-person-cycling__fx-limb { opacity: 0; }
.la-person-cycling .la-person-cycling__bike { transform-box: view-box; transform-origin: 5.5px 17.5px; }
.la-person-cycling .la-person-cycling__thigh { transform-box: view-box; transform-origin: 9.262px 11.019px; }
.la-person-cycling .la-person-cycling__shin { transform-box: view-box; transform-origin: 11.848px 14.063px; }
.la-person-cycling:hover .la-person-cycling__fx-limb, .la-person-cycling.la-on .la-person-cycling__fx-limb { animation: la-person-cycling-show 1.2s both; }
.la-person-cycling:hover .la-person-cycling__joined, .la-person-cycling.la-on .la-person-cycling__joined { animation: la-person-cycling-hide 1.2s both; }
.la-person-cycling:hover .la-person-cycling__bike, .la-person-cycling.la-on .la-person-cycling__bike { animation: la-person-cycling-bike 1.2s linear both; }
.la-person-cycling:hover .la-person-cycling__thigh, .la-person-cycling.la-on .la-person-cycling__thigh { animation: la-person-cycling-thigh 1.2s linear both; }
.la-person-cycling:hover .la-person-cycling__shin, .la-person-cycling.la-on .la-person-cycling__shin { animation: la-person-cycling-shin 1.2s linear both; }
@keyframes la-person-cycling-show { 0% { opacity: 0; animation-timing-function: steps(1, end); } .5% { opacity: 1; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 0; } }
@keyframes la-person-cycling-hide { 0% { opacity: 1; animation-timing-function: steps(1, end); } .5% { opacity: 0; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 1; } }
@keyframes la-person-cycling-bike {
  0% { transform: none; }
  18.056% { transform: rotate(-.1deg); }
  23.611% { transform: rotate(-8.8deg); }
  29.167% { transform: rotate(-13.6deg); }
  34.722% { transform: rotate(-15.6deg); }
  43.056% { transform: rotate(-16deg); }
  61.111% { transform: rotate(-16deg); }
  66.667% { transform: rotate(-14.6deg); }
  73.611% { transform: rotate(-9.1deg); }
  80.556% { transform: rotate(0deg); }
  100% { transform: none; }
}
@keyframes la-person-cycling-thigh {
  0% { transform: none; }
  8.333% { transform: rotate(-1.2deg); }
  12.5% { transform: rotate(-4.4deg); }
  15.278% { transform: rotate(-8.2deg); }
  18.056% { transform: rotate(-13.8deg); }
  20.833% { transform: rotate(-21.6deg); }
  23.611% { transform: rotate(-32.2deg); }
  27.778% { transform: rotate(-50.2deg); }
  29.167% { transform: rotate(-53.3deg); }
  30.556% { transform: rotate(-53.2deg); }
  31.944% { transform: rotate(-49.9deg); }
  33.333% { transform: rotate(-43.7deg); }
  34.722% { transform: rotate(-35.1deg); }
  38.889% { transform: rotate(-5deg); }
  40.278% { transform: rotate(-.2deg); }
  41.667% { transform: rotate(-1.2deg); }
  43.056% { transform: rotate(-5.8deg); }
  44.444% { transform: rotate(-12.7deg); }
  45.833% { transform: rotate(-21.6deg); }
  48.611% { transform: rotate(-44.9deg); }
  50% { transform: rotate(-52.9deg); }
  51.389% { transform: rotate(-52.2deg); }
  52.778% { transform: rotate(-44.3deg); }
  56.944% { transform: rotate(-7.5deg); }
  58.333% { transform: rotate(-.7deg); }
  59.722% { transform: rotate(-.6deg); }
  61.111% { transform: rotate(-4.3deg); }
  63.889% { transform: rotate(-16.3deg); }
  69.444% { transform: rotate(-47.8deg); }
  70.833% { transform: rotate(-52.3deg); }
  72.222% { transform: rotate(-53.7deg); }
  73.611% { transform: rotate(-52.2deg); }
  75% { transform: rotate(-48.7deg); }
  83.333% { transform: rotate(-16.1deg); }
  86.111% { transform: rotate(-8deg); }
  87.5% { transform: rotate(-5.1deg); }
  91.667% { transform: rotate(-.7deg); }
  100% { transform: none; }
}
@keyframes la-person-cycling-shin {
  0% { transform: none; }
  2.778% { transform: rotate(.7deg); }
  5.556% { transform: rotate(3.1deg); }
  8.333% { transform: rotate(7.8deg); }
  11.111% { transform: rotate(15.3deg); }
  12.5% { transform: rotate(20.2deg); }
  15.278% { transform: rotate(32.2deg); }
  20.833% { transform: rotate(61.4deg); }
  23.611% { transform: rotate(74.4deg); }
  25% { transform: rotate(78.7deg); }
  26.389% { transform: rotate(80.7deg); }
  27.778% { transform: rotate(79.7deg); }
  29.167% { transform: rotate(75.6deg); }
  30.556% { transform: rotate(68.7deg); }
  31.944% { transform: rotate(59.3deg); }
  33.333% { transform: rotate(48deg); }
  37.5% { transform: rotate(7.5deg); }
  38.889% { transform: rotate(-2.7deg); }
  40.278% { transform: rotate(-3.2deg); }
  41.667% { transform: rotate(7.8deg); }
  43.056% { transform: rotate(25deg); }
  45.833% { transform: rotate(61.4deg); }
  47.222% { transform: rotate(74.9deg); }
  48.611% { transform: rotate(80.7deg); }
  50% { transform: rotate(76.7deg); }
  51.389% { transform: rotate(64.9deg); }
  52.778% { transform: rotate(49deg); }
  55.556% { transform: rotate(13.7deg); }
  56.944% { transform: rotate(-.3deg); }
  58.333% { transform: rotate(-4.2deg); }
  59.722% { transform: rotate(4.7deg); }
  63.889% { transform: rotate(51.7deg); }
  65.278% { transform: rotate(64.7deg); }
  66.667% { transform: rotate(74.3deg); }
  68.056% { transform: rotate(79.6deg); }
  69.444% { transform: rotate(80.5deg); }
  70.833% { transform: rotate(77.7deg); }
  72.222% { transform: rotate(72.2deg); }
  75% { transform: rotate(56.8deg); }
  79.167% { transform: rotate(31.3deg); }
  81.944% { transform: rotate(16.1deg); }
  84.722% { transform: rotate(4.3deg); }
  86.111% { transform: rotate(.2deg); }
  87.5% { transform: rotate(-2.6deg); }
  90.278% { transform: rotate(-4.6deg); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person-cycling .la-person-cycling__fx-limb, .la-person-cycling .la-person-cycling__joined, .la-person-cycling .la-person-cycling__bike, .la-person-cycling .la-person-cycling__thigh, .la-person-cycling .la-person-cycling__shin { animation: none !important; } }
`

export function PersonCyclingIcon({ size = 24, animate, className, ...props }: PersonCyclingIconProps) {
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
      className={`la-person-cycling${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-person-cycling__bike">
        <circle cx="16" cy="5" r="1" fill="currentColor" />
        <circle cx="18.5" cy="17.5" r="3.5" />
        <circle cx="5.5" cy="17.5" r="3.5" />
        <path className="la-person-cycling__joined" d="M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17" />
        <path className="la-person-cycling__fx-limb" d="M9.262 11.019A.5 .5 0 0 1 9.461 10.654L12.577 8.317A.5 .5 0 0 1 13.293 8.44L14.406 10.11A2 2 0 0 0 16.07 11L17 11" />
        <g className="la-person-cycling__thigh">
          <path className="la-person-cycling__fx-limb" d="M11.848 14.063A2 2 0 0 0 11.414 13.414L9.408 11.408A.5 .5 0 0 1 9.262 11.019" />
          <g className="la-person-cycling__shin"><path className="la-person-cycling__fx-limb" d="M12 17.5L12 14.828A2 2 0 0 0 11.848 14.063" /></g>
        </g>
      </g>
    </svg>
  )
}

export default PersonCyclingIcon
