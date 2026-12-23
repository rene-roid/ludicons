import type { SVGProps } from 'react'

export interface PersonRunningIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Runs: two full strides on the spot. The front leg drives down and back, kicks up behind, and whips through with the
// knee high while the bent arms pump against it; the body springs up off every push.
// Lucide joins the torso with one leg and both arms with each other, so while they move they are swapped for exact
// stand-ins split at the shoulder, elbows, hip and knees (the back leg, drawn as a stub, grows up to the hip); the
// originals come back on the last frame. Poses are computed so the standing foot always stays on the ground.
const css = `
.la-person-running .la-person-running__fx-limb { opacity: 0; }
.la-person-running .la-person-running__leg-a { transform-box: view-box; transform-origin: 10.494px 13.414px; }
.la-person-running .la-person-running__shin-a { transform-box: view-box; transform-origin: 13.773px 16.476px; }
.la-person-running .la-person-running__leg-b { transform-box: view-box; transform-origin: 10.494px 13.414px; }
.la-person-running .la-person-running__shin-b { transform-box: view-box; transform-origin: 7.348px 18.735px; }
.la-person-running .la-person-running__arm-a { transform-box: view-box; transform-origin: 12px 8px; }
.la-person-running .la-person-running__hand-a { transform-box: view-box; transform-origin: 16.353px 10.88px; }
.la-person-running .la-person-running__arm-b { transform-box: view-box; transform-origin: 12px 8px; }
.la-person-running .la-person-running__hand-b { transform-box: view-box; transform-origin: 8.784px 8.172px; }
.la-person-running .la-person-running__fx-thigh { opacity: 0; }
.la-person-running:hover .la-person-running__fx-limb, .la-person-running.la-on .la-person-running__fx-limb { animation: la-person-running-show 1.1s both; }
.la-person-running:hover .la-person-running__joined, .la-person-running.la-on .la-person-running__joined { animation: la-person-running-hide 1.1s both; }
.la-person-running:hover .la-person-running__body, .la-person-running.la-on .la-person-running__body { animation: la-person-running-body 1.1s linear both; }
.la-person-running:hover .la-person-running__leg-a, .la-person-running.la-on .la-person-running__leg-a { animation: la-person-running-leg-a 1.1s linear both; }
.la-person-running:hover .la-person-running__shin-a, .la-person-running.la-on .la-person-running__shin-a { animation: la-person-running-shin-a 1.1s linear both; }
.la-person-running:hover .la-person-running__leg-b, .la-person-running.la-on .la-person-running__leg-b { animation: la-person-running-leg-b 1.1s linear both; }
.la-person-running:hover .la-person-running__shin-b, .la-person-running.la-on .la-person-running__shin-b { animation: la-person-running-shin-b 1.1s linear both; }
.la-person-running:hover .la-person-running__arm-a, .la-person-running.la-on .la-person-running__arm-a { animation: la-person-running-arm-a 1.1s linear both; }
.la-person-running:hover .la-person-running__hand-a, .la-person-running.la-on .la-person-running__hand-a { animation: la-person-running-hand-a 1.1s linear both; }
.la-person-running:hover .la-person-running__arm-b, .la-person-running.la-on .la-person-running__arm-b { animation: la-person-running-arm-b 1.1s linear both; }
.la-person-running:hover .la-person-running__hand-b, .la-person-running.la-on .la-person-running__hand-b { animation: la-person-running-hand-b 1.1s linear both; }
.la-person-running:hover .la-person-running__fx-thigh, .la-person-running.la-on .la-person-running__fx-thigh { animation: la-person-running-thigh 1.1s linear both; }
@keyframes la-person-running-show { 0% { opacity: 0; animation-timing-function: steps(1, end); } .5% { opacity: 1; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 0; } }
@keyframes la-person-running-hide { 0% { opacity: 1; animation-timing-function: steps(1, end); } .5% { opacity: 0; animation-timing-function: steps(1, end); } 99.5%, 100% { opacity: 1; } }
@keyframes la-person-running-body {
  0% { transform: none; }
  10.938% { transform: translate(0px, -1.01px); }
  14.063% { transform: translate(0px, -1.15px); }
  17.188% { transform: translate(0px, -1.12px); }
  18.75% { transform: translate(0px, -.96px); }
  20.313% { transform: translate(0px, -.66px); }
  23.438% { transform: translate(0px, .25px); }
  25% { transform: translate(0px, .85px); }
  26.563% { transform: translate(0px, .87px); }
  35.938% { transform: translate(0px, -1.28px); }
  39.063% { transform: translate(0px, -1.7px); }
  40.625% { transform: translate(0px, -1.71px); }
  42.188% { transform: translate(0px, -1.43px); }
  43.75% { transform: translate(0px, -.88px); }
  45.313% { transform: translate(0px, -.27px); }
  46.875% { transform: translate(0px, .55px); }
  54.688% { transform: translate(0px, -.9px); }
  57.813% { transform: translate(0px, -1.17px); }
  59.375% { transform: translate(0px, -1.11px); }
  60.938% { transform: translate(0px, -.79px); }
  65.625% { transform: translate(0px, 1.05px); }
  68.75% { transform: translate(0px, .23px); }
  75% { transform: translate(0px, -1.1px); }
  78.125% { transform: translate(0px, -1.55px); }
  81.25% { transform: translate(0px, -1.73px); }
  82.813% { transform: translate(0px, -1.7px); }
  85.938% { transform: translate(0px, -1.27px); }
  90.625% { transform: translate(0px, -.26px); }
  93.75% { transform: translate(0px, .59px); }
  100% { transform: none; }
}
@keyframes la-person-running-leg-a {
  0% { transform: none; }
  6.25% { transform: rotate(11.8deg); }
  9.375% { transform: rotate(19.2deg); }
  14.063% { transform: rotate(32deg); }
  17.188% { transform: rotate(43.6deg); }
  21.875% { transform: rotate(64.3deg); }
  23.438% { transform: rotate(68.7deg); }
  26.563% { transform: rotate(74.3deg); }
  29.688% { transform: rotate(77.4deg); }
  31.25% { transform: rotate(76.3deg); }
  32.813% { transform: rotate(69.6deg); }
  34.375% { transform: rotate(58.8deg); }
  39.063% { transform: rotate(21.1deg); }
  40.625% { transform: rotate(6deg); }
  42.188% { transform: rotate(-7.6deg); }
  43.75% { transform: rotate(-14.8deg); }
  45.313% { transform: rotate(-14deg); }
  46.875% { transform: rotate(-10.4deg); }
  51.563% { transform: rotate(5.6deg); }
  53.125% { transform: rotate(12.1deg); }
  57.813% { transform: rotate(34.7deg); }
  60.938% { transform: rotate(55.3deg); }
  62.5% { transform: rotate(64.4deg); }
  64.063% { transform: rotate(69.7deg); }
  65.625% { transform: rotate(73.1deg); }
  68.75% { transform: rotate(77.3deg); }
  70.313% { transform: rotate(77.1deg); }
  71.875% { transform: rotate(72.2deg); }
  73.438% { transform: rotate(63.6deg); }
  76.563% { transform: rotate(42.7deg); }
  79.688% { transform: rotate(24.7deg); }
  82.813% { transform: rotate(4.5deg); }
  84.375% { transform: rotate(-4.4deg); }
  85.938% { transform: rotate(-11deg); }
  87.5% { transform: rotate(-14.6deg); }
  90.625% { transform: rotate(-14deg); }
  93.75% { transform: rotate(-10.2deg); }
  100% { transform: none; }
}
@keyframes la-person-running-shin-a {
  0% { transform: none; }
  4.688% { transform: rotate(-6.2deg); }
  14.063% { transform: rotate(-15.7deg); }
  18.75% { transform: rotate(-21.8deg); }
  20.313% { transform: rotate(-23deg); }
  21.875% { transform: rotate(-22.8deg); }
  23.438% { transform: rotate(-20.4deg); }
  25% { transform: rotate(-14.8deg); }
  28.125% { transform: rotate(1.9deg); }
  29.688% { transform: rotate(9deg); }
  31.25% { transform: rotate(14.5deg); }
  32.813% { transform: rotate(24.8deg); }
  37.5% { transform: rotate(67.4deg); }
  39.063% { transform: rotate(74.3deg); }
  40.625% { transform: rotate(70.7deg); }
  42.188% { transform: rotate(60.4deg); }
  45.313% { transform: rotate(35.6deg); }
  48.438% { transform: rotate(8.4deg); }
  50% { transform: rotate(0deg); }
  53.125% { transform: rotate(-8.1deg); }
  60.938% { transform: rotate(-22.7deg); }
  62.5% { transform: rotate(-22.8deg); }
  64.063% { transform: rotate(-19deg); }
  68.75% { transform: rotate(7.4deg); }
  70.313% { transform: rotate(12.7deg); }
  71.875% { transform: rotate(21.1deg); }
  76.563% { transform: rotate(57.4deg); }
  78.125% { transform: rotate(67.6deg); }
  79.688% { transform: rotate(73.7deg); }
  81.25% { transform: rotate(73.9deg); }
  82.813% { transform: rotate(69.9deg); }
  95.313% { transform: rotate(14deg); }
  98.438% { transform: rotate(3.3deg); }
  100% { transform: none; }
}
@keyframes la-person-running-leg-b {
  0% { transform: none; }
  1.563% { transform: rotate(-1.1deg); }
  3.125% { transform: rotate(-4.1deg); }
  6.25% { transform: rotate(-14.8deg); }
  14.063% { transform: rotate(-51.1deg); }
  18.75% { transform: rotate(-79.3deg); }
  20.313% { transform: rotate(-87.4deg); }
  21.875% { transform: rotate(-92.1deg); }
  23.438% { transform: rotate(-92.3deg); }
  26.563% { transform: rotate(-87.4deg); }
  32.813% { transform: rotate(-69.6deg); }
  35.938% { transform: rotate(-57.1deg); }
  39.063% { transform: rotate(-42.5deg); }
  42.188% { transform: rotate(-21.8deg); }
  43.75% { transform: rotate(-12.5deg); }
  45.313% { transform: rotate(-7.3deg); }
  48.438% { transform: rotate(-1deg); }
  50% { transform: rotate(0deg); }
  51.563% { transform: rotate(-4.4deg); }
  53.125% { transform: rotate(-15.3deg); }
  56.25% { transform: rotate(-43deg); }
  57.813% { transform: rotate(-55.8deg); }
  59.375% { transform: rotate(-71.1deg); }
  60.938% { transform: rotate(-84.7deg); }
  62.5% { transform: rotate(-92.1deg); }
  64.063% { transform: rotate(-91.9deg); }
  65.625% { transform: rotate(-89deg); }
  71.875% { transform: rotate(-71.3deg); }
  79.688% { transform: rotate(-44.5deg); }
  85.938% { transform: rotate(-18.4deg); }
  87.5% { transform: rotate(-13.2deg); }
  89.063% { transform: rotate(-9.5deg); }
  93.75% { transform: rotate(-3.5deg); }
  96.875% { transform: rotate(-.9deg); }
  100% { transform: none; }
}
@keyframes la-person-running-shin-b {
  0% { transform: none; }
  1.563% { transform: rotate(3.3deg); }
  3.125% { transform: rotate(8.5deg); }
  4.688% { transform: rotate(15.2deg); }
  12.5% { transform: rotate(56.6deg); }
  14.063% { transform: rotate(62.2deg); }
  15.625% { transform: rotate(63.5deg); }
  17.188% { transform: rotate(60.8deg); }
  18.75% { transform: rotate(55deg); }
  20.313% { transform: rotate(47deg); }
  23.438% { transform: rotate(30deg); }
  28.125% { transform: rotate(-1.1deg); }
  29.688% { transform: rotate(-8.9deg); }
  32.813% { transform: rotate(-16.7deg); }
  42.188% { transform: rotate(-33.6deg); }
  43.75% { transform: rotate(-33.5deg); }
  45.313% { transform: rotate(-28.6deg); }
  48.438% { transform: rotate(-7.8deg); }
  51.563% { transform: rotate(8.9deg); }
  53.125% { transform: rotate(23.7deg); }
  54.688% { transform: rotate(40.4deg); }
  56.25% { transform: rotate(55.5deg); }
  57.813% { transform: rotate(63.5deg); }
  59.375% { transform: rotate(60.1deg); }
  60.938% { transform: rotate(50.1deg); }
  64.063% { transform: rotate(27deg); }
  67.188% { transform: rotate(2.1deg); }
  68.75% { transform: rotate(-7.2deg); }
  70.313% { transform: rotate(-12.3deg); }
  71.875% { transform: rotate(-15.7deg); }
  75% { transform: rotate(-20.9deg); }
  84.375% { transform: rotate(-33.1deg); }
  87.5% { transform: rotate(-33.6deg); }
  89.063% { transform: rotate(-31.9deg); }
  90.625% { transform: rotate(-28.5deg); }
  96.875% { transform: rotate(-7.5deg); }
  100% { transform: none; }
}
@keyframes la-person-running-arm-a {
  0% { transform: none; }
  1.563% { transform: rotate(.9deg); }
  3.125% { transform: rotate(3.5deg); }
  4.688% { transform: rotate(7.6deg); }
  6.25% { transform: rotate(13deg); }
  9.375% { transform: rotate(27deg); }
  15.625% { transform: rotate(62deg); }
  18.75% { transform: rotate(78.4deg); }
  20.313% { transform: rotate(88deg); }
  25% { transform: rotate(121.2deg); }
  26.563% { transform: rotate(131.2deg); }
  28.125% { transform: rotate(138.9deg); }
  29.688% { transform: rotate(143.1deg); }
  31.25% { transform: rotate(142.4deg); }
  32.813% { transform: rotate(136.6deg); }
  34.375% { transform: rotate(126.6deg); }
  35.938% { transform: rotate(113.7deg); }
  39.063% { transform: rotate(84.3deg); }
  42.188% { transform: rotate(58.1deg); }
  45.313% { transform: rotate(27.2deg); }
  46.875% { transform: rotate(13.5deg); }
  48.438% { transform: rotate(3.7deg); }
  50% { transform: rotate(0deg); }
  51.563% { transform: rotate(3.7deg); }
  53.125% { transform: rotate(13.5deg); }
  54.688% { transform: rotate(27.2deg); }
  57.813% { transform: rotate(58.1deg); }
  60.938% { transform: rotate(84.3deg); }
  64.063% { transform: rotate(113.7deg); }
  65.625% { transform: rotate(126.6deg); }
  67.188% { transform: rotate(136.6deg); }
  68.75% { transform: rotate(142.4deg); }
  70.313% { transform: rotate(143.1deg); }
  71.875% { transform: rotate(138.9deg); }
  73.438% { transform: rotate(131.2deg); }
  75% { transform: rotate(121.2deg); }
  79.688% { transform: rotate(88deg); }
  81.25% { transform: rotate(78.4deg); }
  84.375% { transform: rotate(62deg); }
  90.625% { transform: rotate(27deg); }
  93.75% { transform: rotate(13deg); }
  95.313% { transform: rotate(7.6deg); }
  96.875% { transform: rotate(3.5deg); }
  98.438% { transform: rotate(.9deg); }
  100% { transform: none; }
}
@keyframes la-person-running-hand-a {
  0% { transform: none; }
  3.125% { transform: rotate(-2.8deg); }
  6.25% { transform: rotate(-10.1deg); }
  9.375% { transform: rotate(-20.7deg); }
  15.625% { transform: rotate(-44.7deg); }
  17.188% { transform: rotate(-49.4deg); }
  18.75% { transform: rotate(-51.9deg); }
  20.313% { transform: rotate(-50.7deg); }
  21.875% { transform: rotate(-46.4deg); }
  23.438% { transform: rotate(-39.7deg); }
  26.563% { transform: rotate(-23.2deg); }
  28.125% { transform: rotate(-16deg); }
  29.688% { transform: rotate(-11.9deg); }
  31.25% { transform: rotate(-12.6deg); }
  32.813% { transform: rotate(-18.2deg); }
  37.5% { transform: rotate(-46.3deg); }
  39.063% { transform: rotate(-51.5deg); }
  40.625% { transform: rotate(-50deg); }
  42.188% { transform: rotate(-42.3deg); }
  46.875% { transform: rotate(-10.5deg); }
  48.438% { transform: rotate(-2.9deg); }
  50% { transform: rotate(0deg); }
  51.563% { transform: rotate(-2.9deg); }
  53.125% { transform: rotate(-10.5deg); }
  57.813% { transform: rotate(-42.3deg); }
  59.375% { transform: rotate(-50deg); }
  60.938% { transform: rotate(-51.5deg); }
  62.5% { transform: rotate(-46.3deg); }
  67.188% { transform: rotate(-18.2deg); }
  68.75% { transform: rotate(-12.6deg); }
  70.313% { transform: rotate(-11.9deg); }
  71.875% { transform: rotate(-16deg); }
  73.438% { transform: rotate(-23.2deg); }
  76.563% { transform: rotate(-39.7deg); }
  78.125% { transform: rotate(-46.4deg); }
  79.688% { transform: rotate(-50.7deg); }
  81.25% { transform: rotate(-51.9deg); }
  82.813% { transform: rotate(-49.4deg); }
  84.375% { transform: rotate(-44.7deg); }
  90.625% { transform: rotate(-20.7deg); }
  93.75% { transform: rotate(-10.1deg); }
  96.875% { transform: rotate(-2.8deg); }
  100% { transform: none; }
}
@keyframes la-person-running-arm-b {
  0% { transform: none; }
  1.563% { transform: rotate(-.9deg); }
  3.125% { transform: rotate(-3.5deg); }
  4.688% { transform: rotate(-7.6deg); }
  7.813% { transform: rotate(-19.7deg); }
  10.938% { transform: rotate(-35.6deg); }
  15.625% { transform: rotate(-62.4deg); }
  18.75% { transform: rotate(-78.8deg); }
  20.313% { transform: rotate(-88.4deg); }
  25% { transform: rotate(-121.4deg); }
  26.563% { transform: rotate(-131.3deg); }
  28.125% { transform: rotate(-138.9deg); }
  29.688% { transform: rotate(-143.1deg); }
  31.25% { transform: rotate(-142.4deg); }
  32.813% { transform: rotate(-136.6deg); }
  34.375% { transform: rotate(-126.8deg); }
  35.938% { transform: rotate(-113.9deg); }
  39.063% { transform: rotate(-84.7deg); }
  42.188% { transform: rotate(-58.5deg); }
  45.313% { transform: rotate(-27.4deg); }
  46.875% { transform: rotate(-13.6deg); }
  48.438% { transform: rotate(-3.8deg); }
  50% { transform: rotate(0deg); }
  51.563% { transform: rotate(-3.8deg); }
  53.125% { transform: rotate(-13.6deg); }
  54.688% { transform: rotate(-27.4deg); }
  57.813% { transform: rotate(-58.5deg); }
  60.938% { transform: rotate(-84.7deg); }
  64.063% { transform: rotate(-113.9deg); }
  65.625% { transform: rotate(-126.8deg); }
  67.188% { transform: rotate(-136.6deg); }
  68.75% { transform: rotate(-142.4deg); }
  70.313% { transform: rotate(-143.1deg); }
  71.875% { transform: rotate(-138.9deg); }
  73.438% { transform: rotate(-131.3deg); }
  75% { transform: rotate(-121.4deg); }
  79.688% { transform: rotate(-88.4deg); }
  81.25% { transform: rotate(-78.8deg); }
  84.375% { transform: rotate(-62.4deg); }
  89.063% { transform: rotate(-35.6deg); }
  92.188% { transform: rotate(-19.7deg); }
  95.313% { transform: rotate(-7.6deg); }
  96.875% { transform: rotate(-3.5deg); }
  98.438% { transform: rotate(-.9deg); }
  100% { transform: none; }
}
@keyframes la-person-running-hand-b {
  0% { transform: none; }
  1.563% { transform: rotate(-.9deg); }
  4.688% { transform: rotate(-7.5deg); }
  12.5% { transform: rotate(-34.8deg); }
  14.063% { transform: rotate(-38.7deg); }
  15.625% { transform: rotate(-40.4deg); }
  17.188% { transform: rotate(-39.2deg); }
  18.75% { transform: rotate(-34.9deg); }
  21.875% { transform: rotate(-21.7deg); }
  26.563% { transform: rotate(1.9deg); }
  28.125% { transform: rotate(7.9deg); }
  29.688% { transform: rotate(11.2deg); }
  31.25% { transform: rotate(10.6deg); }
  32.813% { transform: rotate(6.1deg); }
  34.375% { transform: rotate(-1.5deg); }
  39.063% { transform: rotate(-31.3deg); }
  40.625% { transform: rotate(-38.7deg); }
  42.188% { transform: rotate(-39.9deg); }
  43.75% { transform: rotate(-34.1deg); }
  46.875% { transform: rotate(-12.9deg); }
  48.438% { transform: rotate(-3.8deg); }
  50% { transform: rotate(0deg); }
  51.563% { transform: rotate(-3.8deg); }
  53.125% { transform: rotate(-12.9deg); }
  56.25% { transform: rotate(-34.1deg); }
  57.813% { transform: rotate(-39.9deg); }
  59.375% { transform: rotate(-38.7deg); }
  60.938% { transform: rotate(-31.3deg); }
  65.625% { transform: rotate(-1.5deg); }
  67.188% { transform: rotate(6.1deg); }
  68.75% { transform: rotate(10.6deg); }
  70.313% { transform: rotate(11.2deg); }
  71.875% { transform: rotate(7.9deg); }
  73.438% { transform: rotate(1.9deg); }
  78.125% { transform: rotate(-21.7deg); }
  81.25% { transform: rotate(-34.9deg); }
  82.813% { transform: rotate(-39.2deg); }
  84.375% { transform: rotate(-40.4deg); }
  85.938% { transform: rotate(-38.7deg); }
  87.5% { transform: rotate(-34.8deg); }
  95.313% { transform: rotate(-7.5deg); }
  98.438% { transform: rotate(-.9deg); }
  100% { transform: none; }
}
@keyframes la-person-running-thigh {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  .5% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.02; }
  7%, 92% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  99.5% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-person-running .la-person-running__fx-limb, .la-person-running .la-person-running__joined, .la-person-running .la-person-running__body, .la-person-running .la-person-running__leg-a, .la-person-running .la-person-running__shin-a, .la-person-running .la-person-running__leg-b, .la-person-running .la-person-running__shin-b, .la-person-running .la-person-running__arm-a, .la-person-running .la-person-running__hand-a, .la-person-running .la-person-running__arm-b, .la-person-running .la-person-running__hand-b, .la-person-running .la-person-running__fx-thigh { animation: none !important; } }
`

export function PersonRunningIcon({ size = 24, animate, className, ...props }: PersonRunningIconProps) {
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
      className={`la-person-running${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-person-running__body">
        <path className="la-person-running__joined" d="M14 21v-3.599a2 2 0 0 0-.857-1.64l-1.886-1.314a2 2 0 0 1-.74-2.317L12 8" />
        <path className="la-person-running__joined" d="M4 19h2.354a2 2 0 0 0 1.725-.988l.58-.988" />
        <g className="la-person-running__leg-a">
          <path className="la-person-running__fx-limb" d="M13.773 16.476A2 2 0 0 0 13.143 15.761L11.257 14.447A2 2 0 0 1 10.494 13.414" />
          <g className="la-person-running__shin-a"><path className="la-person-running__fx-limb" d="M14 21L14 17.401A2 2 0 0 0 13.773 16.476" /></g>
        </g>
        <g className="la-person-running__leg-b">
          <path className="la-person-running__fx-limb" d="M7.348 18.735A2 2 0 0 0 8.079 18.012L8.659 17.024" />
          <path className="la-person-running__fx-thigh" pathLength={1} d="M8.659 17.024L10.494 13.414" />
          <g className="la-person-running__shin-b"><path className="la-person-running__fx-limb" d="M4 19L6.354 19A2 2 0 0 0 7.348 18.735" /></g>
        </g>
        <g>
          <circle cx="13" cy="4" r="1" fill="currentColor" />
          <path className="la-person-running__joined" d="M19 11h-2.173a1 1 0 0 1-.835-.45L14.904 8.9a2 2 0 0 0-1.67-.9H9.597a2 2 0 0 0-1.485.66L6 11" />
          <path className="la-person-running__fx-limb" d="M10.494 13.414A2 2 0 0 1 10.517 12.13L12 8" />
          <g className="la-person-running__arm-b">
            <path className="la-person-running__fx-limb" d="M11.997 8L9.597 8A2 2 0 0 0 8.784 8.172" />
            <g className="la-person-running__hand-b"><path className="la-person-running__fx-limb" d="M8.784 8.172A2 2 0 0 0 8.112 8.66L6 11" /></g>
          </g>
          <g className="la-person-running__arm-a">
            <path className="la-person-running__fx-limb" d="M16.353 10.88A1 1 0 0 1 15.992 10.55L14.904 8.9A2 2 0 0 0 13.234 8L11.997 8" />
            <g className="la-person-running__hand-a">
              <path className="la-person-running__fx-limb" d="M19 11L16.827 11A1 1 0 0 1 16.353 10.88" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default PersonRunningIcon
