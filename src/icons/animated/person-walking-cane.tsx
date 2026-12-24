import type { SVGProps } from 'react'

export interface PersonWalkingCaneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Puttin' on the ritz: a top hat drops onto the head, the cane is picked up by the middle and twirled round twice like a baton while the feet tap away
// underneath; then the hat is tipped, very politely, and the cane is set down again.
// Lucide joins the torso with one leg, both arms with each other and the front arm with the cane, so stand-ins take over; the hand is computed from the
// cane it holds.
const css = `
.la-person-walking-cane .la-person-walking-cane__fx-limb { opacity: 0; }
.la-person-walking-cane .la-person-walking-cane__fx-limb-cane { transform-box: view-box; transform-origin: 18px 16.5px; opacity: 0; }
.la-person-walking-cane .la-person-walking-cane__fx-hat { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-person-walking-cane:hover .la-person-walking-cane__fx-limb, .la-person-walking-cane.la-on .la-person-walking-cane__fx-limb { animation: la-person-walking-cane-limb 1.55s both; }
.la-person-walking-cane:hover .la-person-walking-cane__joined, .la-person-walking-cane.la-on .la-person-walking-cane__joined { animation: la-person-walking-cane-joined 1.55s both; }
.la-person-walking-cane:hover .la-person-walking-cane__arm-a, .la-person-walking-cane.la-on .la-person-walking-cane__arm-a { animation: la-person-walking-cane-arm-a 1.55s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__arm-b, .la-person-walking-cane.la-on .la-person-walking-cane__arm-b { animation: la-person-walking-cane-arm-b 1.55s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__leg-a, .la-person-walking-cane.la-on .la-person-walking-cane__leg-a { animation: la-person-walking-cane-leg-a 1.55s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__leg-b, .la-person-walking-cane.la-on .la-person-walking-cane__leg-b { animation: la-person-walking-cane-leg-b 1.55s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__torso, .la-person-walking-cane.la-on .la-person-walking-cane__torso { animation: la-person-walking-cane-torso 1.55s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__head, .la-person-walking-cane.la-on .la-person-walking-cane__head { animation: la-person-walking-cane-head 1.55s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__fx-limb-cane, .la-person-walking-cane.la-on .la-person-walking-cane__fx-limb-cane { animation: la-person-walking-cane-limb-cane 1.55s linear both; }
.la-person-walking-cane:hover .la-person-walking-cane__fx-hat, .la-person-walking-cane.la-on .la-person-walking-cane__fx-hat { animation: la-person-walking-cane-hat 1.55s both; }
@keyframes la-person-walking-cane-limb {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.06% { opacity: 1; animation-timing-function: steps(1, end); }
  99.87%, 100% { opacity: 0; }
}
@keyframes la-person-walking-cane-joined {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.06% { opacity: 0; animation-timing-function: steps(1, end); }
  99.87%, 100% { opacity: 1; }
}
@keyframes la-person-walking-cane-arm-a {
  0% { d: path('M8 8L9.8 9.9Q10.9 11 12.5 11.4L15 12'); }
  10.32% { d: path('M8 9.2L10.5 9.8Q12.1 10.1 13.7 9.8L16.2 9.2'); }
  26.45% { d: path('M8.5 9.3L10.9 10.2Q12.4 10.8 13.9 10.1L16.2 9'); }
  29.68% { d: path('M7.8 8.9L10.4 9Q12 9.1 13.6 9.1L16.2 9'); }
  33.55% { d: path('M7.5 8.7L10.1 8.9Q11.7 9 13.3 9L15.9 9'); }
  40% { d: path('M8.5 9.3L10.9 10.2Q12.4 10.8 13.9 10.1L16.2 9'); }
  45.16%, 49.03% { d: path('M7.6 8.8L10.2 9Q11.8 9.1 13.4 9L16 9'); }
  54.19% { d: path('M8.5 9.3L10.9 10.2Q12.4 10.8 13.9 10.1L16.2 9'); }
  80% { d: path('M8 8.9L10.5 9.5Q12.1 9.9 13.6 9.6L16.2 9'); }
  89.03% { d: path('M8 8.1L9.8 10Q11 11.1 12.6 11.3L15.1 11.7'); }
  100% { d: path('M8 8L9.8 9.9Q10.9 11 12.5 11.4L15 12'); }
}
@keyframes la-person-walking-cane-arm-b {
  0% { d: path('M8 8L5.4 7.9Q3.8 7.9 3.5 9.5L3 12'); }
  8.39% { d: path('M8 9.2L5.4 8.7Q3.9 8.5 3.4 10L2.6 12.5'); }
  26.45% { d: path('M8.5 9.3L6 8.8Q4.4 8.5 3.9 10L3.1 12.5'); }
  33.55% { d: path('M7.5 8.7L5 8.2Q3.4 7.9 2.9 9.4L2.1 11.9'); }
  40.65% { d: path('M8.5 9.3L6 8.8Q4.4 8.5 3.9 10L3.1 12.5'); }
  47.74% { d: path('M7.5 8.7L5 8.2Q3.4 7.9 2.9 9.4L2.1 11.9'); }
  55.48% { d: path('M8.5 9.3L5.9 8.8Q4.4 8.5 3.9 10L3.1 12.5'); }
  56.77% { d: path('M8.4 9.2L5.9 8.3Q4.4 7.8 4 9.3L3.2 11.8'); }
  58.39% { d: path('M8.1 9L7.6 6.4Q7.3 4.9 6.3 6.1L4.6 8.1'); }
  59.35% { d: path('M8.1 8.9L8.9 6.5Q9.5 5 7.9 5.4L5.4 6.1'); }
  61.94% { d: path('M8 8.9L9.4 6.7Q10.2 5.4 8.7 4.8L6.3 4'); }
  64.52% { d: path('M8 8.9L9.4 6.7Q10.2 5.3 8.7 4.7L6.3 3.7'); }
  68.39% { d: path('M8 8.9L8.3 6.3Q8.5 4.7 6.9 4.6L4.3 4.3'); }
  74.19% { d: path('M8 8.9L8.2 6.3Q8.4 4.7 6.8 4.6L4.2 4.3'); }
  80% { d: path('M8 8.9L9.4 6.7Q10.3 5.3 8.8 4.7L6.4 3.7'); }
  83.87% { d: path('M8 8.5L9.1 6.1Q9.7 4.7 8.2 5L5.6 5.5'); }
  86.45% { d: path('M8 8.3L6.4 6.2Q5.4 5 4.9 6.5L4.2 9'); }
  89.03% { d: path('M8 8.1L5.6 7.2Q4.1 6.7 3.8 8.3L3.5 10.9'); }
  100% { d: path('M8 8L5.4 7.9Q3.8 7.9 3.5 9.5L3 12'); }
}
@keyframes la-person-walking-cane-leg-a {
  0% { d: path('M7.7 14L9.5 15.9Q10.6 17 11.1 18.5L12 21'); }
  7.74% { d: path('M7.7 15.2L10.1 16.2Q11.6 16.8 11.7 18.4L12 21'); }
  19.35% { d: path('M7.7 14.9L10 16.1Q11.4 16.8 11.6 18.4L12 21'); }
  20.65% { d: path('M7.8 14.9L10.4 14.9Q12 15 12.1 16.5L12.3 19.1'); }
  22.9% { d: path('M8.1 15.2L10.6 14.7Q12.2 14.4 12.3 16L12.4 18.6'); }
  25.81% { d: path('M8.2 15.3L10.8 15.4Q12.4 15.5 12.3 17.1L12.2 19.7'); }
  26.45% { d: path('M8.2 15.3L10.6 16.2Q12.1 16.8 12.1 18.4L12 21'); }
  33.55% { d: path('M7.2 14.7L9.4 16.1Q10.7 17 11.2 18.5L12 21'); }
  34.84% { d: path('M7.3 14.8L9.9 14.9Q11.5 15 11.8 16.6L12.3 19.1'); }
  37.1% { d: path('M8 15.2L10.5 14.7Q12.1 14.4 12.2 16L12.4 18.6'); }
  40% { d: path('M8.2 15.3L10.8 15.4Q12.4 15.5 12.3 17.1L12.2 19.7'); }
  40.65% { d: path('M8.2 15.3L10.6 16.2Q12.1 16.8 12.1 18.4L12 21'); }
  47.74% { d: path('M7.2 14.7L9.4 16.1Q10.7 17 11.2 18.5L12 21'); }
  49.03% { d: path('M7.3 14.8L9.9 14.9Q11.5 15 11.8 16.6L12.3 19.1'); }
  51.29% { d: path('M8 15.2L10.5 14.7Q12.1 14.4 12.2 16L12.4 18.6'); }
  54.19% { d: path('M8.2 15.3L10.8 15.4Q12.4 15.5 12.3 17.1L12.2 19.7'); }
  54.84% { d: path('M8.2 15.3L10.6 16.2Q12.1 16.8 12.1 18.4L12 21'); }
  100% { d: path('M7.7 14L9.5 15.9Q10.6 17 11.1 18.5L12 21'); }
}
@keyframes la-person-walking-cane-leg-b {
  0% { d: path('M7.7 14L6.3 16.2Q5.5 17.6 4.6 18.9L3 21'); }
  6.45% { d: path('M7.7 15.1L7.1 17.6Q6.8 19.2 5.4 19.9L3 21'); }
  26.45% { d: path('M8.2 15.3L7.3 17.8Q6.8 19.3 5.4 19.9L3 21'); }
  28.39% { d: path('M7.9 15.1L7.7 17.7Q7.5 19.3 5.9 19.1L3.4 18.8'); }
  30% { d: path('M7.4 14.8L7.5 17.4Q7.6 19 6 18.9L3.4 18.6'); }
  32.26% { d: path('M7.2 14.7L7.4 17.3Q7.5 18.9 5.9 19L3.3 19.2'); }
  33.55% { d: path('M7.2 14.7L6.8 17.3Q6.6 18.9 5.2 19.7L3 21'); }
  40.65% { d: path('M8.2 15.3L7.3 17.8Q6.8 19.3 5.4 19.9L3 21'); }
  42.58% { d: path('M7.9 15.1L7.7 17.7Q7.5 19.3 5.9 19.1L3.4 18.8'); }
  44.19% { d: path('M7.4 14.8L7.5 17.4Q7.6 19 6 18.9L3.4 18.6'); }
  46.45% { d: path('M7.2 14.7L7.4 17.3Q7.5 18.9 5.9 19L3.3 19.2'); }
  47.74% { d: path('M7.2 14.7L6.8 17.3Q6.6 18.9 5.2 19.7L3 21'); }
  54.84% { d: path('M8.2 15.3L7.3 17.8Q6.8 19.3 5.4 19.9L3 21'); }
  56.77% { d: path('M8.1 15.2L7.7 17.8Q7.5 19.3 5.9 19.1L3.4 18.8'); }
  58.39% { d: path('M7.8 15L7.7 17.6Q7.6 19.2 6 19L3.4 18.6'); }
  60.65% { d: path('M7.7 14.9L7.6 17.5Q7.5 19.1 5.9 19.1L3.3 19.2'); }
  61.94% { d: path('M7.7 14.9L7.1 17.4Q6.7 19 5.3 19.7L3 21'); }
  100% { d: path('M7.7 14L6.3 16.2Q5.5 17.6 4.6 18.9L3 21'); }
}
@keyframes la-person-walking-cane-torso {
  0% { d: path('M8 8L7.7 14'); }
  7.74% { d: path('M8 9.2L7.7 15.2'); }
  26.45% { d: path('M8.5 9.3L8.2 15.3'); }
  33.55% { d: path('M7.5 8.7L7.2 14.7'); }
  40% { d: path('M8.5 9.3L8.2 15.3'); }
  47.74% { d: path('M7.5 8.7L7.2 14.7'); }
  54.19% { d: path('M8.5 9.3L8.2 15.3'); }
  100% { d: path('M8 8L7.7 14'); }
}
@keyframes la-person-walking-cane-head {
  0% { transform: none; }
  7.74% { transform: translate(0px, 1.2px); }
  26.45% { transform: translate(.5px, 1.3px); }
  33.55% { transform: translate(-.5px, .7px); }
  40% { transform: translate(.5px, 1.3px); }
  47.74% { transform: translate(-.5px, .7px); }
  54.19% { transform: translate(.5px, 1.3px); }
  100% { transform: none; }
}
@keyframes la-person-walking-cane-limb-cane {
  0% { opacity: 1; transform: translate(0px, 0px) rotate(0deg); }
  2.58% { opacity: 1; transform: translate(-.1px, -.6px) rotate(5deg); }
  3.87% { opacity: 1; transform: translate(-.4px, -1.6px) rotate(10deg); }
  6.45% { opacity: 1; transform: translate(-1.1px, -4.6px) rotate(14deg); }
  9.03% { opacity: 1; transform: translate(-1.5px, -6.3px) rotate(14deg); }
  12.9% { opacity: 1; transform: translate(-1.8px, -7.3px) rotate(27deg); }
  15.48% { opacity: 1; transform: translate(-1.8px, -7.5px) rotate(49deg); }
  16.77% { opacity: 1; transform: translate(-1.8px, -7.5px) rotate(66deg); }
  19.35% { opacity: 1; transform: translate(-1.8px, -7.5px) rotate(114deg); }
  20.65% { opacity: 1; transform: translate(-1.8px, -7.5px) rotate(147deg); }
  21.94% { opacity: 1; transform: translate(-1.8px, -7.5px) rotate(186deg); }
  28.39% { opacity: 1; transform: translate(-1.8px, -7.5px) rotate(407deg); }
  29.68% { opacity: 1; transform: translate(-1.8px, -7.5px) rotate(444deg); }
  32.26% { opacity: 1; transform: translate(-1.8px, -7.5px) rotate(506deg); }
  34.84% { opacity: 1; transform: translate(-1.8px, -7.5px) rotate(556deg); }
  38.71% { opacity: 1; transform: translate(-1.8px, -7.5px) rotate(612deg); }
  41.29% { opacity: 1; transform: translate(-1.8px, -7.5px) rotate(640deg); }
  45.16% { opacity: 1; transform: translate(-1.8px, -7.5px) rotate(672deg); }
  50.32% { opacity: 1; transform: translate(-1.8px, -7.5px) rotate(699deg); }
  56.77% { opacity: 1; transform: translate(-1.8px, -7.5px) rotate(716deg); }
  80% { opacity: 1; transform: translate(-1.8px, -7.4px) rotate(720deg); }
  82.58% { opacity: 1; transform: translate(-1.5px, -6.1px) rotate(720deg); }
  86.45% { opacity: 1; transform: translate(-.5px, -2.1px) rotate(720deg); }
  89.03% { opacity: 1; transform: translate(-.2px, -.8px) rotate(720deg); }
  92.9% { opacity: 1; transform: translate(0px, -.1px) rotate(720deg); }
  100% { opacity: 1; transform: translate(0px, 0px) rotate(720deg); }
}
@keyframes la-person-walking-cane-hat {
  0% { opacity: 0; transform: translate(9px, 4px) scale(.2); animation-timing-function: steps(1, end); }
  7.1% { opacity: 1; transform: translate(9px, 4.6px) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.13%, 19.35% { opacity: 1; transform: translate(9px, 4.9px); animation-timing-function: linear; }
  26.45% { opacity: 1; transform: translate(9.5px, 5.3px); animation-timing-function: linear; }
  33.55% { opacity: 1; transform: translate(8.5px, 4.7px); animation-timing-function: linear; }
  40% { opacity: 1; transform: translate(9.5px, 5.3px); animation-timing-function: linear; }
  46.45% { opacity: 1; transform: translate(8.5px, 4.7px); animation-timing-function: linear; }
  54.19% { opacity: 1; transform: translate(9.5px, 5.3px); animation-timing-function: linear; }
  63.87% { opacity: 1; transform: translate(9px, 4.9px); animation-timing-function: linear; }
  64.52% { opacity: 1; transform: translate(8.9px, 4.9px) rotate(-.6deg); animation-timing-function: linear; }
  65.81% { opacity: 1; transform: translate(8.1px, 4.8px) rotate(-8.8deg); animation-timing-function: linear; }
  67.1% { opacity: 1; transform: translate(7px, 4.7px) rotate(-18.6deg); animation-timing-function: linear; }
  68.39% { opacity: 1; transform: translate(6.6px, 4.7px) rotate(-22.5deg); animation-timing-function: linear; }
  69.68% { opacity: 1; transform: translate(6.4px, 4.7px) rotate(-23.9deg); animation-timing-function: linear; }
  70.32%, 74.19% { opacity: 1; transform: translate(6.4px, 4.7px) rotate(-24deg); animation-timing-function: linear; }
  74.84% { opacity: 1; transform: translate(6.5px, 4.7px) rotate(-23.2deg); animation-timing-function: linear; }
  76.13% { opacity: 1; transform: translate(7.6px, 4.8px) rotate(-13deg); animation-timing-function: linear; }
  77.42% { opacity: 1; transform: translate(8.6px, 4.9px) rotate(-3.9deg); animation-timing-function: linear; }
  78.71% { opacity: 1; transform: translate(8.9px, 4.9px) rotate(-.7deg); animation-timing-function: linear; }
  80% { opacity: 1; transform: translate(9px, 4.9px); animation-timing-function: linear; }
  83.87% { opacity: 1; transform: translate(9px, 4.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.32% { opacity: 1; transform: translate(9px, 4.2px) scale(.2); animation-timing-function: steps(1, end); }
  90.39%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person-walking-cane .la-person-walking-cane__fx-limb, .la-person-walking-cane .la-person-walking-cane__joined, .la-person-walking-cane .la-person-walking-cane__arm-a, .la-person-walking-cane .la-person-walking-cane__arm-b, .la-person-walking-cane .la-person-walking-cane__leg-a, .la-person-walking-cane .la-person-walking-cane__leg-b, .la-person-walking-cane .la-person-walking-cane__torso, .la-person-walking-cane .la-person-walking-cane__head, .la-person-walking-cane .la-person-walking-cane__fx-limb-cane, .la-person-walking-cane .la-person-walking-cane__fx-hat { animation: none !important; } }
`

export function PersonWalkingCaneIcon({ size = 24, animate, className, ...props }: PersonWalkingCaneIconProps) {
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
      className={`la-person-walking-cane${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-person-walking-cane__joined">
        <path d="m12 21-1.796-5.069a2 2 0 0 0-.693-.937l-1.56-1.16a1 1 0 0 1-.4-.893L8 8" />
        <path d="m21 21-6-9h-1.392a2 2 0 0 1-1.696-.94l-1.325-2.12A2 2 0 0 0 8.893 8H7.385a2 2 0 0 0-.743.143l-1.436.575a2 2 0 0 0-1.046.962L3 12" />
        <path d="m3 21 2.035-1.645a2 2 0 0 0 .696-1.122l.384-1.733" />
      </g>
      <circle className="la-person-walking-cane__head" cx="9" cy="4" r="1" fill="currentColor" />
      <g className="la-person-walking-cane__fx-limb">
        <path className="la-person-walking-cane__fx-limb-s la-person-walking-cane__arm-a" d="M8 8L9.8 9.9Q10.9 11 12.5 11.4L15 12" />
        <path className="la-person-walking-cane__fx-limb-s la-person-walking-cane__arm-b" d="M8 8L5.4 7.9Q3.8 7.9 3.5 9.5L3 12" />
        <path className="la-person-walking-cane__fx-limb-s la-person-walking-cane__leg-a" d="M7.7 14L9.5 15.9Q10.6 17 11.1 18.5L12 21" />
        <path className="la-person-walking-cane__fx-limb-s la-person-walking-cane__leg-b" d="M7.7 14L6.3 16.2Q5.5 17.6 4.6 18.9L3 21" />
        <path className="la-person-walking-cane__fx-limb-s la-person-walking-cane__torso" d="M8 8L7.7 14" />
        <path className="la-person-walking-cane__fx-limb-cane" d="M15 12l6 9" />
      </g>
      <path className="la-person-walking-cane__fx-hat" fill="currentColor" stroke="none" d="M-1.7-1.9V-3.9a.4.4 0 0 1 .4-.4h2.6a.4.4 0 0 1 .4.4v2h1.3a.6.6 0 0 1 0 1.2h-6a.6.6 0 0 1 0-1.2z" />
    </svg>
  )
}

export default PersonWalkingCaneIcon
