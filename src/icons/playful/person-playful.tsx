import type { SVGProps } from 'react'

export interface PersonPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Saturday night: the music starts and the figure hits the dance floor, one arm thrust up to the right, hand on the hip, then the other one up to the
// left, right, left, with a note popping up on every beat, and ends with both arms in the air.
// Lucide draws both arms (and both legs) as one path, so while it dances stand-in limbs take over, computed so that the feet stay on the floor.
const css = `
.la-person-playful .la-person-playful__fx-limb { opacity: 0; }
.la-person-playful .la-person-playful__fx-note-l { opacity: 0; transform-box: view-box; transform-origin: 4px 8px; }
.la-person-playful .la-person-playful__fx-note-r { opacity: 0; transform-box: view-box; transform-origin: 20px 8px; }
.la-person-playful .la-person-playful__fx-limb-arm-a { transform-box: view-box; transform-origin: 12px 8px; }
.la-person-playful .la-person-playful__fx-limb-arm-a2 { transform-box: view-box; transform-origin: 15.47px 10.5px; }
.la-person-playful .la-person-playful__fx-limb-arm-b { transform-box: view-box; transform-origin: 12px 8px; }
.la-person-playful .la-person-playful__fx-limb-arm-b2 { transform-box: view-box; transform-origin: 8.53px 10.5px; }
.la-person-playful .la-person-playful__fx-limb-leg-a { transform-box: view-box; transform-origin: 12px 14px; }
.la-person-playful .la-person-playful__fx-limb-leg-a2 { transform-box: view-box; transform-origin: 13.355px 16.567px; }
.la-person-playful .la-person-playful__fx-limb-leg-b { transform-box: view-box; transform-origin: 12px 14px; }
.la-person-playful .la-person-playful__fx-limb-leg-b2 { transform-box: view-box; transform-origin: 10.645px 16.567px; }
.la-person-playful .la-person-playful__fx-limb-torso { transform-box: view-box; transform-origin: 12px 8px; }
.la-person-playful:hover .la-person-playful__fx-limb, .la-person-playful.la-on .la-person-playful__fx-limb { animation: la-person-playful-limb 1.4s both; }
.la-person-playful:hover .la-person-playful__joined, .la-person-playful.la-on .la-person-playful__joined { animation: la-person-playful-joined 1.4s both; }
.la-person-playful:hover .la-person-playful__fx-limb-arm-a, .la-person-playful.la-on .la-person-playful__fx-limb-arm-a { animation: la-person-playful-arm-a 1.4s linear both; }
.la-person-playful:hover .la-person-playful__fx-limb-arm-b, .la-person-playful.la-on .la-person-playful__fx-limb-arm-b { animation: la-person-playful-arm-b 1.4s linear both; }
.la-person-playful:hover .la-person-playful__fx-limb-leg-a, .la-person-playful.la-on .la-person-playful__fx-limb-leg-a { animation: la-person-playful-leg-a 1.4s linear both; }
.la-person-playful:hover .la-person-playful__fx-limb-leg-b, .la-person-playful.la-on .la-person-playful__fx-limb-leg-b { animation: la-person-playful-leg-b 1.4s linear both; }
.la-person-playful:hover .la-person-playful__fx-limb-torso, .la-person-playful.la-on .la-person-playful__fx-limb-torso { animation: la-person-playful-torso 1.4s linear both; }
.la-person-playful:hover .la-person-playful__head, .la-person-playful.la-on .la-person-playful__head { animation: la-person-playful-head 1.4s linear both; }
.la-person-playful:hover .la-person-playful__fx-note-l, .la-person-playful.la-on .la-person-playful__fx-note-l { animation: la-person-playful-note-l 1.4s both; }
.la-person-playful:hover .la-person-playful__fx-note-r, .la-person-playful.la-on .la-person-playful__fx-note-r { animation: la-person-playful-note-r 1.4s both; }
.la-person-playful:hover .la-person-playful__fx-limb-arm-a2, .la-person-playful.la-on .la-person-playful__fx-limb-arm-a2 { animation: la-person-playful-arm-a2 1.4s linear both; }
.la-person-playful:hover .la-person-playful__fx-limb-arm-b2, .la-person-playful.la-on .la-person-playful__fx-limb-arm-b2 { animation: la-person-playful-arm-b2 1.4s linear both; }
.la-person-playful:hover .la-person-playful__fx-limb-leg-a2, .la-person-playful.la-on .la-person-playful__fx-limb-leg-a2 { animation: la-person-playful-leg-a2 1.4s linear both; }
.la-person-playful:hover .la-person-playful__fx-limb-leg-b2, .la-person-playful.la-on .la-person-playful__fx-limb-leg-b2 { animation: la-person-playful-leg-b2 1.4s linear both; }
@keyframes la-person-playful-limb {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .07% { opacity: 1; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; }
}
@keyframes la-person-playful-joined {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .07% { opacity: 0; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 1; }
}
@keyframes la-person-playful-arm-a {
  0% { transform: none; }
  4.29% { transform: translate(0px, 1.4px) rotate(-42.4deg); }
  7.14% { transform: translate(0px, 1.6px) rotate(-47.8deg); }
  8.57% { transform: translate(-.3px, .9px) rotate(-92.5deg); }
  11.43% { transform: translate(-.5px, .7px) rotate(-79.9deg); }
  21.43% { transform: translate(-.5px, .7px) rotate(-79.9deg); }
  22.86% { transform: translate(-.4px, .6px) rotate(-91.7deg); }
  24.29% { transform: translate(-.1px, .6px) rotate(-92.3deg); }
  25.71% { transform: translate(.2px, .6px) rotate(-48.7deg); }
  27.14% { transform: translate(.4px, .6px) rotate(-24deg); }
  30% { transform: translate(.5px, .7px) rotate(-11.4deg); }
  38.57% { transform: translate(.5px, .7px) rotate(-9.8deg); }
  40% { transform: translate(.4px, .6px) rotate(-19.1deg); }
  41.43% { transform: translate(.1px, .6px) rotate(-67.7deg); }
  42.86% { transform: translate(-.2px, .6px) rotate(-98.4deg); }
  47.14% { transform: translate(-.5px, .7px) rotate(-80.9deg); }
  55.71% { transform: translate(-.5px, .7px) rotate(-79.9deg); }
  57.14% { transform: translate(-.4px, .6px) rotate(-91.7deg); }
  58.57% { transform: translate(-.1px, .6px) rotate(-92.3deg); }
  60% { transform: translate(.2px, .6px) rotate(-48.7deg); }
  61.43% { transform: translate(.4px, .6px) rotate(-24deg); }
  64.29% { transform: translate(.5px, .7px) rotate(-11.4deg); }
  72.86% { transform: translate(.5px, .7px) rotate(-9.8deg); }
  74.29% { transform: translate(.1px, 1.4px) rotate(-41.3deg); }
  75.71% { transform: translate(0px, 1.6px) rotate(-47.8deg); }
  77.14% { transform: translate(0px, .3px) rotate(-95.4deg); }
  78.57% { transform: translate(0px, -.1px) rotate(-96.5deg); }
  82.14% { transform: translate(0px, -.2px) rotate(-93.7deg); }
  88.57% { transform: translate(0px, -.2px) rotate(-93.7deg); }
  90% { transform: translate(0px, -.2px) rotate(-95.9deg); }
  91.43% { transform: translate(0px, -.1px) rotate(-79.8deg); }
  92.86% { transform: translate(0px, -.1px) rotate(-47.8deg); }
  94.29% { transform: rotate(-26.7deg); }
  97.14% { transform: rotate(-3.5deg); animation-timing-function: cubic-bezier(.2, 0, .2, 1); }
  98% { transform: none; }
}
@keyframes la-person-playful-arm-a2 {
  0% { transform: none; }
  4.29% { transform: rotate(66.2deg); }
  7.14% { transform: rotate(70.6deg); }
  8.57% { transform: rotate(46.3deg); }
  10% { transform: rotate(4.7deg); }
  11.43% { transform: rotate(-17.6deg); }
  21.43% { transform: rotate(-17.7deg); }
  22.86% { transform: rotate(18.2deg); }
  24.29% { transform: rotate(84.9deg); }
  25.71% { transform: rotate(99.3deg); }
  27.14% { transform: rotate(86deg); }
  30% { transform: rotate(72.8deg); }
  38.57% { transform: rotate(70.6deg); }
  40% { transform: rotate(80.5deg); }
  41.43% { transform: rotate(99.3deg); }
  44.29% { transform: rotate(31.4deg); }
  47.14% { transform: rotate(-17.7deg); }
  55.71% { transform: rotate(-17.7deg); }
  57.14% { transform: rotate(18.2deg); }
  58.57% { transform: rotate(84.9deg); }
  60% { transform: rotate(99.3deg); }
  61.43% { transform: rotate(86deg); }
  64.29% { transform: rotate(72.8deg); }
  72.86% { transform: rotate(70.6deg); }
  74.29% { transform: rotate(73.9deg); }
  75.71% { transform: rotate(70.6deg); }
  77.14% { transform: rotate(57.4deg); }
  78.57% { transform: rotate(30.3deg); }
  82.14% { transform: rotate(16.9deg); }
  88.57% { transform: rotate(18.2deg); }
  90% { transform: rotate(40.6deg); }
  91.43% { transform: rotate(70.6deg); }
  92.86% { transform: rotate(62.9deg); }
  97.14% { transform: rotate(7.6deg); animation-timing-function: cubic-bezier(.2, 0, .2, 1); }
  98% { transform: none; }
}
@keyframes la-person-playful-arm-b {
  0% { transform: none; }
  4.29% { transform: translate(0px, 1.4px) rotate(42.4deg); }
  7.14% { transform: translate(0px, 1.6px) rotate(47.7deg); }
  8.57% { transform: translate(-.3px, .9px) rotate(22.3deg); }
  10% { transform: translate(-.4px, .7px) rotate(13.3deg); }
  21.43% { transform: translate(-.5px, .7px) rotate(9.8deg); }
  22.86% { transform: translate(-.4px, .6px) rotate(19.1deg); }
  24.29% { transform: translate(-.1px, .6px) rotate(67.7deg); }
  25.71% { transform: translate(.2px, .6px) rotate(98.4deg); }
  27.14% { transform: translate(.4px, .6px) rotate(95.4deg); }
  30.71% { transform: translate(.5px, .7px) rotate(79.9deg); }
  38.57% { transform: translate(.5px, .7px) rotate(79.9deg); }
  40% { transform: translate(.4px, .6px) rotate(91.7deg); }
  41.43% { transform: translate(.1px, .6px) rotate(92.3deg); }
  42.86% { transform: translate(-.2px, .6px) rotate(48.7deg); }
  44.29% { transform: translate(-.4px, .6px) rotate(24deg); }
  47.86% { transform: translate(-.5px, .7px) rotate(9.8deg); }
  55.71% { transform: translate(-.5px, .7px) rotate(9.8deg); }
  57.14% { transform: translate(-.4px, .6px) rotate(19.1deg); }
  58.57% { transform: translate(-.1px, .6px) rotate(67.7deg); }
  60% { transform: translate(.2px, .6px) rotate(98.4deg); }
  61.43% { transform: translate(.4px, .6px) rotate(95.4deg); }
  62.86% { transform: translate(.4px, .6px) rotate(87deg); }
  65% { transform: translate(.5px, .7px) rotate(79.9deg); }
  72.86% { transform: translate(.5px, .7px) rotate(79.9deg); }
  74.29% { transform: translate(.1px, 1.4px) rotate(68.1deg); }
  75.71% { transform: translate(0px, 1.6px) rotate(47.8deg); }
  77.14% { transform: translate(0px, .3px) rotate(95.4deg); }
  78.57% { transform: translate(0px, -.1px) rotate(96.5deg); }
  82.14% { transform: translate(0px, -.2px) rotate(93.7deg); }
  88.57% { transform: translate(0px, -.2px) rotate(93.7deg); }
  90% { transform: translate(0px, -.2px) rotate(95.9deg); }
  91.43% { transform: translate(0px, -.1px) rotate(79.8deg); }
  92.86% { transform: translate(0px, -.1px) rotate(47.8deg); }
  94.29% { transform: rotate(26.7deg); }
  97.14% { transform: rotate(3.5deg); animation-timing-function: cubic-bezier(.2, 0, .2, 1); }
  98% { transform: none; }
}
@keyframes la-person-playful-arm-b2 {
  0% { transform: none; }
  4.29% { transform: rotate(-66.2deg); }
  8.57% { transform: rotate(-73.9deg); }
  21.43% { transform: rotate(-70.6deg); }
  22.86% { transform: rotate(-80.5deg); }
  24.29% { transform: rotate(-99.3deg); }
  27.14% { transform: rotate(-31.4deg); }
  30.71% { transform: rotate(17.7deg); }
  38.57% { transform: rotate(17.7deg); }
  40% { transform: rotate(-18.2deg); }
  41.43% { transform: rotate(-84.9deg); }
  42.86% { transform: rotate(-99.3deg); }
  44.29% { transform: rotate(-86deg); }
  47.86% { transform: rotate(-70.6deg); }
  55.71% { transform: rotate(-70.6deg); }
  57.14% { transform: rotate(-80.5deg); }
  58.57% { transform: rotate(-99.3deg); }
  61.43% { transform: rotate(-31.4deg); }
  62.86% { transform: none; }
  65% { transform: rotate(17.7deg); }
  72.86% { transform: rotate(17.7deg); }
  74.29% { transform: rotate(-75deg); }
  75.71% { transform: rotate(-70.6deg); }
  77.14% { transform: rotate(-57.4deg); }
  78.57% { transform: rotate(-30.3deg); }
  82.14% { transform: rotate(-16.9deg); }
  88.57% { transform: rotate(-18.2deg); }
  90% { transform: rotate(-40.6deg); }
  91.43% { transform: rotate(-70.6deg); }
  92.86% { transform: rotate(-62.9deg); }
  97.14% { transform: rotate(-7.6deg); animation-timing-function: cubic-bezier(.2, 0, .2, 1); }
  98% { transform: none; }
}
@keyframes la-person-playful-leg-a {
  0% { transform: none; }
  4.29% { transform: translate(0px, 1.4px) rotate(-43.3deg); }
  7.14% { transform: translate(0px, 1.6px) rotate(-47.8deg); }
  8.57% { transform: translate(-.9px, .9px) rotate(-21.4deg); }
  11.43% { transform: translate(-1.2px, .7px) rotate(-11.5deg); }
  13.57% { transform: translate(-1.3px, .6px) rotate(-12.1deg); }
  22.86% { transform: translate(-1.1px, .6px) rotate(-10.7deg); }
  25.71% { transform: translate(.6px, .6px) rotate(-26.2deg); }
  30% { transform: translate(1.3px, .6px) rotate(-26.4deg); }
  40% { transform: translate(1.1px, .6px) rotate(-25.4deg); }
  42.86% { transform: translate(-.6px, .6px) rotate(-17.7deg); }
  47.14% { transform: translate(-1.3px, .6px) rotate(-11.9deg); }
  57.14% { transform: translate(-1.1px, .6px) rotate(-10.7deg); }
  60% { transform: translate(.6px, .6px) rotate(-26.2deg); }
  64.29% { transform: translate(1.3px, .6px) rotate(-26.6deg); }
  72.86% { transform: translate(1.3px, .6px) rotate(-26.6deg); }
  75.71% { transform: translate(0px, 1.6px) rotate(-47.8deg); }
  77.14% { transform: translate(0px, .3px) rotate(-4.1deg); }
  80% { transform: translate(0px, -.2px) rotate(-4.4deg); }
  88.57% { transform: translate(0px, -.1px) rotate(-5deg); animation-timing-function: cubic-bezier(.2, 0, .2, 1); }
  98% { transform: none; }
}
@keyframes la-person-playful-leg-a2 {
  0% { transform: none; }
  4.29% { transform: rotate(60.4deg); }
  7.14% { transform: rotate(66.3deg); }
  8.57% { transform: rotate(16.7deg); }
  11.43% { transform: rotate(-2.2deg); }
  22.86% { transform: rotate(-2.3deg); }
  25.71% { transform: rotate(45.3deg); }
  30.71% { transform: rotate(55.5deg); }
  40% { transform: rotate(52deg); }
  42.86% { transform: rotate(16.4deg); }
  47.14% { transform: rotate(-2.3deg); }
  57.14% { transform: rotate(-2.3deg); }
  60% { transform: rotate(45.3deg); }
  64.29% { transform: rotate(55.8deg); }
  72.86% { transform: rotate(55.8deg); }
  75.71% { transform: rotate(66.3deg); }
  77.14% { transform: rotate(-2.2deg); animation-timing-function: cubic-bezier(.2, 0, .2, 1); }
  98% { transform: none; }
}
@keyframes la-person-playful-leg-b {
  0% { transform: none; }
  4.29% { transform: translate(0px, 1.4px) rotate(42.2deg); }
  7.14% { transform: translate(0px, 1.6px) rotate(47.8deg); }
  8.57% { transform: translate(-.9px, .9px) rotate(31.5deg); }
  13.57% { transform: translate(-1.3px, .6px) rotate(26.9deg); }
  22.86% { transform: translate(-1.1px, .6px) rotate(25.4deg); }
  25.71% { transform: translate(.6px, .6px) rotate(17.7deg); }
  30% { transform: translate(1.3px, .6px) rotate(11.9deg); }
  40% { transform: translate(1.1px, .6px) rotate(10.7deg); }
  42.86% { transform: translate(-.6px, .6px) rotate(26.2deg); }
  47.14% { transform: translate(-1.3px, .6px) rotate(26.6deg); }
  57.14% { transform: translate(-1.1px, .6px) rotate(25.4deg); }
  60% { transform: translate(.6px, .6px) rotate(17.7deg); }
  64.29% { transform: translate(1.3px, .6px) rotate(12.1deg); }
  72.86% { transform: translate(1.3px, .6px) rotate(12.1deg); }
  74.29% { transform: translate(.7px, 1.1px) rotate(37.2deg); }
  75.71% { transform: translate(0px, 1.6px) rotate(47.8deg); }
  77.14% { transform: translate(0px, .3px) rotate(4.1deg); }
  80% { transform: translate(0px, -.2px) rotate(4.4deg); }
  88.57% { transform: translate(0px, -.1px) rotate(5deg); animation-timing-function: cubic-bezier(.2, 0, .2, 1); }
  98% { transform: none; }
}
@keyframes la-person-playful-leg-b2 {
  0% { transform: none; }
  4.29% { transform: rotate(-58.8deg); }
  7.14% { transform: rotate(-66.3deg); }
  8.57% { transform: rotate(-57.1deg); }
  13.57% { transform: rotate(-57.2deg); }
  22.86% { transform: rotate(-52deg); }
  25.71% { transform: rotate(-16.4deg); }
  30% { transform: rotate(2.3deg); }
  40% { transform: rotate(2.3deg); }
  42.86% { transform: rotate(-45.3deg); }
  47.14% { transform: rotate(-55.8deg); }
  57.14% { transform: rotate(-52deg); }
  60% { transform: rotate(-16.4deg); }
  64.29% { transform: rotate(2.3deg); }
  72.86% { transform: rotate(2.3deg); }
  74.29% { transform: rotate(-44.3deg); }
  75.71% { transform: rotate(-66.3deg); }
  77.14% { transform: rotate(2.2deg); animation-timing-function: cubic-bezier(.2, 0, .2, 1); }
  98% { transform: none; }
}
@keyframes la-person-playful-torso {
  0% { transform: none; }
  4.29% { transform: translate(0px, 1.4px); }
  7.14% { transform: translate(0px, 1.6px); }
  8.57% { transform: translate(-.3px, .9px) rotate(6deg); }
  13.57% { transform: translate(-.5px, .7px) rotate(8deg); }
  22.86% { transform: translate(-.4px, .6px) rotate(7deg); }
  25.71% { transform: translate(.2px, .6px) rotate(-4deg); }
  30% { transform: translate(.5px, .7px) rotate(-8deg); }
  40% { transform: translate(.4px, .6px) rotate(-7deg); }
  42.86% { transform: translate(-.2px, .6px) rotate(4deg); }
  47.14% { transform: translate(-.5px, .7px) rotate(8deg); }
  57.14% { transform: translate(-.4px, .6px) rotate(7deg); }
  60% { transform: translate(.2px, .6px) rotate(-4deg); }
  64.29% { transform: translate(.5px, .7px) rotate(-8deg); }
  72.86% { transform: translate(.5px, .7px) rotate(-8deg); }
  75.71% { transform: translate(0px, 1.6px); }
  77.14% { transform: translate(0px, .3px); }
  80% { transform: translate(0px, -.2px); animation-timing-function: cubic-bezier(.2, 0, .2, 1); }
  98% { transform: none; }
}
@keyframes la-person-playful-head {
  0% { transform: none; }
  4.29% { transform: translate(0px, 1.4px); }
  7.14% { transform: translate(0px, 1.6px); }
  10% { transform: translate(.1px, .8px); }
  24.29% { transform: translate(0px, .6px); }
  72.86% { transform: translate(-.1px, .7px); }
  75.71% { transform: translate(0px, 1.6px); }
  77.14% { transform: translate(0px, .3px); }
  80% { transform: translate(0px, -.2px); animation-timing-function: cubic-bezier(.2, 0, .2, 1); }
  98% { transform: none; }
}
@keyframes la-person-playful-note-l {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  14.29% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.14%, 27.86% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  35.07% { opacity: 0; transform: scale(.3); }
  48.57% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.43%, 62.14% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  69.29% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  69.36%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-person-playful-note-r {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  31.43% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.29%, 45% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52.14% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  52.21% { opacity: 0; transform: scale(.3); }
  65.71% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.57%, 75.71% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.86% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  82.93%, 100% { opacity: 0; transform: scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-person-playful .la-person-playful__fx-limb, .la-person-playful .la-person-playful__joined, .la-person-playful .la-person-playful__fx-limb-arm-a, .la-person-playful .la-person-playful__fx-limb-arm-b, .la-person-playful .la-person-playful__fx-limb-leg-a, .la-person-playful .la-person-playful__fx-limb-leg-b, .la-person-playful .la-person-playful__fx-limb-torso, .la-person-playful .la-person-playful__head, .la-person-playful .la-person-playful__fx-note-l, .la-person-playful .la-person-playful__fx-note-r, .la-person-playful .la-person-playful__fx-limb-arm-a2, .la-person-playful .la-person-playful__fx-limb-arm-b2, .la-person-playful .la-person-playful__fx-limb-leg-a2, .la-person-playful .la-person-playful__fx-limb-leg-b2 { animation: none !important; } }
`

export function PersonPlayfulIcon({ size = 24, animate, className, ...props }: PersonPlayfulIconProps) {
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
      className={`la-person-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-person-playful__head" cx="12" cy="4" r="1" fill="currentColor" />
      <g className="la-person-playful__joined">
        <path d="M12 8v6" />
        <path d="m15 21-.578-1.734A26.6 26.6 0 0 0 12 14a26.6 26.6 0 0 0-2.422 5.266L9 21" />
        <path d="M7 13s2.415-5 5-5 5 5 5 5" />
      </g>
      <g className="la-person-playful__fx-limb">
        <g className="la-person-playful__fx-limb-arm-a">
          <path className="la-person-playful__fx-limb-s" d="M12 8C13.293 8 14.543 9.25 15.47 10.5" />
          <path className="la-person-playful__fx-limb-arm-a2" d="M15.47 10.5C16.396 11.75 17 13 17 13" />
        </g>
        <g className="la-person-playful__fx-limb-arm-b">
          <path className="la-person-playful__fx-limb-s" d="M12 8C10.708 8 9.457 9.25 8.53 10.5" />
          <path className="la-person-playful__fx-limb-arm-b2" d="M8.53 10.5C7.604 11.75 7 13 7 13" />
        </g>
        <g className="la-person-playful__fx-limb-leg-a">
          <path className="la-person-playful__fx-limb-s" d="M12 14A26.6 26.6 0 0 1 13.355 16.567" />
          <path className="la-person-playful__fx-limb-leg-a2" d="M13.355 16.567A26.6 26.6 0 0 1 14.422 19.266L15 21" />
        </g>
        <g className="la-person-playful__fx-limb-leg-b">
          <path className="la-person-playful__fx-limb-s" d="M12 14A26.6 26.6 0 0 0 10.645 16.567" />
          <path className="la-person-playful__fx-limb-leg-b2" d="M10.645 16.567A26.6 26.6 0 0 0 9.578 19.266L9 21" />
        </g>
        <path className="la-person-playful__fx-limb-torso" d="M12 8L12 14" />
      </g>
      <g className="la-person-playful__fx-note-l">
        <ellipse className="la-person-playful__fx-note-l-n" cx="3.7" cy="8.6" rx="1.7" ry="1.35" fill="currentColor" stroke="none" />
        <path className="la-person-playful__fx-note-l-n" strokeWidth={1.4} d="M4.9 8.6v-4.7q.4 1.4 1.9 1.7" />
      </g>
      <g className="la-person-playful__fx-note-r">
        <ellipse className="la-person-playful__fx-note-r-n" cx="18.9" cy="8.6" rx="1.7" ry="1.35" fill="currentColor" stroke="none" />
        <path className="la-person-playful__fx-note-r-n" strokeWidth={1.4} d="M20.1 8.6v-4.7q.4 1.4 1.9 1.7" />
      </g>
    </svg>
  )
}

export default PersonPlayfulIcon
