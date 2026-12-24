import type { SVGProps } from 'react'

export interface PersonWalkingPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Walkies: the figure strolls along with a little dog trotting ahead on the leash; then the dog has seen something and is off, legs whirring, and it is
// the dog that walks the person: leash taut, leaning right back on the heels, arm flying up. Then it is let go and the figure steps back into its stride.
// Lucide joins the torso with one leg and both arms with each other, so stand-in limbs take over, computed so that the feet keep to the ground; the
// leash runs from the computed hand to the collar.
const css = `
.la-person-walking-playful .la-person-walking-playful__fx-limb, .la-person-walking-playful .la-person-walking-playful__fx-dog-leg-a, .la-person-walking-playful .la-person-walking-playful__fx-dog-leg-b, .la-person-walking-playful .la-person-walking-playful__fx-leash { opacity: 0; }
.la-person-walking-playful .la-person-walking-playful__fx-dog { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-person-walking-playful .la-person-walking-playful__fx-dog-tail { transform-box: view-box; transform-origin: -3.6px -3.8px; opacity: 0; }
.la-person-walking-playful .la-person-walking-playful__fx-limb-arm-a { transform-box: view-box; transform-origin: 12.4px 8px; }
.la-person-walking-playful .la-person-walking-playful__fx-limb-arm-a2 { transform-box: view-box; transform-origin: 16.125px 10.892px; }
.la-person-walking-playful .la-person-walking-playful__fx-limb-arm-b { transform-box: view-box; transform-origin: 12.4px 8px; }
.la-person-walking-playful .la-person-walking-playful__fx-limb-arm-b2 { transform-box: view-box; transform-origin: 8.771px 9.295px; }
.la-person-walking-playful .la-person-walking-playful__fx-limb-leg-a { transform-box: view-box; transform-origin: 11.494px 13.414px; }
.la-person-walking-playful .la-person-walking-playful__fx-limb-leg-a2 { transform-box: view-box; transform-origin: 14.938px 16.407px; }
.la-person-walking-playful .la-person-walking-playful__fx-limb-leg-b { transform-box: view-box; transform-origin: 11.494px 13.414px; }
.la-person-walking-playful .la-person-walking-playful__fx-limb-leg-b2 { transform-box: view-box; transform-origin: 8.909px 18.93px; }
.la-person-walking-playful .la-person-walking-playful__fx-limb-torso { transform-box: view-box; transform-origin: 13px 8px; }
.la-person-walking-playful .la-person-walking-playful__fx-dog-leg-a, .la-person-walking-playful .la-person-walking-playful__fx-dog-leg-b { transform-box: view-box; transform-origin: -2.4px -2.8px; }
.la-person-walking-playful .la-person-walking-playful__fx-dog-front { transform-box: view-box; transform-origin: 1.3px -2.8px; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-limb, .la-person-walking-playful.la-on .la-person-walking-playful__fx-limb { animation: la-person-walking-playful-limb 1.55s both; }
.la-person-walking-playful:hover .la-person-walking-playful__joined, .la-person-walking-playful.la-on .la-person-walking-playful__joined { animation: la-person-walking-playful-joined 1.55s both; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-limb-arm-a, .la-person-walking-playful.la-on .la-person-walking-playful__fx-limb-arm-a { animation: la-person-walking-playful-arm-a 1.55s linear both; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-limb-arm-b, .la-person-walking-playful.la-on .la-person-walking-playful__fx-limb-arm-b { animation: la-person-walking-playful-arm-b 1.55s linear both; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-limb-leg-a, .la-person-walking-playful.la-on .la-person-walking-playful__fx-limb-leg-a { animation: la-person-walking-playful-leg-a 1.55s linear both; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-limb-leg-b, .la-person-walking-playful.la-on .la-person-walking-playful__fx-limb-leg-b { animation: la-person-walking-playful-leg-b 1.55s linear both; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-limb-torso, .la-person-walking-playful.la-on .la-person-walking-playful__fx-limb-torso { animation: la-person-walking-playful-torso 1.55s linear both; }
.la-person-walking-playful:hover .la-person-walking-playful__head, .la-person-walking-playful.la-on .la-person-walking-playful__head { animation: la-person-walking-playful-head 1.55s linear both; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-dog, .la-person-walking-playful.la-on .la-person-walking-playful__fx-dog { animation: la-person-walking-playful-dog 1.55s both; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-dog-leg-a, .la-person-walking-playful.la-on .la-person-walking-playful__fx-dog-leg-a { animation: la-person-walking-playful-dog-leg-a 0.1s 0.13s 11 both; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-dog-leg-b, .la-person-walking-playful.la-on .la-person-walking-playful__fx-dog-leg-b { animation: la-person-walking-playful-dog-leg-b 0.1s 0.13s 11 both; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-dog-tail, .la-person-walking-playful.la-on .la-person-walking-playful__fx-dog-tail { animation: la-person-walking-playful-dog-tail 1.55s both; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-leash, .la-person-walking-playful.la-on .la-person-walking-playful__fx-leash { animation: la-person-walking-playful-leash 1.55s both; }
.la-person-walking-playful .la-person-walking-playful__fx-leash-t { opacity: 0; transform-box: view-box; transform-origin: 19.4px 16.4px; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-leash-s, .la-person-walking-playful.la-on .la-person-walking-playful__fx-leash-s { animation: la-person-walking-playful-leash-s 1.55s both; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-limb-arm-a2, .la-person-walking-playful.la-on .la-person-walking-playful__fx-limb-arm-a2 { animation: la-person-walking-playful-arm-a2 1.55s linear both; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-limb-arm-b2, .la-person-walking-playful.la-on .la-person-walking-playful__fx-limb-arm-b2 { animation: la-person-walking-playful-arm-b2 1.55s linear both; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-limb-leg-a2, .la-person-walking-playful.la-on .la-person-walking-playful__fx-limb-leg-a2 { animation: la-person-walking-playful-leg-a2 1.55s linear both; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-limb-leg-b2, .la-person-walking-playful.la-on .la-person-walking-playful__fx-limb-leg-b2 { animation: la-person-walking-playful-leg-b2 1.55s linear both; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-leash-t, .la-person-walking-playful.la-on .la-person-walking-playful__fx-leash-t { animation: la-person-walking-playful-leash-t 1.55s linear both; }
@keyframes la-person-walking-playful-limb {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .07% { opacity: 1; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; }
}
@keyframes la-person-walking-playful-joined {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  .07% { opacity: 0; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 1; }
}
@keyframes la-person-walking-playful-arm-a {
  0% { transform: none; }
  14.19% { transform: translate(-4px, -.2px) rotate(7.6deg); }
  41.29% { transform: translate(-4.3px, -.2px) rotate(7.6deg); }
  43.87% { transform: translate(-7px, 1.1px) rotate(-12deg); }
  49.03% { transform: translate(-7.4px, 1.4px) rotate(-12.9deg); }
  76.13% { transform: translate(-5.4px, 1px) rotate(-12.9deg); }
  86.45% { transform: translate(-1px, .1px) rotate(-3.2deg); animation-timing-function: cubic-bezier(.2, 0, .2, 1); }
  98% { transform: none; }
}
@keyframes la-person-walking-playful-arm-a2 {
  0% { transform: none; }
  14.19% { transform: rotate(-33deg); }
  41.29% { transform: rotate(-33deg); }
  43.87% { transform: rotate(3.2deg); }
  76.13% { transform: rotate(3.2deg); animation-timing-function: cubic-bezier(.2, 0, .2, 1); }
  98% { transform: none; }
}
@keyframes la-person-walking-playful-arm-b {
  0% { transform: none; }
  5.16% { transform: translate(-1.1px, -.5px) rotate(-5.1deg); }
  10.32% { transform: translate(-3.3px, -.4px) rotate(-66.4deg); }
  13.74% { transform: translate(-3.9px, -.2px) rotate(-85.7deg); }
  17.23% { transform: translate(-4.2px, -.4px) rotate(-68.4deg); }
  21.94% { transform: translate(-4.3px, -.6px) rotate(-24.6deg); }
  25.81% { transform: translate(-4.3px, -.2px) rotate(-9.5deg); }
  28.39% { transform: translate(-4.3px, -.2px) rotate(-9.2deg); }
  33.55% { transform: translate(-4.3px, -.6px) rotate(-29.3deg); }
  37.87% { transform: translate(-4.3px, -.4px) rotate(-70.5deg); }
  41.29% { transform: translate(-4.3px, -.2px) rotate(-87deg); }
  43.87% { transform: translate(-7px, 1.1px) rotate(-46.8deg); }
  46.45% { transform: translate(-7.4px, 1.3px) rotate(1.5deg); }
  49.03% { transform: translate(-7.4px, 1.4px) rotate(43.2deg); }
  76.13% { transform: translate(-5.4px, 1px) rotate(41.4deg); }
  86.45% { transform: translate(-1px, .1px) rotate(8.9deg); animation-timing-function: cubic-bezier(.2, 0, .2, 1); }
  98% { transform: none; }
}
@keyframes la-person-walking-playful-arm-b2 {
  0% { transform: none; }
  5.16% { transform: rotate(-55.4deg); }
  10.32% { transform: rotate(-41.8deg); }
  13.74% { transform: rotate(-19.4deg); }
  17.23% { transform: rotate(-36.6deg); }
  21.94% { transform: rotate(-53.6deg); }
  25.81% { transform: rotate(-36.1deg); }
  28.39% { transform: rotate(-32.9deg); }
  33.55% { transform: rotate(-54.7deg); }
  37.87% { transform: rotate(-36.1deg); }
  41.29% { transform: rotate(-16.3deg); }
  43.87% { transform: rotate(-68.8deg); }
  46.45% { transform: rotate(-95.4deg); }
  49.03% { transform: rotate(-79deg); }
  76.13% { transform: rotate(-76.7deg); }
  86.45% { transform: rotate(-16.8deg); animation-timing-function: cubic-bezier(.2, 0, .2, 1); }
  98% { transform: none; }
}
@keyframes la-person-walking-playful-leg-a {
  0% { transform: none; }
  3.87% { transform: translate(-.9px, 0px) rotate(-5.8deg); }
  9.03% { transform: translate(-2px, 0px) rotate(20.9deg); }
  14.19% { transform: translate(-3.1px, 0px) rotate(13.6deg); }
  17.23% { transform: translate(-3.2px, 0px) rotate(22.3deg); }
  21.94% { transform: translate(-3.2px, 0px) rotate(-14.6deg); }
  25.81% { transform: translate(-3.3px, 0px) rotate(-19deg); }
  27.1% { transform: translate(-3.3px, 0px) rotate(3.8deg); }
  41.29% { transform: translate(-3.4px, 0px) rotate(9.8deg); }
  42.58% { transform: translate(-3.9px, .6px) rotate(30.1deg); }
  43.87% { transform: translate(-4.3px, 1.2px) rotate(2.4deg); }
  45.16% { transform: translate(-4.3px, 1.2px) rotate(-18deg); }
  47.74% { transform: translate(-4.4px, 1.3px) rotate(-25.7deg); }
  49.03% { transform: translate(-4.4px, 1.4px) rotate(-26.5deg); }
  73.55% { transform: translate(-3px, 1.1px) rotate(-22.5deg); }
  76.13% { transform: translate(-2.9px, 1.1px) rotate(-26.2deg); }
  82.58% { transform: translate(-1.4px, .6px) rotate(-29.9deg); }
  86.45% { transform: translate(-.5px, .2px) rotate(-16.7deg); }
  90.32% { transform: translate(-.4px, .2px) rotate(-6.6deg); animation-timing-function: cubic-bezier(.2, 0, .2, 1); }
  98% { transform: none; }
}
@keyframes la-person-walking-playful-leg-a2 {
  0% { transform: none; }
  3.87% { transform: rotate(40.2deg); }
  9.03% { transform: rotate(48.8deg); }
  13.74% { transform: rotate(50deg); }
  17.23% { transform: rotate(68.9deg); }
  21.94% { transform: rotate(83.4deg); }
  25.81% { transform: rotate(50.4deg); }
  27.1% { transform: rotate(-19.9deg); }
  41.29% { transform: rotate(50.4deg); }
  42.58% { transform: rotate(52.2deg); }
  43.87% { transform: rotate(63.8deg); }
  45.16% { transform: rotate(67.5deg); }
  47.74% { transform: rotate(58.3deg); }
  76.13% { transform: rotate(51.7deg); }
  82.58% { transform: rotate(52.4deg); }
  86.45% { transform: rotate(33deg); }
  90.32% { transform: rotate(8.7deg); animation-timing-function: cubic-bezier(.2, 0, .2, 1); }
  98% { transform: none; }
}
@keyframes la-person-walking-playful-leg-b {
  0% { transform: none; }
  3.42% { transform: translate(-.8px, 0px) rotate(-26.6deg); }
  6.45% { transform: translate(-1.4px, 0px) rotate(-54.4deg); }
  11.61% { transform: translate(-2.6px, 0px) rotate(-81.3deg); }
  14.19% { transform: translate(-3.1px, 0px) rotate(-67.9deg); }
  27.55% { transform: translate(-3.3px, 0px) rotate(-50.5deg); }
  30.97% { transform: translate(-3.3px, 0px) rotate(-34.1deg); }
  34.84% { transform: translate(-3.4px, 0px) rotate(-61deg); }
  40% { transform: translate(-3.4px, 0px) rotate(-71.7deg); }
  41.29% { transform: translate(-3.4px, 0px) rotate(-76.8deg); }
  43.87% { transform: translate(-4.3px, 1.2px) rotate(-87.1deg); }
  47.74% { transform: translate(-4.4px, 1.3px) rotate(-69.3deg); }
  73.55% { transform: translate(-3px, 1.1px) rotate(-68.7deg); }
  76.13% { transform: translate(-2.9px, 1.1px) rotate(-64deg); }
  85.16% { transform: translate(-.8px, .4px) rotate(-31.1deg); }
  86.45% { transform: translate(-.5px, .2px) rotate(-24deg); }
  90.32% { transform: translate(-.4px, .2px) rotate(-9deg); animation-timing-function: cubic-bezier(.2, 0, .2, 1); }
  98% { transform: none; }
}
@keyframes la-person-walking-playful-leg-b2 {
  0% { transform: none; }
  3.42% { transform: rotate(62.8deg); }
  6.45% { transform: rotate(82.7deg); }
  11.61% { transform: rotate(53.1deg); }
  13.74% { transform: rotate(-24.6deg); }
  14.19% { transform: rotate(-24.6deg); }
  30.97% { transform: rotate(68.7deg); }
  34.84% { transform: rotate(82.7deg); }
  40% { transform: rotate(-24.3deg); }
  41.29% { transform: rotate(5.8deg); }
  43.87% { transform: rotate(48.7deg); }
  47.74% { transform: rotate(72.4deg); }
  49.03% { transform: rotate(73deg); }
  73.55% { transform: rotate(67.9deg); }
  76.13% { transform: rotate(69.3deg); }
  85.16% { transform: rotate(64.9deg); }
  86.45% { transform: rotate(49.8deg); }
  90.32% { transform: rotate(20.8deg); animation-timing-function: cubic-bezier(.2, 0, .2, 1); }
  98% { transform: none; }
}
@keyframes la-person-walking-playful-torso {
  0% { transform: none; }
  14.19% { transform: translate(-4px, -.2px) rotate(-9deg); }
  41.29% { transform: translate(-4.3px, -.2px) rotate(-9deg); }
  43.87% { transform: translate(-7px, 1.1px) rotate(-28deg); }
  49.03% { transform: translate(-7.4px, 1.4px) rotate(-31deg); }
  76.13% { transform: translate(-5.4px, 1px) rotate(-26deg); }
  86.45% { transform: translate(-1px, .1px) rotate(-5deg); animation-timing-function: cubic-bezier(.2, 0, .2, 1); }
  98% { transform: none; }
}
@keyframes la-person-walking-playful-head {
  0% { transform: none; }
  13.74% { transform: translate(-4.6px, -.3px); }
  41.29% { transform: translate(-4.9px, -.3px); }
  42.58% { transform: translate(-7.7px, .6px); }
  43.87% { transform: translate(-9px, 1.1px); }
  49.03% { transform: translate(-9.6px, 1.4px); }
  74.84% { transform: translate(-7.6px, 1.1px); }
  86.45% { transform: translate(-1.3px, .1px); animation-timing-function: cubic-bezier(.2, 0, .2, 1); }
  98% { transform: none; }
}
@keyframes la-person-walking-playful-dog {
  0% { opacity: 0; transform: translate(18.4px, 21.9px) scale(.2); animation-timing-function: steps(1, end); }
  9.68% { opacity: 1; transform: translate(18.4px, 21.9px) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.71%, 41.29% { opacity: 1; transform: translate(18.4px, 21.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.03%, 72.9% { opacity: 1; transform: translate(18.8px, 21.9px) rotate(-8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: translate(18.4px, 21.9px) scale(.2); animation-timing-function: steps(1, end); }
  80.06%, 100% { opacity: 0; transform: none; }
}
@keyframes la-person-walking-playful-dog-leg-a {
  0% { opacity: 1; transform: rotate(-30deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { opacity: 1; transform: rotate(30deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { opacity: 1; transform: rotate(-30deg); }
}
@keyframes la-person-walking-playful-dog-leg-b {
  0% { opacity: 1; transform: rotate(30deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { opacity: 1; transform: rotate(-30deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { opacity: 1; transform: rotate(30deg); }
}
@keyframes la-person-walking-playful-dog-tail {
  0%, 16.77% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.26% { opacity: 1; transform: rotate(26deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.74% { opacity: 1; transform: rotate(-12deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.23% { opacity: 1; transform: rotate(26deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.71% { opacity: 1; transform: rotate(-12deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.29% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.03%, 100% { opacity: 1; transform: rotate(-34deg); }
}
@keyframes la-person-walking-playful-leash {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15.48% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-person-walking-playful-leash-s {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  42%, 100% { opacity: 0; }
}
@keyframes la-person-walking-playful-leash-t {
  0% { opacity: 0; transform: none; stroke-dasharray: 8.6 20; animation-timing-function: steps(1, end); }
  42% { opacity: 1; transform: none; stroke-dasharray: 8.6 20; }
  49.03% { opacity: 1; transform: none; stroke-dasharray: 8.9 20; }
  70% { opacity: 1; transform: rotate(8deg); stroke-dasharray: 8 20; }
  79%, 100% { opacity: 1; transform: translate(-1px, 3.5px) rotate(10deg); stroke-dasharray: .01 20; }
}
@media (prefers-reduced-motion: reduce) { .la-person-walking-playful .la-person-walking-playful__fx-limb, .la-person-walking-playful .la-person-walking-playful__joined, .la-person-walking-playful .la-person-walking-playful__fx-limb-arm-a, .la-person-walking-playful .la-person-walking-playful__fx-limb-arm-b, .la-person-walking-playful .la-person-walking-playful__fx-limb-leg-a, .la-person-walking-playful .la-person-walking-playful__fx-limb-leg-b, .la-person-walking-playful .la-person-walking-playful__fx-limb-torso, .la-person-walking-playful .la-person-walking-playful__head, .la-person-walking-playful .la-person-walking-playful__fx-dog, .la-person-walking-playful .la-person-walking-playful__fx-dog-leg-a, .la-person-walking-playful .la-person-walking-playful__fx-dog-leg-b, .la-person-walking-playful .la-person-walking-playful__fx-dog-tail, .la-person-walking-playful .la-person-walking-playful__fx-leash, .la-person-walking-playful .la-person-walking-playful__fx-leash-s, .la-person-walking-playful .la-person-walking-playful__fx-limb-arm-a2, .la-person-walking-playful .la-person-walking-playful__fx-limb-arm-b2, .la-person-walking-playful .la-person-walking-playful__fx-limb-leg-a2, .la-person-walking-playful .la-person-walking-playful__fx-limb-leg-b2, .la-person-walking-playful .la-person-walking-playful__fx-leash-t { animation: none !important; } }
`

export function PersonWalkingPlayfulIcon({ size = 24, animate, className, ...props }: PersonWalkingPlayfulIconProps) {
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
      className={`la-person-walking-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-person-walking-playful__joined">
        <path d="m17 21-1.774-4.119a2 2 0 0 0-.694-.85l-2.275-1.584a2 2 0 0 1-.74-2.317L13 8" />
        <path d="m6 21 2.429-1.62a2 2 0 0 0 .788-1.031l.442-1.325" />
        <path d="m7 12 1.16-2.32a2 2 0 0 1 1.046-.962l1.436-.575A2 2 0 0 1 11.385 8h2.174a2 2 0 0 1 1.897 1.367l.282.847a2 2 0 0 0 1.003 1.156L18 12" />
      </g>
      <circle className="la-person-walking-playful__head" cx="14" cy="4" r="1" fill="currentColor" />
      <g className="la-person-walking-playful__fx-limb">
        <g className="la-person-walking-playful__fx-limb-arm-a">
          <path className="la-person-walking-playful__fx-limb-s" d="M12.4 8L13.559 8A2 2 0 0 1 15.456 9.367L15.738 10.214A2 2 0 0 0 16.125 10.892" />
          <path className="la-person-walking-playful__fx-limb-arm-a2" d="M18 12L16.741 11.37A2 2 0 0 1 16.125 10.892" />
        </g>
        <g className="la-person-walking-playful__fx-limb-arm-b">
          <path className="la-person-walking-playful__fx-limb-s" d="M12.4 8L11.385 8A2 2 0 0 0 10.642 8.143L9.206 8.718A2 2 0 0 0 8.771 9.295" />
          <path className="la-person-walking-playful__fx-limb-arm-b2" d="M7 12L8.16 9.68A2 2 0 0 1 8.771 9.295" />
        </g>
        <g className="la-person-walking-playful__fx-limb-leg-a">
          <path className="la-person-walking-playful__fx-limb-s" d="M14.938 16.407A2 2 0 0 0 14.532 16.031L12.257 14.447A2 2 0 0 1 11.494 13.414" />
          <path className="la-person-walking-playful__fx-limb-leg-a2" d="M17 21L15.226 16.881A2 2 0 0 0 14.938 16.407" />
        </g>
        <g className="la-person-walking-playful__fx-limb-leg-b">
          <path className="la-person-walking-playful__fx-limb-s" d="M8.909 18.93A2 2 0 0 0 9.217 18.349L9.659 17.024" />
          <path className="la-person-walking-playful__fx-limb-leg-b2" d="M6 21L8.429 19.38A2 2 0 0 0 8.909 18.93" />
        </g>
        <path className="la-person-walking-playful__fx-limb-torso" d="M11.494 13.414A2 2 0 0 1 11.517 12.13L13 8" />
      </g>
      <g className="la-person-walking-playful__fx-leash">
        <path className="la-person-walking-playful__fx-leash-s" strokeWidth={1} d="M13.8 11.4Q16.9 16.8 20 17.4" />
        <path className="la-person-walking-playful__fx-leash-t" strokeWidth={1} d="M19.4 16.4 11.65 12" />
      </g>
      <g className="la-person-walking-playful__fx-dog">
        <path className="la-person-walking-playful__fx-dog-body" strokeWidth={2.6} d="M-2.6-3.3H1.1" />
        <path className="la-person-walking-playful__fx-dog-face" strokeWidth={1.9} d="M2.3-5.1H4.1" />
        <path className="la-person-walking-playful__fx-dog-ear" strokeWidth={1.3} d="M1.9-6.7 1.9-5" />
        <path className="la-person-walking-playful__fx-dog-tail" strokeWidth={1.2} d="M-3.6-3.8-4.6-5.9" />
        <path className="la-person-walking-playful__fx-dog-leg-a" strokeWidth={1.3} d="M-2.4-2.8v2.3" />
        <path className="la-person-walking-playful__fx-dog-leg-a la-person-walking-playful__fx-dog-front" strokeWidth={1.3} d="M1.3-2.8v2.3" />
        <path className="la-person-walking-playful__fx-dog-leg-b" strokeWidth={1.3} d="M-2.4-2.8v2.3" />
        <path className="la-person-walking-playful__fx-dog-leg-b la-person-walking-playful__fx-dog-front" strokeWidth={1.3} d="M1.3-2.8v2.3" />
      </g>
    </svg>
  )
}

export default PersonWalkingPlayfulIcon
