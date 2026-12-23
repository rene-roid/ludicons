import type { SVGProps } from 'react'

export interface PersonsHoldingHandsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hands up together: the pair bend their knees, then throw their joined hands and their free arms up high in a cheer, hold
// it, and lower them again without letting go.
// Lucide draws all four arms as one path (and each pair of legs as one), so while they move they are swapped for exact
// stand-ins split at the shoulders, elbows, hips and knees; the originals come back on the last frame. Both inner hands
// are aimed at one shared point on every frame, so the grip never opens.
const css = `
.la-persons-holding-hands .la-persons-holding-hands__fx-limb { opacity: 0; }
.la-persons-holding-hands .la-persons-holding-hands__body { transform-box: view-box; transform-origin: 7px 21px; }
.la-persons-holding-hands .la-persons-holding-hands__leg-r { transform-box: view-box; transform-origin: 7px 14px; }
.la-persons-holding-hands .la-persons-holding-hands__shin-r { transform-box: view-box; transform-origin: 8.706px 17.364px; }
.la-persons-holding-hands .la-persons-holding-hands__arm-r { transform-box: view-box; transform-origin: 7px 8px; }
.la-persons-holding-hands .la-persons-holding-hands__hand-r { transform-box: view-box; transform-origin: 10.469px 10.5px; }
.la-persons-holding-hands .la-persons-holding-hands__leg-l { transform-box: view-box; transform-origin: 7px 14px; }
.la-persons-holding-hands .la-persons-holding-hands__shin-l { transform-box: view-box; transform-origin: 5.294px 17.364px; }
.la-persons-holding-hands .la-persons-holding-hands__arm-l { transform-box: view-box; transform-origin: 7px 8px; }
.la-persons-holding-hands .la-persons-holding-hands__hand-l { transform-box: view-box; transform-origin: 3.531px 10.5px; }
.la-persons-holding-hands .la-persons-holding-hands__body-2 { transform-box: view-box; transform-origin: 17px 21px; }
.la-persons-holding-hands .la-persons-holding-hands__leg-r-2 { transform-box: view-box; transform-origin: 17px 14px; }
.la-persons-holding-hands .la-persons-holding-hands__shin-r-2 { transform-box: view-box; transform-origin: 18.706px 17.364px; }
.la-persons-holding-hands .la-persons-holding-hands__arm-r-2 { transform-box: view-box; transform-origin: 17px 8px; }
.la-persons-holding-hands .la-persons-holding-hands__hand-r-2 { transform-box: view-box; transform-origin: 20.469px 10.5px; }
.la-persons-holding-hands .la-persons-holding-hands__leg-l-2 { transform-box: view-box; transform-origin: 17px 14px; }
.la-persons-holding-hands .la-persons-holding-hands__shin-l-2 { transform-box: view-box; transform-origin: 15.294px 17.364px; }
.la-persons-holding-hands .la-persons-holding-hands__arm-l-2 { transform-box: view-box; transform-origin: 17px 8px; }
.la-persons-holding-hands .la-persons-holding-hands__hand-l-2 { transform-box: view-box; transform-origin: 13.531px 10.5px; }
.la-persons-holding-hands:hover .la-persons-holding-hands__fx-limb, .la-persons-holding-hands.la-on .la-persons-holding-hands__fx-limb { animation: la-persons-holding-hands-show 1.2s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__joined, .la-persons-holding-hands.la-on .la-persons-holding-hands__joined { animation: la-persons-holding-hands-hide 1.2s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__body, .la-persons-holding-hands.la-on .la-persons-holding-hands__body { animation: la-persons-holding-hands-body 1.2s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__leg-r, .la-persons-holding-hands.la-on .la-persons-holding-hands__leg-r { animation: la-persons-holding-hands-leg-r 1.2s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__shin-r, .la-persons-holding-hands.la-on .la-persons-holding-hands__shin-r { animation: la-persons-holding-hands-shin-r 1.2s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__arm-r, .la-persons-holding-hands.la-on .la-persons-holding-hands__arm-r { animation: la-persons-holding-hands-arm-r 1.2s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__hand-r, .la-persons-holding-hands.la-on .la-persons-holding-hands__hand-r { animation: la-persons-holding-hands-hand-r 1.2s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__leg-l, .la-persons-holding-hands.la-on .la-persons-holding-hands__leg-l { animation: la-persons-holding-hands-leg-l 1.2s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__shin-l, .la-persons-holding-hands.la-on .la-persons-holding-hands__shin-l { animation: la-persons-holding-hands-shin-l 1.2s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__arm-l, .la-persons-holding-hands.la-on .la-persons-holding-hands__arm-l { animation: la-persons-holding-hands-arm-l 1.2s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__hand-l, .la-persons-holding-hands.la-on .la-persons-holding-hands__hand-l { animation: la-persons-holding-hands-hand-l 1.2s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__body-2, .la-persons-holding-hands.la-on .la-persons-holding-hands__body-2 { animation: la-persons-holding-hands-body-2 1.2s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__leg-r-2, .la-persons-holding-hands.la-on .la-persons-holding-hands__leg-r-2 { animation: la-persons-holding-hands-leg-r-2 1.2s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__shin-r-2, .la-persons-holding-hands.la-on .la-persons-holding-hands__shin-r-2 { animation: la-persons-holding-hands-shin-r-2 1.2s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__arm-r-2, .la-persons-holding-hands.la-on .la-persons-holding-hands__arm-r-2 { animation: la-persons-holding-hands-arm-r-2 1.2s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__hand-r-2, .la-persons-holding-hands.la-on .la-persons-holding-hands__hand-r-2 { animation: la-persons-holding-hands-hand-r-2 1.2s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__leg-l-2, .la-persons-holding-hands.la-on .la-persons-holding-hands__leg-l-2 { animation: la-persons-holding-hands-leg-l-2 1.2s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__shin-l-2, .la-persons-holding-hands.la-on .la-persons-holding-hands__shin-l-2 { animation: la-persons-holding-hands-shin-l-2 1.2s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__arm-l-2, .la-persons-holding-hands.la-on .la-persons-holding-hands__arm-l-2 { animation: la-persons-holding-hands-arm-l-2 1.2s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__hand-l-2, .la-persons-holding-hands.la-on .la-persons-holding-hands__hand-l-2 { animation: la-persons-holding-hands-hand-l-2 1.2s linear both; }
@keyframes la-persons-holding-hands-show { 0% { opacity: 0; animation-timing-function: steps(1, end); } .5% { opacity: 1; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 0; } }
@keyframes la-persons-holding-hands-hide { 0% { opacity: 1; animation-timing-function: steps(1, end); } .5% { opacity: 0; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 1; } }
@keyframes la-persons-holding-hands-body {
  0% { transform: none; }
  2.5% { transform: translate(0px, .12px); }
  5% { transform: translate(0px, .41px); }
  12.5% { transform: translate(0px, 1.71px); }
  15% { transform: translate(0px, 2.04px); }
  17.5% { transform: translate(0px, 2.2px); }
  22.5% { transform: translate(0px, 1.11px); }
  25% { transform: translate(0px, .7px); }
  27.5% { transform: translate(0px, .4px); }
  32.5% { transform: translate(0px, .09px); }
  37.5% { transform: translate(0px, 0px); }
  60% { transform: translate(0px, .04px); }
  70% { transform: translate(0px, .84px); }
  75% { transform: translate(0px, .99px); }
  80% { transform: translate(0px, .78px); }
  90% { transform: translate(0px, .1px); }
  92.5% { transform: translate(0px, .02px); }
  100% { transform: none; }
}
@keyframes la-persons-holding-hands-leg-r {
  0% { transform: none; }
  2.5% { transform: rotate(-7deg); }
  10% { transform: rotate(-33.4deg); }
  12.5% { transform: rotate(-40.3deg); }
  15% { transform: rotate(-45.4deg); }
  17.5% { transform: rotate(-47.8deg); }
  22.5% { transform: rotate(-30.4deg); }
  27.5% { transform: rotate(-16.1deg); }
  32.5% { transform: rotate(-5.8deg); }
  35% { transform: rotate(-2.3deg); }
  37.5% { transform: rotate(-.3deg); }
  57.5% { transform: rotate(0deg); }
  60% { transform: rotate(-3.4deg); }
  65% { transform: rotate(-16.1deg); }
  70% { transform: rotate(-25.6deg); }
  72.5% { transform: rotate(-28.1deg); }
  75% { transform: rotate(-28.4deg); }
  77.5% { transform: rotate(-27deg); }
  82.5% { transform: rotate(-20.9deg); }
  92.5% { transform: rotate(-1.5deg); }
  95% { transform: rotate(0deg); }
  100% { transform: none; }
}
@keyframes la-persons-holding-hands-shin-r {
  0% { transform: none; }
  2.5% { transform: rotate(13.2deg); }
  5% { transform: rotate(29.7deg); }
  7.5% { transform: rotate(44.6deg); }
  10% { transform: rotate(57.1deg); }
  12.5% { transform: rotate(67deg); }
  15% { transform: rotate(73.8deg); }
  17.5% { transform: rotate(76.9deg); }
  20% { transform: rotate(65.8deg); }
  25% { transform: rotate(40.4deg); }
  30% { transform: rotate(19.3deg); }
  32.5% { transform: rotate(10.9deg); }
  35% { transform: rotate(4.3deg); }
  37.5% { transform: rotate(.7deg); }
  57.5% { transform: rotate(0deg); }
  60% { transform: rotate(6.5deg); }
  65% { transform: rotate(29.4deg); }
  67.5% { transform: rotate(38.4deg); }
  70% { transform: rotate(45.1deg); }
  72.5% { transform: rotate(49deg); }
  75% { transform: rotate(49.4deg); }
  77.5% { transform: rotate(47.3deg); }
  80% { transform: rotate(43.2deg); }
  82.5% { transform: rotate(37.4deg); }
  87.5% { transform: rotate(21.7deg); }
  92.5% { transform: rotate(2.9deg); }
  95% { transform: rotate(0deg); }
  100% { transform: none; }
}
@keyframes la-persons-holding-hands-arm-r {
  0% { transform: none; }
  2.5% { transform: rotate(.4deg); }
  7.5% { transform: rotate(3.5deg); }
  10% { transform: rotate(6.2deg); }
  12.5% { transform: rotate(10.4deg); }
  17.5% { transform: rotate(10.6deg); }
  20% { transform: rotate(21.3deg); }
  22.5% { transform: rotate(25.3deg); }
  25% { transform: rotate(21.6deg); }
  27.5% { transform: rotate(9.4deg); }
  32.5% { transform: rotate(-28.5deg); }
  35% { transform: rotate(-46deg); }
  37.5% { transform: rotate(-60deg); }
  40% { transform: rotate(-66.5deg); }
  60% { transform: rotate(-66.5deg); }
  62.5% { transform: rotate(-61.2deg); }
  65% { transform: rotate(-49.6deg); }
  67.5% { transform: rotate(-34.9deg); }
  72.5% { transform: rotate(-.7deg); }
  75% { transform: rotate(14deg); }
  77.5% { transform: rotate(23deg); }
  80% { transform: rotate(25.2deg); }
  82.5% { transform: rotate(21.6deg); }
  85% { transform: rotate(10.4deg); }
  87.5% { transform: rotate(10.5deg); }
  92.5% { transform: rotate(3.1deg); }
  95% { transform: rotate(.7deg); }
  100% { transform: none; }
}
@keyframes la-persons-holding-hands-hand-r {
  0% { transform: none; }
  2.5% { transform: rotate(-.9deg); }
  5% { transform: rotate(-3.3deg); }
  7.5% { transform: rotate(-7.3deg); }
  10% { transform: rotate(-13.2deg); }
  12.5% { transform: rotate(-22.7deg); }
  17.5% { transform: rotate(-22.8deg); }
  20% { transform: rotate(-55.9deg); }
  22.5% { transform: rotate(-82.7deg); }
  25% { transform: rotate(-103.3deg); }
  27.5% { transform: rotate(-115.3deg); }
  30% { transform: rotate(-115.7deg); }
  32.5% { transform: rotate(-105deg); }
  35% { transform: rotate(-86.9deg); }
  37.5% { transform: rotate(-66.5deg); }
  40% { transform: rotate(-55.2deg); }
  60% { transform: rotate(-55.2deg); }
  62.5% { transform: rotate(-64.4deg); }
  67.5% { transform: rotate(-99.3deg); }
  70% { transform: rotate(-112deg); }
  72.5% { transform: rotate(-117deg); }
  75% { transform: rotate(-112.7deg); }
  77.5% { transform: rotate(-99.9deg); }
  80% { transform: rotate(-80.8deg); }
  82.5% { transform: rotate(-57.1deg); }
  85% { transform: rotate(-22.8deg); }
  87.5% { transform: rotate(-22.7deg); }
  90% { transform: rotate(-16.1deg); }
  92.5% { transform: rotate(-6.3deg); }
  95% { transform: rotate(-1.3deg); }
  100% { transform: none; }
}
@keyframes la-persons-holding-hands-leg-l {
  0% { transform: none; }
  2.5% { transform: rotate(7deg); }
  10% { transform: rotate(33.4deg); }
  12.5% { transform: rotate(40.3deg); }
  15% { transform: rotate(45.4deg); }
  17.5% { transform: rotate(47.8deg); }
  22.5% { transform: rotate(30.4deg); }
  27.5% { transform: rotate(16.1deg); }
  32.5% { transform: rotate(5.8deg); }
  35% { transform: rotate(2.3deg); }
  37.5% { transform: rotate(.3deg); }
  57.5% { transform: rotate(0deg); }
  60% { transform: rotate(3.4deg); }
  65% { transform: rotate(16.1deg); }
  70% { transform: rotate(25.6deg); }
  72.5% { transform: rotate(28.1deg); }
  75% { transform: rotate(28.4deg); }
  77.5% { transform: rotate(27deg); }
  82.5% { transform: rotate(20.9deg); }
  92.5% { transform: rotate(1.5deg); }
  95% { transform: rotate(0deg); }
  100% { transform: none; }
}
@keyframes la-persons-holding-hands-shin-l {
  0% { transform: none; }
  2.5% { transform: rotate(-13.2deg); }
  5% { transform: rotate(-29.7deg); }
  7.5% { transform: rotate(-44.6deg); }
  10% { transform: rotate(-57.1deg); }
  12.5% { transform: rotate(-67deg); }
  15% { transform: rotate(-73.8deg); }
  17.5% { transform: rotate(-76.9deg); }
  20% { transform: rotate(-65.8deg); }
  25% { transform: rotate(-40.4deg); }
  30% { transform: rotate(-19.3deg); }
  32.5% { transform: rotate(-10.9deg); }
  35% { transform: rotate(-4.3deg); }
  37.5% { transform: rotate(-.7deg); }
  57.5% { transform: rotate(0deg); }
  60% { transform: rotate(-6.5deg); }
  65% { transform: rotate(-29.4deg); }
  67.5% { transform: rotate(-38.4deg); }
  70% { transform: rotate(-45.1deg); }
  72.5% { transform: rotate(-49deg); }
  75% { transform: rotate(-49.4deg); }
  77.5% { transform: rotate(-47.3deg); }
  80% { transform: rotate(-43.2deg); }
  82.5% { transform: rotate(-37.4deg); }
  87.5% { transform: rotate(-21.7deg); }
  92.5% { transform: rotate(-2.9deg); }
  95% { transform: rotate(0deg); }
  100% { transform: none; }
}
@keyframes la-persons-holding-hands-arm-l {
  0% { transform: none; }
  2.5% { transform: rotate(-.4deg); }
  7.5% { transform: rotate(-3.5deg); }
  10% { transform: rotate(-6.2deg); }
  12.5% { transform: rotate(-10.4deg); }
  17.5% { transform: rotate(-10.6deg); }
  20% { transform: rotate(-21.3deg); }
  22.5% { transform: rotate(-25.3deg); }
  25% { transform: rotate(-21.6deg); }
  27.5% { transform: rotate(-9.4deg); }
  32.5% { transform: rotate(28.5deg); }
  35% { transform: rotate(46deg); }
  37.5% { transform: rotate(60deg); }
  40% { transform: rotate(66.5deg); }
  60% { transform: rotate(66.5deg); }
  62.5% { transform: rotate(61.2deg); }
  65% { transform: rotate(49.6deg); }
  67.5% { transform: rotate(34.9deg); }
  72.5% { transform: rotate(.7deg); }
  75% { transform: rotate(-14deg); }
  77.5% { transform: rotate(-23deg); }
  80% { transform: rotate(-25.2deg); }
  82.5% { transform: rotate(-21.6deg); }
  85% { transform: rotate(-10.4deg); }
  87.5% { transform: rotate(-10.5deg); }
  92.5% { transform: rotate(-3.1deg); }
  95% { transform: rotate(-.7deg); }
  100% { transform: none; }
}
@keyframes la-persons-holding-hands-hand-l {
  0% { transform: none; }
  2.5% { transform: rotate(.9deg); }
  5% { transform: rotate(3.3deg); }
  7.5% { transform: rotate(7.3deg); }
  10% { transform: rotate(13.2deg); }
  12.5% { transform: rotate(22.7deg); }
  17.5% { transform: rotate(22.8deg); }
  20% { transform: rotate(55.9deg); }
  22.5% { transform: rotate(82.7deg); }
  25% { transform: rotate(103.3deg); }
  27.5% { transform: rotate(115.3deg); }
  30% { transform: rotate(115.7deg); }
  32.5% { transform: rotate(105deg); }
  35% { transform: rotate(86.9deg); }
  37.5% { transform: rotate(66.5deg); }
  40% { transform: rotate(55.2deg); }
  60% { transform: rotate(55.2deg); }
  62.5% { transform: rotate(64.4deg); }
  67.5% { transform: rotate(99.3deg); }
  70% { transform: rotate(112deg); }
  72.5% { transform: rotate(117deg); }
  75% { transform: rotate(112.7deg); }
  77.5% { transform: rotate(99.9deg); }
  80% { transform: rotate(80.8deg); }
  82.5% { transform: rotate(57.1deg); }
  85% { transform: rotate(22.8deg); }
  87.5% { transform: rotate(22.7deg); }
  90% { transform: rotate(16.1deg); }
  92.5% { transform: rotate(6.3deg); }
  95% { transform: rotate(1.3deg); }
  100% { transform: none; }
}
@keyframes la-persons-holding-hands-body-2 {
  0% { transform: none; }
  2.5% { transform: translate(0px, .12px); }
  5% { transform: translate(0px, .41px); }
  12.5% { transform: translate(0px, 1.71px); }
  15% { transform: translate(0px, 2.04px); }
  17.5% { transform: translate(0px, 2.2px); }
  22.5% { transform: translate(0px, 1.11px); }
  25% { transform: translate(0px, .7px); }
  27.5% { transform: translate(0px, .4px); }
  32.5% { transform: translate(0px, .09px); }
  37.5% { transform: translate(0px, 0px); }
  60% { transform: translate(0px, .04px); }
  70% { transform: translate(0px, .84px); }
  75% { transform: translate(0px, .99px); }
  80% { transform: translate(0px, .78px); }
  90% { transform: translate(0px, .1px); }
  92.5% { transform: translate(0px, .02px); }
  100% { transform: none; }
}
@keyframes la-persons-holding-hands-leg-r-2 {
  0% { transform: none; }
  2.5% { transform: rotate(-7deg); }
  10% { transform: rotate(-33.4deg); }
  12.5% { transform: rotate(-40.3deg); }
  15% { transform: rotate(-45.4deg); }
  17.5% { transform: rotate(-47.8deg); }
  22.5% { transform: rotate(-30.4deg); }
  27.5% { transform: rotate(-16.1deg); }
  32.5% { transform: rotate(-5.8deg); }
  35% { transform: rotate(-2.3deg); }
  37.5% { transform: rotate(-.3deg); }
  57.5% { transform: rotate(0deg); }
  60% { transform: rotate(-3.4deg); }
  65% { transform: rotate(-16.1deg); }
  70% { transform: rotate(-25.6deg); }
  72.5% { transform: rotate(-28.1deg); }
  75% { transform: rotate(-28.4deg); }
  77.5% { transform: rotate(-27deg); }
  82.5% { transform: rotate(-20.9deg); }
  92.5% { transform: rotate(-1.5deg); }
  95% { transform: rotate(0deg); }
  100% { transform: none; }
}
@keyframes la-persons-holding-hands-shin-r-2 {
  0% { transform: none; }
  2.5% { transform: rotate(13.2deg); }
  5% { transform: rotate(29.7deg); }
  7.5% { transform: rotate(44.6deg); }
  10% { transform: rotate(57.1deg); }
  12.5% { transform: rotate(67deg); }
  15% { transform: rotate(73.8deg); }
  17.5% { transform: rotate(76.9deg); }
  20% { transform: rotate(65.8deg); }
  25% { transform: rotate(40.4deg); }
  30% { transform: rotate(19.3deg); }
  32.5% { transform: rotate(10.9deg); }
  35% { transform: rotate(4.3deg); }
  37.5% { transform: rotate(.7deg); }
  57.5% { transform: rotate(0deg); }
  60% { transform: rotate(6.5deg); }
  65% { transform: rotate(29.4deg); }
  67.5% { transform: rotate(38.4deg); }
  70% { transform: rotate(45.1deg); }
  72.5% { transform: rotate(49deg); }
  75% { transform: rotate(49.4deg); }
  77.5% { transform: rotate(47.3deg); }
  80% { transform: rotate(43.2deg); }
  82.5% { transform: rotate(37.4deg); }
  87.5% { transform: rotate(21.7deg); }
  92.5% { transform: rotate(2.9deg); }
  95% { transform: rotate(0deg); }
  100% { transform: none; }
}
@keyframes la-persons-holding-hands-arm-r-2 {
  0% { transform: none; }
  2.5% { transform: rotate(.4deg); }
  7.5% { transform: rotate(3.5deg); }
  10% { transform: rotate(6.2deg); }
  12.5% { transform: rotate(10.4deg); }
  17.5% { transform: rotate(10.6deg); }
  20% { transform: rotate(21.3deg); }
  22.5% { transform: rotate(25.3deg); }
  25% { transform: rotate(21.6deg); }
  27.5% { transform: rotate(9.4deg); }
  32.5% { transform: rotate(-28.5deg); }
  35% { transform: rotate(-46deg); }
  37.5% { transform: rotate(-60deg); }
  40% { transform: rotate(-66.5deg); }
  60% { transform: rotate(-66.5deg); }
  62.5% { transform: rotate(-61.2deg); }
  65% { transform: rotate(-49.6deg); }
  67.5% { transform: rotate(-34.9deg); }
  72.5% { transform: rotate(-.7deg); }
  75% { transform: rotate(14deg); }
  77.5% { transform: rotate(23deg); }
  80% { transform: rotate(25.2deg); }
  82.5% { transform: rotate(21.6deg); }
  85% { transform: rotate(10.4deg); }
  87.5% { transform: rotate(10.5deg); }
  92.5% { transform: rotate(3.1deg); }
  95% { transform: rotate(.7deg); }
  100% { transform: none; }
}
@keyframes la-persons-holding-hands-hand-r-2 {
  0% { transform: none; }
  2.5% { transform: rotate(-.9deg); }
  5% { transform: rotate(-3.3deg); }
  7.5% { transform: rotate(-7.3deg); }
  10% { transform: rotate(-13.2deg); }
  12.5% { transform: rotate(-22.7deg); }
  17.5% { transform: rotate(-22.8deg); }
  20% { transform: rotate(-55.9deg); }
  22.5% { transform: rotate(-82.7deg); }
  25% { transform: rotate(-103.3deg); }
  27.5% { transform: rotate(-115.3deg); }
  30% { transform: rotate(-115.7deg); }
  32.5% { transform: rotate(-105deg); }
  35% { transform: rotate(-86.9deg); }
  37.5% { transform: rotate(-66.5deg); }
  40% { transform: rotate(-55.2deg); }
  60% { transform: rotate(-55.2deg); }
  62.5% { transform: rotate(-64.4deg); }
  67.5% { transform: rotate(-99.3deg); }
  70% { transform: rotate(-112deg); }
  72.5% { transform: rotate(-117deg); }
  75% { transform: rotate(-112.7deg); }
  77.5% { transform: rotate(-99.9deg); }
  80% { transform: rotate(-80.8deg); }
  82.5% { transform: rotate(-57.1deg); }
  85% { transform: rotate(-22.8deg); }
  87.5% { transform: rotate(-22.7deg); }
  90% { transform: rotate(-16.1deg); }
  92.5% { transform: rotate(-6.3deg); }
  95% { transform: rotate(-1.3deg); }
  100% { transform: none; }
}
@keyframes la-persons-holding-hands-leg-l-2 {
  0% { transform: none; }
  2.5% { transform: rotate(7deg); }
  10% { transform: rotate(33.4deg); }
  12.5% { transform: rotate(40.3deg); }
  15% { transform: rotate(45.4deg); }
  17.5% { transform: rotate(47.8deg); }
  22.5% { transform: rotate(30.4deg); }
  27.5% { transform: rotate(16.1deg); }
  32.5% { transform: rotate(5.8deg); }
  35% { transform: rotate(2.3deg); }
  37.5% { transform: rotate(.3deg); }
  57.5% { transform: rotate(0deg); }
  60% { transform: rotate(3.4deg); }
  65% { transform: rotate(16.1deg); }
  70% { transform: rotate(25.6deg); }
  72.5% { transform: rotate(28.1deg); }
  75% { transform: rotate(28.4deg); }
  77.5% { transform: rotate(27deg); }
  82.5% { transform: rotate(20.9deg); }
  92.5% { transform: rotate(1.5deg); }
  95% { transform: rotate(0deg); }
  100% { transform: none; }
}
@keyframes la-persons-holding-hands-shin-l-2 {
  0% { transform: none; }
  2.5% { transform: rotate(-13.2deg); }
  5% { transform: rotate(-29.7deg); }
  7.5% { transform: rotate(-44.6deg); }
  10% { transform: rotate(-57.1deg); }
  12.5% { transform: rotate(-67deg); }
  15% { transform: rotate(-73.8deg); }
  17.5% { transform: rotate(-76.9deg); }
  20% { transform: rotate(-65.8deg); }
  25% { transform: rotate(-40.4deg); }
  30% { transform: rotate(-19.3deg); }
  32.5% { transform: rotate(-10.9deg); }
  35% { transform: rotate(-4.3deg); }
  37.5% { transform: rotate(-.7deg); }
  57.5% { transform: rotate(0deg); }
  60% { transform: rotate(-6.5deg); }
  65% { transform: rotate(-29.4deg); }
  67.5% { transform: rotate(-38.4deg); }
  70% { transform: rotate(-45.1deg); }
  72.5% { transform: rotate(-49deg); }
  75% { transform: rotate(-49.4deg); }
  77.5% { transform: rotate(-47.3deg); }
  80% { transform: rotate(-43.2deg); }
  82.5% { transform: rotate(-37.4deg); }
  87.5% { transform: rotate(-21.7deg); }
  92.5% { transform: rotate(-2.9deg); }
  95% { transform: rotate(0deg); }
  100% { transform: none; }
}
@keyframes la-persons-holding-hands-arm-l-2 {
  0% { transform: none; }
  2.5% { transform: rotate(-.4deg); }
  7.5% { transform: rotate(-3.5deg); }
  10% { transform: rotate(-6.2deg); }
  12.5% { transform: rotate(-10.4deg); }
  17.5% { transform: rotate(-10.6deg); }
  20% { transform: rotate(-21.3deg); }
  22.5% { transform: rotate(-25.3deg); }
  25% { transform: rotate(-21.6deg); }
  27.5% { transform: rotate(-9.4deg); }
  32.5% { transform: rotate(28.5deg); }
  35% { transform: rotate(46deg); }
  37.5% { transform: rotate(60deg); }
  40% { transform: rotate(66.5deg); }
  60% { transform: rotate(66.5deg); }
  62.5% { transform: rotate(61.2deg); }
  65% { transform: rotate(49.6deg); }
  67.5% { transform: rotate(34.9deg); }
  72.5% { transform: rotate(.7deg); }
  75% { transform: rotate(-14deg); }
  77.5% { transform: rotate(-23deg); }
  80% { transform: rotate(-25.2deg); }
  82.5% { transform: rotate(-21.6deg); }
  85% { transform: rotate(-10.4deg); }
  87.5% { transform: rotate(-10.5deg); }
  92.5% { transform: rotate(-3.1deg); }
  95% { transform: rotate(-.7deg); }
  100% { transform: none; }
}
@keyframes la-persons-holding-hands-hand-l-2 {
  0% { transform: none; }
  2.5% { transform: rotate(.9deg); }
  5% { transform: rotate(3.3deg); }
  7.5% { transform: rotate(7.3deg); }
  10% { transform: rotate(13.2deg); }
  12.5% { transform: rotate(22.7deg); }
  17.5% { transform: rotate(22.8deg); }
  20% { transform: rotate(55.9deg); }
  22.5% { transform: rotate(82.7deg); }
  25% { transform: rotate(103.3deg); }
  27.5% { transform: rotate(115.3deg); }
  30% { transform: rotate(115.7deg); }
  32.5% { transform: rotate(105deg); }
  35% { transform: rotate(86.9deg); }
  37.5% { transform: rotate(66.5deg); }
  40% { transform: rotate(55.2deg); }
  60% { transform: rotate(55.2deg); }
  62.5% { transform: rotate(64.4deg); }
  67.5% { transform: rotate(99.3deg); }
  70% { transform: rotate(112deg); }
  72.5% { transform: rotate(117deg); }
  75% { transform: rotate(112.7deg); }
  77.5% { transform: rotate(99.9deg); }
  80% { transform: rotate(80.8deg); }
  82.5% { transform: rotate(57.1deg); }
  85% { transform: rotate(22.8deg); }
  87.5% { transform: rotate(22.7deg); }
  90% { transform: rotate(16.1deg); }
  92.5% { transform: rotate(6.3deg); }
  95% { transform: rotate(1.3deg); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-persons-holding-hands .la-persons-holding-hands__fx-limb, .la-persons-holding-hands .la-persons-holding-hands__joined, .la-persons-holding-hands .la-persons-holding-hands__body, .la-persons-holding-hands .la-persons-holding-hands__leg-r, .la-persons-holding-hands .la-persons-holding-hands__shin-r, .la-persons-holding-hands .la-persons-holding-hands__arm-r, .la-persons-holding-hands .la-persons-holding-hands__hand-r, .la-persons-holding-hands .la-persons-holding-hands__leg-l, .la-persons-holding-hands .la-persons-holding-hands__shin-l, .la-persons-holding-hands .la-persons-holding-hands__arm-l, .la-persons-holding-hands .la-persons-holding-hands__hand-l, .la-persons-holding-hands .la-persons-holding-hands__body-2, .la-persons-holding-hands .la-persons-holding-hands__leg-r-2, .la-persons-holding-hands .la-persons-holding-hands__shin-r-2, .la-persons-holding-hands .la-persons-holding-hands__arm-r-2, .la-persons-holding-hands .la-persons-holding-hands__hand-r-2, .la-persons-holding-hands .la-persons-holding-hands__leg-l-2, .la-persons-holding-hands .la-persons-holding-hands__shin-l-2, .la-persons-holding-hands .la-persons-holding-hands__arm-l-2, .la-persons-holding-hands .la-persons-holding-hands__hand-l-2 { animation: none !important; } }
`

export function PersonsHoldingHandsIcon({ size = 24, animate, className, ...props }: PersonsHoldingHandsIconProps) {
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
      className={`la-persons-holding-hands${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-persons-holding-hands__joined" d="M2 13s2.415-5 5-5 5 5 5 5 2.415-5 5-5 5 5 5 5" />
      <g className="la-persons-holding-hands__body">
        <path d="M7 8v6" />
        <circle cx="7" cy="4" r="1" fill="currentColor" />
        <path className="la-persons-holding-hands__joined" d="m10 21-.578-1.734A26.6 26.6 0 0 0 7 14a26.6 26.6 0 0 0-2.422 5.266L4 21" />
        <g className="la-persons-holding-hands__leg-r">
          <path className="la-persons-holding-hands__fx-limb" d="M8.706 17.364A26.6 26.6 0 0 0 7 14" />
          <g className="la-persons-holding-hands__shin-r"><path className="la-persons-holding-hands__fx-limb" d="M10 21L9.422 19.266A26.6 26.6 0 0 0 8.706 17.364" /></g>
        </g>
        <g className="la-persons-holding-hands__leg-l">
          <path className="la-persons-holding-hands__fx-limb" d="M7 14A26.6 26.6 0 0 0 5.294 17.364" />
          <g className="la-persons-holding-hands__shin-l"><path className="la-persons-holding-hands__fx-limb" d="M5.294 17.364A26.6 26.6 0 0 0 4.578 19.266L4 21" /></g>
        </g>
        <g className="la-persons-holding-hands__arm-r">
          <path className="la-persons-holding-hands__fx-limb" d="M7 8C8.293 8 9.543 9.25 10.469 10.5" />
          <g className="la-persons-holding-hands__hand-r"><path className="la-persons-holding-hands__fx-limb" d="M10.469 10.5C11.396 11.75 12 13 12 13" /></g>
        </g>
        <g className="la-persons-holding-hands__arm-l">
          <path className="la-persons-holding-hands__fx-limb" d="M3.531 10.5C4.458 9.25 5.708 8 7 8" />
          <g className="la-persons-holding-hands__hand-l"><path className="la-persons-holding-hands__fx-limb" d="M2 13C2 13 2.604 11.75 3.531 10.5" /></g>
        </g>
      </g>
      <g className="la-persons-holding-hands__body-2">
        <path d="M17 8v6" />
        <circle cx="17" cy="4" r="1" fill="currentColor" />
        <path className="la-persons-holding-hands__joined" d="m20 21-.578-1.734A26.6 26.6 0 0 0 17 14a26.6 26.6 0 0 0-2.422 5.266L14 21" />
        <g className="la-persons-holding-hands__leg-r-2">
          <path className="la-persons-holding-hands__fx-limb" d="M18.706 17.364A26.6 26.6 0 0 0 17 14" />
          <g className="la-persons-holding-hands__shin-r-2"><path className="la-persons-holding-hands__fx-limb" d="M20 21L19.422 19.266A26.6 26.6 0 0 0 18.706 17.364" /></g>
        </g>
        <g className="la-persons-holding-hands__leg-l-2">
          <path className="la-persons-holding-hands__fx-limb" d="M17 14A26.6 26.6 0 0 0 15.294 17.364" />
          <g className="la-persons-holding-hands__shin-l-2"><path className="la-persons-holding-hands__fx-limb" d="M15.294 17.364A26.6 26.6 0 0 0 14.578 19.266L14 21" /></g>
        </g>
        <g className="la-persons-holding-hands__arm-r-2">
          <path className="la-persons-holding-hands__fx-limb" d="M17 8C18.293 8 19.543 9.25 20.469 10.5" />
          <g className="la-persons-holding-hands__hand-r-2"><path className="la-persons-holding-hands__fx-limb" d="M20.469 10.5C21.396 11.75 22 13 22 13" /></g>
        </g>
        <g className="la-persons-holding-hands__arm-l-2">
          <path className="la-persons-holding-hands__fx-limb" d="M13.531 10.5C14.458 9.25 15.708 8 17 8" />
          <g className="la-persons-holding-hands__hand-l-2"><path className="la-persons-holding-hands__fx-limb" d="M12 13C12 13 12.604 11.75 13.531 10.5" /></g>
        </g>
      </g>
    </svg>
  )
}

export default PersonsHoldingHandsIcon
