import type { SVGProps } from 'react'

export interface PersonWheelchairMobilityIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Races off: the figure draws its arm back and shoves the wheel round twice, its body diving into each push, and the wheel
// spins up and coasts to a stop.
// Lucide draws the arm and the body as one path, so while it moves it is swapped for exact stand-ins split at the joints;
// the original comes back on the last frame. The wheel's two arcs turn about their
// shared centre (9, 16); they look the same after a half turn.
const css = `
.la-person-wheelchair-mobility .la-person-wheelchair-mobility__fx-limb { opacity: 0; }
.la-person-wheelchair-mobility .la-person-wheelchair-mobility__wheel { transform-box: view-box; transform-origin: 9px 16px; }
.la-person-wheelchair-mobility .la-person-wheelchair-mobility__torso { transform-box: view-box; transform-origin: 11.14px 11.5px; }
.la-person-wheelchair-mobility .la-person-wheelchair-mobility__upper { transform-box: view-box; transform-origin: 13.709px 7.583px; }
.la-person-wheelchair-mobility .la-person-wheelchair-mobility__fore { transform-box: view-box; transform-origin: 8.04px 5.2px; }
.la-person-wheelchair-mobility:hover .la-person-wheelchair-mobility__fx-limb, .la-person-wheelchair-mobility.la-on .la-person-wheelchair-mobility__fx-limb { animation: la-person-wheelchair-mobility-show 1.2s both; }
.la-person-wheelchair-mobility:hover .la-person-wheelchair-mobility__joined, .la-person-wheelchair-mobility.la-on .la-person-wheelchair-mobility__joined { animation: la-person-wheelchair-mobility-hide 1.2s both; }
.la-person-wheelchair-mobility:hover .la-person-wheelchair-mobility__chair, .la-person-wheelchair-mobility.la-on .la-person-wheelchair-mobility__chair { animation: la-person-wheelchair-mobility-chair 1.2s linear both; }
.la-person-wheelchair-mobility:hover .la-person-wheelchair-mobility__wheel, .la-person-wheelchair-mobility.la-on .la-person-wheelchair-mobility__wheel { animation: la-person-wheelchair-mobility-wheel 1.2s linear both; }
.la-person-wheelchair-mobility:hover .la-person-wheelchair-mobility__torso, .la-person-wheelchair-mobility.la-on .la-person-wheelchair-mobility__torso { animation: la-person-wheelchair-mobility-torso 1.2s linear both; }
.la-person-wheelchair-mobility:hover .la-person-wheelchair-mobility__upper, .la-person-wheelchair-mobility.la-on .la-person-wheelchair-mobility__upper { animation: la-person-wheelchair-mobility-upper 1.2s linear both; }
.la-person-wheelchair-mobility:hover .la-person-wheelchair-mobility__fore, .la-person-wheelchair-mobility.la-on .la-person-wheelchair-mobility__fore { animation: la-person-wheelchair-mobility-fore 1.2s linear both; }
@keyframes la-person-wheelchair-mobility-show { 0% { opacity: 0; animation-timing-function: steps(1, end); } .5% { opacity: 1; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 0; } }
@keyframes la-person-wheelchair-mobility-hide { 0% { opacity: 1; animation-timing-function: steps(1, end); } .5% { opacity: 0; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 1; } }
@keyframes la-person-wheelchair-mobility-chair {
  0% { transform: none; }
  3.333% { transform: translate(-.19px, 0px); }
  10% { transform: translate(-.93px, 0px); }
  13.333% { transform: translate(-.97px, 0px); }
  15% { transform: translate(-.87px, 0px); }
  18.333% { transform: translate(-.48px, 0px); }
  26.667% { transform: translate(.93px, 0px); }
  31.667% { transform: translate(1.52px, 0px); }
  33.333% { transform: translate(1.59px, 0px); }
  36.667% { transform: translate(1.56px, 0px); }
  46.667% { transform: translate(1.07px, 0px); }
  51.667% { transform: translate(1.02px, 0px); }
  56.667% { transform: translate(1.26px, 0px); }
  65% { transform: translate(1.84px, 0px); }
  70% { transform: translate(2px, 0px); }
  73.333% { transform: translate(1.91px, 0px); }
  76.667% { transform: translate(1.67px, 0px); }
  86.667% { transform: translate(.59px, 0px); }
  91.667% { transform: translate(.15px, 0px); }
  95% { transform: translate(.01px, 0px); }
  100% { transform: none; }
}
@keyframes la-person-wheelchair-mobility-wheel {
  0% { transform: rotate(-540deg); }
  15% { transform: rotate(-539.6deg); }
  16.667% { transform: rotate(-537.5deg); }
  18.333% { transform: rotate(-533.5deg); }
  20% { transform: rotate(-528deg); }
  23.333% { transform: rotate(-512.8deg); }
  26.667% { transform: rotate(-493.3deg); }
  30% { transform: rotate(-471.1deg); }
  38.333% { transform: rotate(-413.1deg); }
  41.667% { transform: rotate(-392.7deg); }
  43.333% { transform: rotate(-383.8deg); }
  46.667% { transform: rotate(-369.6deg); }
  48.333% { transform: rotate(-364.7deg); }
  50% { transform: rotate(-361.4deg); }
  53.333% { transform: rotate(-359.2deg); }
  55% { transform: rotate(-356deg); }
  56.667% { transform: rotate(-350.5deg); }
  58.333% { transform: rotate(-342.9deg); }
  60% { transform: rotate(-333.3deg); }
  61.667% { transform: rotate(-322.1deg); }
  63.333% { transform: rotate(-309.3deg); }
  66.667% { transform: rotate(-279.7deg); }
  68.333% { transform: rotate(-263.3deg); }
  71.667% { transform: rotate(-228.2deg); }
  81.667% { transform: rotate(-117.4deg); }
  85% { transform: rotate(-83.5deg); }
  88.333% { transform: rotate(-53.5deg); }
  90% { transform: rotate(-40.4deg); }
  91.667% { transform: rotate(-28.8deg); }
  93.333% { transform: rotate(-18.9deg); }
  95% { transform: rotate(-10.9deg); }
  96.667% { transform: rotate(-5deg); }
  98.333% { transform: rotate(-1.3deg); }
  100% { transform: none; }
}
@keyframes la-person-wheelchair-mobility-torso {
  0% { transform: none; }
  10% { transform: rotate(-4.6deg); }
  13.333% { transform: rotate(-4.8deg); }
  18.333% { transform: rotate(-1.8deg); }
  28.333% { transform: rotate(8.4deg); }
  33.333% { transform: rotate(11deg); }
  36.667% { transform: rotate(10deg); }
  46.667% { transform: rotate(-1.4deg); }
  50% { transform: rotate(-3deg); }
  55% { transform: rotate(-.8deg); }
  65% { transform: rotate(8.8deg); }
  70% { transform: rotate(11deg); }
  76.667% { transform: rotate(8.9deg); }
  90% { transform: rotate(.8deg); }
  100% { transform: none; }
}
@keyframes la-person-wheelchair-mobility-upper {
  0% { transform: none; }
  1.667% { transform: rotate(-1deg); }
  3.333% { transform: rotate(-3.9deg); }
  5% { transform: rotate(-8.3deg); }
  11.667% { transform: rotate(-33.9deg); }
  13.333% { transform: rotate(-38.5deg); }
  15% { transform: rotate(-35.3deg); }
  18.333% { transform: rotate(-25.3deg); }
  20% { transform: rotate(-21.8deg); }
  23.333% { transform: rotate(-17.7deg); }
  26.667% { transform: rotate(-17deg); }
  33.333% { transform: rotate(-20.9deg); }
  35% { transform: rotate(-20.2deg); }
  36.667% { transform: rotate(-16deg); }
  40% { transform: rotate(-4.2deg); }
  41.667% { transform: rotate(-.2deg); }
  43.333% { transform: rotate(.6deg); }
  45% { transform: rotate(-3.7deg); }
  46.667% { transform: rotate(-12deg); }
  50% { transform: rotate(-33.3deg); }
  51.667% { transform: rotate(-41.9deg); }
  56.667% { transform: rotate(-26.5deg); }
  58.333% { transform: rotate(-23deg); }
  61.667% { transform: rotate(-18.7deg); }
  65% { transform: rotate(-17.8deg); }
  71.667% { transform: rotate(-21deg); }
  73.333% { transform: rotate(-20.4deg); }
  76.667% { transform: rotate(-15.4deg); }
  81.667% { transform: rotate(-5.3deg); }
  85% { transform: rotate(-1deg); }
  88.333% { transform: rotate(.5deg); }
  100% { transform: none; }
}
@keyframes la-person-wheelchair-mobility-fore {
  0% { transform: none; }
  3.333% { transform: rotate(.6deg); }
  5% { transform: rotate(2.5deg); }
  6.667% { transform: rotate(6.5deg); }
  8.333% { transform: rotate(13deg); }
  11.667% { transform: rotate(31.1deg); }
  13.333% { transform: rotate(38.9deg); }
  15% { transform: rotate(32.8deg); }
  20% { transform: rotate(-2.2deg); }
  23.333% { transform: rotate(-23.1deg); }
  26.667% { transform: rotate(-40.8deg); }
  28.333% { transform: rotate(-47.9deg); }
  30% { transform: rotate(-53.6deg); }
  31.667% { transform: rotate(-57.7deg); }
  33.333% { transform: rotate(-59.7deg); }
  36.667% { transform: rotate(-58.6deg); }
  38.333% { transform: rotate(-55.8deg); }
  40% { transform: rotate(-50.8deg); }
  41.667% { transform: rotate(-43.9deg); }
  43.333% { transform: rotate(-35.3deg); }
  45% { transform: rotate(-24.5deg); }
  46.667% { transform: rotate(-10.5deg); }
  48.333% { transform: rotate(6.8deg); }
  50% { transform: rotate(26.9deg); }
  51.667% { transform: rotate(43.9deg); }
  53.333% { transform: rotate(33.8deg); }
  58.333% { transform: rotate(-2.6deg); }
  61.667% { transform: rotate(-23.8deg); }
  63.333% { transform: rotate(-33.2deg); }
  66.667% { transform: rotate(-48.6deg); }
  68.333% { transform: rotate(-54.2deg); }
  70% { transform: rotate(-58.1deg); }
  71.667% { transform: rotate(-59.9deg); }
  75% { transform: rotate(-58.1deg); }
  78.333% { transform: rotate(-51.6deg); }
  81.667% { transform: rotate(-41.1deg); }
  88.333% { transform: rotate(-13.7deg); }
  91.667% { transform: rotate(-2.8deg); }
  93.333% { transform: rotate(-.2deg); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person-wheelchair-mobility .la-person-wheelchair-mobility__fx-limb, .la-person-wheelchair-mobility .la-person-wheelchair-mobility__joined, .la-person-wheelchair-mobility .la-person-wheelchair-mobility__chair, .la-person-wheelchair-mobility .la-person-wheelchair-mobility__wheel, .la-person-wheelchair-mobility .la-person-wheelchair-mobility__torso, .la-person-wheelchair-mobility .la-person-wheelchair-mobility__upper, .la-person-wheelchair-mobility .la-person-wheelchair-mobility__fore { animation: none !important; } }
`

export function PersonWheelchairMobilityIcon({ size = 24, animate, className, ...props }: PersonWheelchairMobilityIconProps) {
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
      className={`la-person-wheelchair-mobility${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-person-wheelchair-mobility__chair">
        <g className="la-person-wheelchair-mobility__wheel">
          <path d="M13.76 17.5a5 5 0 0 0-6.88-6" />
          <path d="M4.24 14.5a5 5 0 0 0 6.88 6" />
        </g>
        <path d="M18 19v-5.78a1 1 0 0 0-1.196-.98L13 13" />
        <g className="la-person-wheelchair-mobility__torso">
          <circle cx="16" cy="4" r="1" fill="currentColor" />
          <path className="la-person-wheelchair-mobility__joined" d="m5 8 2.527-2.527a1 1 0 0 1 1.091-.215l4.802 2a.5.5 0 0 1 .215.753L11.14 11.5" />
          <path className="la-person-wheelchair-mobility__fx-limb" d="M13.709 7.583A.5 .5 0 0 1 13.635 8.011L11.14 11.5" />
          <g className="la-person-wheelchair-mobility__upper">
            <path className="la-person-wheelchair-mobility__fx-limb" d="M8.04 5.2A1 1 0 0 1 8.618 5.258L13.42 7.258A.5 .5 0 0 1 13.709 7.583" />
            <g className="la-person-wheelchair-mobility__fore"><path className="la-person-wheelchair-mobility__fx-limb" d="M5 8L7.527 5.473A1 1 0 0 1 8.04 5.2" /></g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default PersonWheelchairMobilityIcon
