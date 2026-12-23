import type { SVGProps } from 'react'

export interface PersonArmsSpreadIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Star jump, like circle-person-arms-spread: the figure crouches with its arms down, springs off the floor into a star,
// hangs there a beat, drops, lands on bent knees and straightens up into its pose.
// Lucide draws both arms (and both legs) as one path, so while it moves they are swapped for exact stand-ins split at the
// shoulder, hip and knees; the originals come back on the last frame.
const css = `
.la-person-arms-spread .la-person-arms-spread__fx-limb { opacity: 0; }
.la-person-arms-spread .la-person-arms-spread__body { transform-box: view-box; transform-origin: 12px 21px; }
.la-person-arms-spread .la-person-arms-spread__leg-r { transform-box: view-box; transform-origin: 12px 14px; }
.la-person-arms-spread .la-person-arms-spread__shin-r { transform-box: view-box; transform-origin: 14.351px 17.646px; }
.la-person-arms-spread .la-person-arms-spread__arm-r { transform-box: view-box; transform-origin: 12px 8px; }
.la-person-arms-spread .la-person-arms-spread__leg-l { transform-box: view-box; transform-origin: 12px 14px; }
.la-person-arms-spread .la-person-arms-spread__shin-l { transform-box: view-box; transform-origin: 9.649px 17.646px; }
.la-person-arms-spread .la-person-arms-spread__arm-l { transform-box: view-box; transform-origin: 12px 8px; }
.la-person-arms-spread:hover .la-person-arms-spread__fx-limb, .la-person-arms-spread.la-on .la-person-arms-spread__fx-limb { animation: la-person-arms-spread-show 1.1s both; }
.la-person-arms-spread:hover .la-person-arms-spread__joined, .la-person-arms-spread.la-on .la-person-arms-spread__joined { animation: la-person-arms-spread-hide 1.1s both; }
.la-person-arms-spread:hover .la-person-arms-spread__body, .la-person-arms-spread.la-on .la-person-arms-spread__body { animation: la-person-arms-spread-body 1.1s linear both; }
.la-person-arms-spread:hover .la-person-arms-spread__leg-r, .la-person-arms-spread.la-on .la-person-arms-spread__leg-r { animation: la-person-arms-spread-leg-r 1.1s linear both; }
.la-person-arms-spread:hover .la-person-arms-spread__shin-r, .la-person-arms-spread.la-on .la-person-arms-spread__shin-r { animation: la-person-arms-spread-shin-r 1.1s linear both; }
.la-person-arms-spread:hover .la-person-arms-spread__arm-r, .la-person-arms-spread.la-on .la-person-arms-spread__arm-r { animation: la-person-arms-spread-arm-r 1.1s linear both; }
.la-person-arms-spread:hover .la-person-arms-spread__leg-l, .la-person-arms-spread.la-on .la-person-arms-spread__leg-l { animation: la-person-arms-spread-leg-l 1.1s linear both; }
.la-person-arms-spread:hover .la-person-arms-spread__shin-l, .la-person-arms-spread.la-on .la-person-arms-spread__shin-l { animation: la-person-arms-spread-shin-l 1.1s linear both; }
.la-person-arms-spread:hover .la-person-arms-spread__arm-l, .la-person-arms-spread.la-on .la-person-arms-spread__arm-l { animation: la-person-arms-spread-arm-l 1.1s linear both; }
@keyframes la-person-arms-spread-show { 0% { opacity: 0; animation-timing-function: steps(1, end); } .5% { opacity: 1; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 0; } }
@keyframes la-person-arms-spread-hide { 0% { opacity: 1; animation-timing-function: steps(1, end); } .5% { opacity: 0; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 1; } }
@keyframes la-person-arms-spread-body {
  0% { transform: none; }
  2.5% { transform: translate(0px, .13px); }
  5% { transform: translate(0px, .47px); }
  15% { transform: translate(0px, 2.53px); }
  17.5% { transform: translate(0px, 2.87px); }
  20% { transform: translate(0px, 3px); }
  22.5% { transform: translate(0px, 1.4px); }
  25% { transform: translate(0px, .3px); }
  27.5% { transform: translate(0px, -.4px); }
  30% { transform: translate(0px, -.79px); }
  32.5% { transform: translate(0px, -.96px); }
  50% { transform: translate(0px, -.94px); }
  52.5% { transform: translate(0px, -.65px); }
  55% { transform: translate(0px, -.08px); }
  57.5% { transform: translate(0px, .79px); }
  60% { transform: translate(0px, 2px); }
  65% { transform: translate(0px, 1.99px); }
  67.5% { transform: translate(0px, 1.88px); }
  72.5% { transform: translate(0px, 1.43px); }
  80% { transform: translate(0px, .52px); }
  85% { transform: translate(0px, .09px); }
  87.5% { transform: translate(0px, 0px); }
  100% { transform: none; }
}
@keyframes la-person-arms-spread-leg-r {
  0% { transform: none; }
  2.5% { transform: rotate(-7.2deg); }
  10% { transform: rotate(-33deg); }
  12.5% { transform: rotate(-40.1deg); }
  15% { transform: rotate(-45.9deg); }
  17.5% { transform: rotate(-49.9deg); }
  20% { transform: rotate(-51.5deg); }
  22.5% { transform: rotate(-48.1deg); }
  25% { transform: rotate(-39.6deg); }
  27.5% { transform: rotate(-24deg); }
  30% { transform: rotate(-21.2deg); }
  47.5% { transform: rotate(-21.7deg); }
  52.5% { transform: rotate(-20.3deg); }
  57.5% { transform: rotate(-37.9deg); }
  60% { transform: rotate(-40.2deg); }
  65% { transform: rotate(-40.1deg); }
  67.5% { transform: rotate(-38.6deg); }
  72.5% { transform: rotate(-32.1deg); }
  77.5% { transform: rotate(-22.4deg); }
  85% { transform: rotate(-5.1deg); }
  87.5% { transform: rotate(-.3deg); }
  100% { transform: none; }
}
@keyframes la-person-arms-spread-shin-r {
  0% { transform: none; }
  2.5% { transform: rotate(15deg); }
  5% { transform: rotate(33.3deg); }
  7.5% { transform: rotate(49.9deg); }
  10% { transform: rotate(64.6deg); }
  12.5% { transform: rotate(76.9deg); }
  15% { transform: rotate(86.5deg); }
  17.5% { transform: rotate(92.7deg); }
  20% { transform: rotate(95deg); }
  25% { transform: rotate(39.9deg); }
  27.5% { transform: rotate(1.7deg); }
  30% { transform: rotate(-6.6deg); }
  52.5% { transform: rotate(-6.6deg); }
  55% { transform: rotate(19.1deg); }
  57.5% { transform: rotate(46.8deg); }
  60% { transform: rotate(68.7deg); }
  65% { transform: rotate(68.5deg); }
  67.5% { transform: rotate(66.6deg); }
  70% { transform: rotate(62.7deg); }
  72.5% { transform: rotate(57.2deg); }
  77.5% { transform: rotate(41.9deg); }
  80% { transform: rotate(32.3deg); }
  85% { transform: rotate(10.3deg); }
  87.5% { transform: rotate(.5deg); }
  100% { transform: none; }
}
@keyframes la-person-arms-spread-arm-r {
  0% { transform: none; }
  2.5% { transform: rotate(2.1deg); }
  5% { transform: rotate(7.8deg); }
  15% { transform: rotate(42.2deg); }
  17.5% { transform: rotate(47.9deg); }
  20% { transform: rotate(50deg); }
  22.5% { transform: rotate(16.5deg); }
  25% { transform: rotate(-6.7deg); }
  27.5% { transform: rotate(-21.4deg); }
  30% { transform: rotate(-29.6deg); }
  32.5% { transform: rotate(-33.1deg); }
  35% { transform: rotate(-34deg); }
  47.5% { transform: rotate(-34deg); }
  50% { transform: rotate(-30.7deg); }
  52.5% { transform: rotate(-19.4deg); }
  57.5% { transform: rotate(11.4deg); }
  60% { transform: rotate(22.7deg); }
  62.5% { transform: rotate(26deg); }
  67.5% { transform: rotate(25.7deg); }
  70% { transform: rotate(24.1deg); }
  75% { transform: rotate(17.8deg); }
  82.5% { transform: rotate(6deg); }
  87.5% { transform: rotate(.8deg); }
  100% { transform: none; }
}
@keyframes la-person-arms-spread-leg-l {
  0% { transform: none; }
  2.5% { transform: rotate(7.2deg); }
  10% { transform: rotate(33deg); }
  12.5% { transform: rotate(40.1deg); }
  15% { transform: rotate(45.9deg); }
  17.5% { transform: rotate(49.9deg); }
  20% { transform: rotate(51.5deg); }
  22.5% { transform: rotate(48.1deg); }
  25% { transform: rotate(39.6deg); }
  27.5% { transform: rotate(24deg); }
  30% { transform: rotate(21.2deg); }
  47.5% { transform: rotate(21.7deg); }
  52.5% { transform: rotate(20.3deg); }
  57.5% { transform: rotate(37.9deg); }
  60% { transform: rotate(40.2deg); }
  65% { transform: rotate(40.1deg); }
  67.5% { transform: rotate(38.6deg); }
  72.5% { transform: rotate(32.1deg); }
  77.5% { transform: rotate(22.4deg); }
  85% { transform: rotate(5.1deg); }
  87.5% { transform: rotate(.3deg); }
  100% { transform: none; }
}
@keyframes la-person-arms-spread-shin-l {
  0% { transform: none; }
  2.5% { transform: rotate(-15deg); }
  5% { transform: rotate(-33.3deg); }
  7.5% { transform: rotate(-49.9deg); }
  10% { transform: rotate(-64.6deg); }
  12.5% { transform: rotate(-76.9deg); }
  15% { transform: rotate(-86.5deg); }
  17.5% { transform: rotate(-92.7deg); }
  20% { transform: rotate(-95deg); }
  25% { transform: rotate(-39.9deg); }
  27.5% { transform: rotate(-1.7deg); }
  30% { transform: rotate(6.6deg); }
  52.5% { transform: rotate(6.6deg); }
  55% { transform: rotate(-19.1deg); }
  57.5% { transform: rotate(-46.8deg); }
  60% { transform: rotate(-68.7deg); }
  65% { transform: rotate(-68.5deg); }
  67.5% { transform: rotate(-66.6deg); }
  70% { transform: rotate(-62.7deg); }
  72.5% { transform: rotate(-57.2deg); }
  77.5% { transform: rotate(-41.9deg); }
  80% { transform: rotate(-32.3deg); }
  85% { transform: rotate(-10.3deg); }
  87.5% { transform: rotate(-.5deg); }
  100% { transform: none; }
}
@keyframes la-person-arms-spread-arm-l {
  0% { transform: none; }
  2.5% { transform: rotate(-2.1deg); }
  5% { transform: rotate(-7.8deg); }
  15% { transform: rotate(-42.2deg); }
  17.5% { transform: rotate(-47.9deg); }
  20% { transform: rotate(-50deg); }
  22.5% { transform: rotate(-16.5deg); }
  25% { transform: rotate(6.7deg); }
  27.5% { transform: rotate(21.4deg); }
  30% { transform: rotate(29.6deg); }
  32.5% { transform: rotate(33.1deg); }
  35% { transform: rotate(34deg); }
  47.5% { transform: rotate(34deg); }
  50% { transform: rotate(30.7deg); }
  52.5% { transform: rotate(19.4deg); }
  57.5% { transform: rotate(-11.4deg); }
  60% { transform: rotate(-22.7deg); }
  62.5% { transform: rotate(-26deg); }
  67.5% { transform: rotate(-25.7deg); }
  70% { transform: rotate(-24.1deg); }
  75% { transform: rotate(-17.8deg); }
  82.5% { transform: rotate(-6deg); }
  87.5% { transform: rotate(-.8deg); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person-arms-spread .la-person-arms-spread__fx-limb, .la-person-arms-spread .la-person-arms-spread__joined, .la-person-arms-spread .la-person-arms-spread__body, .la-person-arms-spread .la-person-arms-spread__leg-r, .la-person-arms-spread .la-person-arms-spread__shin-r, .la-person-arms-spread .la-person-arms-spread__arm-r, .la-person-arms-spread .la-person-arms-spread__leg-l, .la-person-arms-spread .la-person-arms-spread__shin-l, .la-person-arms-spread .la-person-arms-spread__arm-l { animation: none !important; } }
`

export function PersonArmsSpreadIcon({ size = 24, animate, className, ...props }: PersonArmsSpreadIconProps) {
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
      className={`la-person-arms-spread${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-person-arms-spread__body">
        <path d="M12 8v6" />
        <circle cx="12" cy="4" r="1" fill="currentColor" />
        <path className="la-person-arms-spread__joined" d="m16 21-.59-1.27A32.6 32.6 0 0 0 12 14a32.6 32.6 0 0 0-3.41 5.73L8 21" />
        <path className="la-person-arms-spread__joined" d="M5 6s3.5 2 7 2 7-2 7-2" />
        <g className="la-person-arms-spread__leg-r">
          <path className="la-person-arms-spread__fx-limb" d="M14.351 17.646A32.6 32.6 0 0 0 12 14" />
          <g className="la-person-arms-spread__shin-r"><path className="la-person-arms-spread__fx-limb" d="M16 21L15.41 19.73A32.6 32.6 0 0 0 14.351 17.646" /></g>
        </g>
        <g className="la-person-arms-spread__leg-l">
          <path className="la-person-arms-spread__fx-limb" d="M12 14A32.6 32.6 0 0 0 9.649 17.646" />
          <g className="la-person-arms-spread__shin-l"><path className="la-person-arms-spread__fx-limb" d="M9.649 17.646A32.6 32.6 0 0 0 8.59 19.73L8 21" /></g>
        </g>
        <g className="la-person-arms-spread__arm-r"><path className="la-person-arms-spread__fx-limb" d="M12 8C15.5 8 19 6 19 6" /></g>
        <g className="la-person-arms-spread__arm-l"><path className="la-person-arms-spread__fx-limb" d="M5 6C5 6 8.5 8 12 8" /></g>
      </g>
    </svg>
  )
}

export default PersonArmsSpreadIcon
