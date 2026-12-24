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
.la-person-playful .la-person-playful__fx-limb-arm-a2 { transform-box: view-box; transform-origin: 15.3px 9.7px; }
.la-person-playful .la-person-playful__fx-limb-arm-b { transform-box: view-box; transform-origin: 12px 8px; }
.la-person-playful .la-person-playful__fx-limb-arm-b2 { transform-box: view-box; transform-origin: 8.7px 9.7px; }
.la-person-playful .la-person-playful__fx-limb-leg-a { transform-box: view-box; transform-origin: 12px 14px; }
.la-person-playful .la-person-playful__fx-limb-leg-a2 { transform-box: view-box; transform-origin: 14.6px 17px; }
.la-person-playful .la-person-playful__fx-limb-leg-b { transform-box: view-box; transform-origin: 12px 14px; }
.la-person-playful .la-person-playful__fx-limb-leg-b2 { transform-box: view-box; transform-origin: 9.4px 17px; }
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
  0.07% { opacity: 1; animation-timing-function: steps(1, end); }
  99.86%, 100% { opacity: 0; }
}
@keyframes la-person-playful-joined {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.07% { opacity: 0; animation-timing-function: steps(1, end); }
  99.86%, 100% { opacity: 1; }
}
@keyframes la-person-playful-arm-a {
  0% { transform: none; }
  4.29% { transform: translate(0px, 1.4px) rotate(-45deg); }
  7.14% { transform: translate(0px, 1.6px) rotate(-51deg); }
  8.57% { transform: translate(-0.3px, 0.9px) rotate(-93deg); }
  10% { transform: translate(-0.4px, 0.7px) rotate(-87deg); }
  11.43% { transform: translate(-0.5px, 0.7px) rotate(-80deg); }
  21.43% { transform: translate(-0.5px, 0.7px) rotate(-75deg); }
  22.86% { transform: translate(-0.4px, 0.6px) rotate(-91deg); }
  24.29% { transform: translate(-0.1px, 0.6px) rotate(-98deg); }
  25.71% { transform: translate(0.2px, 0.6px) rotate(-58deg); }
  27.14% { transform: translate(0.4px, 0.6px) rotate(-30deg); }
  30% { transform: translate(0.5px, 0.7px) rotate(-15deg); }
  38.57% { transform: translate(0.5px, 0.7px) rotate(-13deg); }
  40% { transform: translate(0.4px, 0.6px) rotate(-24deg); }
  41.43% { transform: translate(0.1px, 0.6px) rotate(-77deg); }
  42.86% { transform: translate(-0.2px, 0.6px) rotate(-101deg); }
  47.14% { transform: translate(-0.5px, 0.7px) rotate(-78deg); }
  55.71% { transform: translate(-0.5px, 0.7px) rotate(-75deg); }
  57.14% { transform: translate(-0.4px, 0.6px) rotate(-91deg); }
  58.57% { transform: translate(-0.1px, 0.6px) rotate(-98deg); }
  60% { transform: translate(0.2px, 0.6px) rotate(-58deg); }
  61.43% { transform: translate(0.4px, 0.6px) rotate(-30deg); }
  64.29% { transform: translate(0.5px, 0.7px) rotate(-15deg); }
  72.86% { transform: translate(0.5px, 0.7px) rotate(-13deg); }
  74.29% { transform: translate(0.1px, 1.4px) rotate(-45deg); }
  75.71% { transform: translate(0px, 1.6px) rotate(-51deg); }
  77.14% { transform: translate(0px, 0.3px) rotate(-97deg); }
  78.57% { transform: translate(0px, -0.1px) rotate(-96deg); }
  82.14%, 88.57% { transform: translate(0px, -0.2px) rotate(-93deg); }
  90% { transform: translate(0px, -0.2px) rotate(-96deg); }
  91.43% { transform: translate(0px, -0.1px) rotate(-83deg); }
  92.86% { transform: translate(0px, -0.1px) rotate(-50deg); }
  94.29% { transform: rotate(-27deg); }
  97.14% { transform: rotate(-3deg); }
  100% { transform: none; }
}
@keyframes la-person-playful-arm-a2 {
  0% { transform: none; }
  4.29% { transform: rotate(55deg); }
  7.14% { transform: rotate(59deg); }
  8.57% { transform: rotate(37deg); }
  10% { transform: rotate(3deg); }
  11.43% { transform: rotate(-14deg); }
  21.43% { transform: rotate(-24deg); }
  22.86% { transform: rotate(13deg); }
  24.29% { transform: rotate(72deg); }
  25.71% { transform: rotate(85deg); }
  27.14% { transform: rotate(73deg); }
  30% { transform: rotate(61deg); }
  38.57% { transform: rotate(59deg); }
  40% { transform: rotate(68deg); }
  41.43% { transform: rotate(85deg); }
  44.29% { transform: rotate(24deg); }
  47.14% { transform: rotate(-20deg); }
  55.71% { transform: rotate(-24deg); }
  57.14% { transform: rotate(13deg); }
  58.57% { transform: rotate(72deg); }
  60% { transform: rotate(85deg); }
  61.43% { transform: rotate(73deg); }
  64.29% { transform: rotate(61deg); }
  72.86% { transform: rotate(59deg); }
  74.29% { transform: rotate(62deg); }
  75.71% { transform: rotate(59deg); }
  77.14% { transform: rotate(47deg); }
  78.57% { transform: rotate(23deg); }
  82.14% { transform: rotate(12deg); }
  88.57% { transform: rotate(13deg); }
  90% { transform: rotate(32deg); }
  91.43% { transform: rotate(59deg); }
  92.86% { transform: rotate(52deg); }
  94.29% { transform: rotate(34deg); }
  97.14% { transform: rotate(5deg); }
  100% { transform: none; }
}
@keyframes la-person-playful-arm-b {
  0% { transform: none; }
  4.29% { transform: translate(0px, 1.4px) rotate(45deg); }
  7.14% { transform: translate(0px, 1.6px) rotate(51deg); }
  8.57% { transform: translate(-0.3px, 0.9px) rotate(26deg); }
  10% { transform: translate(-0.4px, 0.7px) rotate(17deg); }
  21.43% { transform: translate(-0.5px, 0.7px) rotate(13deg); }
  22.86% { transform: translate(-0.4px, 0.6px) rotate(24deg); }
  24.29% { transform: translate(-0.1px, 0.6px) rotate(77deg); }
  25.71% { transform: translate(0.2px, 0.6px) rotate(101deg); }
  27.14% { transform: translate(0.4px, 0.6px) rotate(95deg); }
  30.71%, 38.57% { transform: translate(0.5px, 0.7px) rotate(75deg); }
  40% { transform: translate(0.4px, 0.6px) rotate(91deg); }
  41.43% { transform: translate(0.1px, 0.6px) rotate(98deg); }
  42.86% { transform: translate(-0.2px, 0.6px) rotate(58deg); }
  44.29% { transform: translate(-0.4px, 0.6px) rotate(30deg); }
  47.86%, 55.71% { transform: translate(-0.5px, 0.7px) rotate(13deg); }
  57.14% { transform: translate(-0.4px, 0.6px) rotate(24deg); }
  58.57% { transform: translate(-0.1px, 0.6px) rotate(77deg); }
  60% { transform: translate(0.2px, 0.6px) rotate(101deg); }
  61.43% { transform: translate(0.4px, 0.6px) rotate(95deg); }
  65%, 72.86% { transform: translate(0.5px, 0.7px) rotate(75deg); }
  74.29% { transform: translate(0.1px, 1.4px) rotate(72deg); }
  75.71% { transform: translate(0px, 1.6px) rotate(51deg); }
  77.14% { transform: translate(0px, 0.3px) rotate(97deg); }
  78.57% { transform: translate(0px, -0.1px) rotate(96deg); }
  82.14%, 88.57% { transform: translate(0px, -0.2px) rotate(93deg); }
  90% { transform: translate(0px, -0.2px) rotate(96deg); }
  91.43% { transform: translate(0px, -0.1px) rotate(83deg); }
  92.86% { transform: translate(0px, -0.1px) rotate(50deg); }
  94.29% { transform: rotate(27deg); }
  97.14% { transform: rotate(3deg); }
  100% { transform: none; }
}
@keyframes la-person-playful-arm-b2 {
  0% { transform: none; }
  4.29% { transform: rotate(-55deg); }
  8.57% { transform: rotate(-62deg); }
  21.43% { transform: rotate(-59deg); }
  22.86% { transform: rotate(-68deg); }
  24.29% { transform: rotate(-85deg); }
  27.14% { transform: rotate(-24deg); }
  30.71%, 38.57% { transform: rotate(24deg); }
  40% { transform: rotate(-13deg); }
  41.43% { transform: rotate(-72deg); }
  42.86% { transform: rotate(-85deg); }
  44.29% { transform: rotate(-73deg); }
  47.86%, 55.71% { transform: rotate(-59deg); }
  57.14% { transform: rotate(-68deg); }
  58.57% { transform: rotate(-85deg); }
  61.43% { transform: rotate(-24deg); }
  62.86% { transform: none; }
  65%, 72.86% { transform: rotate(24deg); }
  74.29% { transform: rotate(-63deg); }
  75.71% { transform: rotate(-59deg); }
  77.14% { transform: rotate(-47deg); }
  78.57% { transform: rotate(-23deg); }
  82.14% { transform: rotate(-12deg); }
  88.57% { transform: rotate(-13deg); }
  90% { transform: rotate(-32deg); }
  91.43% { transform: rotate(-59deg); }
  92.86% { transform: rotate(-52deg); }
  94.29% { transform: rotate(-34deg); }
  97.14% { transform: rotate(-5deg); }
  100% { transform: none; }
}
@keyframes la-person-playful-leg-a {
  0% { transform: none; }
  4.29% { transform: translate(0px, 1.4px) rotate(-24deg); }
  7.14% { transform: translate(0px, 1.6px) rotate(-27deg); }
  8.57% { transform: translate(-0.9px, 0.9px) rotate(-15deg); }
  11.43% { transform: translate(-1.3px, 0.6px) rotate(-3deg); }
  21.43% { transform: translate(-1.3px, 0.6px) rotate(-2deg); }
  22.86% { transform: translate(-1.1px, 0.6px) rotate(-6deg); }
  25.71% { transform: translate(0.6px, 0.6px) rotate(-11deg); }
  30.71% { transform: translate(1.3px, 0.6px) rotate(-8deg); }
  40% { transform: translate(1.1px, 0.6px) rotate(-9deg); }
  42.86% { transform: translate(-0.6px, 0.6px) rotate(-11deg); }
  47.86%, 55.71% { transform: translate(-1.3px, 0.6px) rotate(-2deg); }
  57.14% { transform: translate(-1.1px, 0.6px) rotate(-6deg); }
  60% { transform: translate(0.6px, 0.6px) rotate(-11deg); }
  64.29%, 72.86% { transform: translate(1.3px, 0.6px) rotate(-8deg); }
  75.71% { transform: translate(0px, 1.6px) rotate(-27deg); }
  77.14% { transform: translate(0px, 0.3px) rotate(-5deg); }
  78.57% { transform: translate(0px, -0.1px) rotate(9deg); }
  88.57% { transform: translate(0px, -0.2px) rotate(9deg); }
  100% { transform: none; }
}
@keyframes la-person-playful-leg-a2 {
  0% { transform: none; }
  4.29% { transform: rotate(38deg); }
  7.14% { transform: rotate(43deg); }
  8.57% { transform: rotate(8deg); }
  11.43% { transform: rotate(-20deg); }
  21.43% { transform: rotate(-22deg); }
  22.86% { transform: rotate(-12deg); }
  25.71% { transform: rotate(26deg); }
  30.71% { transform: rotate(33deg); }
  40% { transform: rotate(32deg); }
  42.86% { transform: rotate(7deg); }
  47.86%, 55.71% { transform: rotate(-22deg); }
  57.14% { transform: rotate(-12deg); }
  60% { transform: rotate(26deg); }
  64.29%, 72.86% { transform: rotate(33deg); }
  75.71% { transform: rotate(43deg); }
  77.14% { transform: rotate(-1deg); }
  78.57%, 88.57% { transform: rotate(-30deg); }
  100% { transform: none; }
}
@keyframes la-person-playful-leg-b {
  0% { transform: none; }
  5.71%, 7.14% { transform: translate(0px, 1.6px) rotate(27deg); }
  10% { transform: translate(-1.2px, 0.7px) rotate(10deg); }
  13.57% { transform: translate(-1.3px, 0.6px) rotate(8deg); }
  22.86% { transform: translate(-1.1px, 0.6px) rotate(9deg); }
  25.71% { transform: translate(0.6px, 0.6px) rotate(11deg); }
  30.71%, 38.57% { transform: translate(1.3px, 0.6px) rotate(2deg); }
  40% { transform: translate(1.1px, 0.6px) rotate(6deg); }
  42.86% { transform: translate(-0.6px, 0.6px) rotate(11deg); }
  47.14% { transform: translate(-1.3px, 0.6px) rotate(8deg); }
  57.14% { transform: translate(-1.1px, 0.6px) rotate(9deg); }
  60% { transform: translate(0.6px, 0.6px) rotate(11deg); }
  64.29% { transform: translate(1.3px, 0.6px) rotate(3deg); }
  72.86% { transform: translate(1.3px, 0.6px) rotate(2deg); }
  74.29% { transform: translate(0.3px, 1.4px) rotate(26deg); }
  75.71% { transform: translate(0px, 1.6px) rotate(27deg); }
  77.14% { transform: translate(0px, 0.3px) rotate(5deg); }
  78.57% { transform: translate(0px, -0.1px) rotate(-9deg); }
  88.57% { transform: translate(0px, -0.2px) rotate(-9deg); }
  100% { transform: none; }
}
@keyframes la-person-playful-leg-b2 {
  0% { transform: none; }
  5.71%, 7.14% { transform: rotate(-43deg); }
  10% { transform: rotate(-35deg); }
  22.86% { transform: rotate(-32deg); }
  25.71% { transform: rotate(-7deg); }
  30.71%, 38.57% { transform: rotate(22deg); }
  40% { transform: rotate(12deg); }
  42.86% { transform: rotate(-26deg); }
  47.14% { transform: rotate(-33deg); }
  57.14% { transform: rotate(-32deg); }
  60% { transform: rotate(-7deg); }
  64.29% { transform: rotate(20deg); }
  72.86% { transform: rotate(22deg); }
  74.29% { transform: rotate(-36deg); }
  75.71% { transform: rotate(-43deg); }
  77.14% { transform: rotate(1deg); }
  78.57%, 88.57% { transform: rotate(30deg); }
  100% { transform: none; }
}
@keyframes la-person-playful-torso {
  0% { transform: none; }
  4.29% { transform: translate(0px, 1.4px); }
  7.14% { transform: translate(0px, 1.6px); }
  8.57% { transform: translate(-0.3px, 0.9px) rotate(6deg); }
  13.57% { transform: translate(-0.5px, 0.7px) rotate(8deg); }
  22.86% { transform: translate(-0.4px, 0.6px) rotate(7deg); }
  25.71% { transform: translate(0.2px, 0.6px) rotate(-4deg); }
  30% { transform: translate(0.5px, 0.7px) rotate(-8deg); }
  40% { transform: translate(0.4px, 0.6px) rotate(-7deg); }
  42.86% { transform: translate(-0.2px, 0.6px) rotate(4deg); }
  47.14% { transform: translate(-0.5px, 0.7px) rotate(8deg); }
  57.14% { transform: translate(-0.4px, 0.6px) rotate(7deg); }
  60% { transform: translate(0.2px, 0.6px) rotate(-4deg); }
  64.29%, 72.86% { transform: translate(0.5px, 0.7px) rotate(-8deg); }
  75.71% { transform: translate(0px, 1.6px); }
  77.14% { transform: translate(0px, 0.3px); }
  80% { transform: translate(0px, -0.2px); }
  100% { transform: none; }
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
  80% { transform: translate(0px, -.2px); }
  100% { transform: none; }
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
          <path className="la-person-playful__fx-limb-s" d="M12 8L15.3 9.7" />
          <path className="la-person-playful__fx-limb-arm-a2" d="M15.3 9.7L17 13" />
        </g>
        <g className="la-person-playful__fx-limb-arm-b">
          <path className="la-person-playful__fx-limb-s" d="M12 8L8.7 9.7" />
          <path className="la-person-playful__fx-limb-arm-b2" d="M8.7 9.7L7 13" />
        </g>
        <g className="la-person-playful__fx-limb-leg-a">
          <path className="la-person-playful__fx-limb-s" d="M12 14L14.6 17" />
          <path className="la-person-playful__fx-limb-leg-a2" d="M14.6 17L15 21" />
        </g>
        <g className="la-person-playful__fx-limb-leg-b">
          <path className="la-person-playful__fx-limb-s" d="M12 14L9.4 17" />
          <path className="la-person-playful__fx-limb-leg-b2" d="M9.4 17L9 21" />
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
