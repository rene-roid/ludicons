import type { SVGProps } from 'react'

export interface PersonWalkingStickPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// You shall not pass: a tall pointed hat drops onto the head, the staff is raised high and struck on the ground, and a great star of light bursts out of
// its tip and blazes there, flaring twice, with the figure braced behind it; then it goes out and it is only a walker with a stick again.
// Lucide joins the torso with one leg and both arms with each other, so stand-in limbs take over; the hand is computed from the staff it holds.
const css = `
.la-person-walking-stick-playful .la-person-walking-stick-playful__fx-limb, .la-person-walking-stick-playful .la-person-walking-stick-playful__fx-ray { opacity: 0; }
.la-person-walking-stick-playful .la-person-walking-stick-playful__fx-hat { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-person-walking-stick-playful .la-person-walking-stick-playful__fx-star { opacity: 0; transform-box: view-box; transform-origin: 19px 7.4px; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__fx-limb, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__fx-limb { animation: la-person-walking-stick-playful-limb 1.5s both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__joined, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__joined { animation: la-person-walking-stick-playful-joined 1.5s both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__arm-a, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__arm-a { animation: la-person-walking-stick-playful-arm-a 1.5s linear both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__arm-b, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__arm-b { animation: la-person-walking-stick-playful-arm-b 1.5s linear both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__leg-a, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__leg-a { animation: la-person-walking-stick-playful-leg-a 1.5s linear both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__leg-b, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__leg-b { animation: la-person-walking-stick-playful-leg-b 1.5s linear both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__torso, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__torso { animation: la-person-walking-stick-playful-torso 1.5s linear both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__head, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__head { animation: la-person-walking-stick-playful-head 1.5s linear both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__stick, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__stick { animation: la-person-walking-stick-playful-stick 1.5s both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__fx-hat, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__fx-hat { animation: la-person-walking-stick-playful-hat 1.5s both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__fx-star, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__fx-star { animation: la-person-walking-stick-playful-star 1.5s both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__fx-ray, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__fx-ray { animation: la-person-walking-stick-playful-ray 1.5s both; }
@keyframes la-person-walking-stick-playful-limb {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.07% { opacity: 1; animation-timing-function: steps(1, end); }
  99.87%, 100% { opacity: 0; }
}
@keyframes la-person-walking-stick-playful-joined {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.07% { opacity: 0; animation-timing-function: steps(1, end); }
  99.87%, 100% { opacity: 1; }
}
@keyframes la-person-walking-stick-playful-arm-a {
  0% { d: path('M11 8L13.5 9.7Q14.8 10.6 16.2 11.4L18.6 12.8'); }
  9.33% { d: path('M10.3 9.2L12.8 10.8Q14.2 11.7 15.6 12.5L18.1 13.8'); }
  12% { d: path('M10.3 9.3L13 10.6Q14.4 11.2 15.9 11.8L18.6 12.8'); }
  14.67% { d: path('M10.2 9.3L13.1 10.2Q14.6 10.8 16.2 10.7L19 10.6'); }
  17.33% { d: path('M9.8 9.2L12.8 9.3Q14.4 9.4 16 9.3L18.8 9.2'); }
  28% { d: path('M9 9L12 8.9Q13.6 8.8 15.2 8.6L18 8.3'); }
  32% { d: path('M9.7 9.2L12.7 9.5Q14.3 9.6 15.9 9.6L18.7 9.6'); }
  33.33% { d: path('M10.1 9.4L13.1 10Q14.6 10.4 16.2 10.6L19 11'); }
  34.67% { d: path('M11.3 9.8L13.8 11.5Q15.1 12.4 16.5 13.2L19 14.6'); }
  81.33% { d: path('M10.9 9.3L13.3 11Q14.6 12 16 12.8L18.4 14.2'); }
  89.33% { d: path('M11 8.2L13.5 9.9Q14.8 10.9 16.2 11.6L18.6 13'); }
  100% { d: path('M11 8L13.5 9.7Q14.8 10.6 16.2 11.4L18.6 12.8'); }
}
@keyframes la-person-walking-stick-playful-arm-b {
  0% { d: path('M11 8L8 7.9Q6.4 7.8 5.9 9.3L5 12'); }
  5.33% { d: path('M10.6 8.8L7.7 8Q6.1 7.6 5.6 9.1L4.6 11.8'); }
  10.67% { d: path('M10.3 9.3L8.4 6.9Q7.5 5.6 6.4 6.8L4.6 8.9'); }
  14.67% { d: path('M10.2 9.3L8.9 6.6Q8.2 5.1 6.9 6L4.6 7.6'); }
  25.33% { d: path('M9 9L8 6.2Q7.5 4.7 6 5.3L3.4 6.4'); }
  32% { d: path('M9.7 9.2L8.1 6.6Q7.2 5.3 6 6.3L3.7 7.9'); }
  33.33% { d: path('M10.1 9.4L8.2 7.1Q7.2 5.8 6 6.9L4 8.9'); }
  34.67% { d: path('M11.3 9.8L8.7 8.4Q7.3 7.7 6.3 9L4.7 11.2'); }
  80% { d: path('M10.9 9.3L8.3 7.9Q6.9 7.1 5.9 8.4L4.3 10.7'); }
  89.33% { d: path('M11 8.2L8 7.9Q6.4 7.7 5.9 9.2L4.9 11.8'); }
  100% { d: path('M11 8L8 7.9Q6.4 7.8 5.9 9.3L5 12'); }
}
@keyframes la-person-walking-stick-playful-leg-a {
  0% { d: path('M9.5 14L11.3 16Q12.3 17.3 13.2 18.6L14.8 20.8'); }
  9.33% { d: path('M9.2 15.3L11.7 16.5Q13.1 17.1 13.8 18.6L15 21'); }
  28% { d: path('M9 15.2L11.4 16.5Q12.7 17.3 13.6 18.7L15 21'); }
  34.67% { d: path('M9.6 15.8L12.2 16.5Q13.8 16.9 14.2 18.4L15 21'); }
  81.33% { d: path('M9.4 15.3L11.9 16.4Q13.3 17 13.9 18.5L15 21'); }
  88% { d: path('M9.5 14.4L11.3 16.4Q12.4 17.6 13.3 18.8L15 21'); }
  100% { d: path('M9.5 14L11.3 16Q12.3 17.3 13.2 18.6L14.8 20.8'); }
}
@keyframes la-person-walking-stick-playful-leg-b {
  0% { d: path('M9.5 14L7.9 16.2Q7 17.5 6 18.7L4.2 20.8'); }
  9.33% { d: path('M9.2 15.3L8.5 17.9Q8 19.4 6.5 20L4 21'); }
  34.67% { d: path('M9.6 15.8L8.7 18.3Q8.1 19.8 6.6 20.3L4 21'); }
  81.33% { d: path('M9.4 15.3L8.5 17.8Q8 19.3 6.5 20L4 21'); }
  89.33% { d: path('M9.5 14.3L7.9 16.4Q6.9 17.7 5.9 18.9L4.1 20.9'); }
  100% { d: path('M9.5 14L7.9 16.2Q7 17.5 6 18.7L4.2 20.8'); }
}
@keyframes la-person-walking-stick-playful-torso {
  0% { d: path('M11 8L9.5 14'); }
  9.33% { d: path('M10.3 9.2L9.2 15.3'); }
  26.67% { d: path('M9 9L9 15.2'); }
  32% { d: path('M9.7 9.2L9.2 15.4'); }
  34.67% { d: path('M11.3 9.8L9.6 15.8'); }
  81.33% { d: path('M10.9 9.3L9.4 15.3'); }
  100% { d: path('M11 8L9.5 14'); }
}
@keyframes la-person-walking-stick-playful-head {
  0% { transform: none; }
  10.67% { transform: translate(-1px, 1.2px); }
  26.67% { transform: translate(-3px, .9px); }
  32% { transform: translate(-2px, 1.1px); }
  33.33% { transform: translate(-1.3px, 1.3px); }
  34.67% { transform: translate(.4px, 1.9px); }
  81.33% { transform: translate(-.1px, 1.3px); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-playful-stick {
  0%, 7.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.33%, 28% { transform: translateY(-6.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.67%, 100% { transform: none; }
}
@keyframes la-person-walking-stick-playful-hat {
  0% { opacity: 0; transform: translate(12px, 4px) scale(.2); animation-timing-function: steps(1, end); }
  4.67% { opacity: 1; transform: translate(12px, 4.6px) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.67% { opacity: 1; transform: translate(10.9px, 5.2px); animation-timing-function: linear; }
  20% { opacity: 1; transform: translate(9.4px, 4.9px); animation-timing-function: linear; }
  26.67% { opacity: 1; transform: translate(9px, 4.9px); animation-timing-function: linear; }
  29.33% { opacity: 1; transform: translate(9.2px, 4.9px); animation-timing-function: linear; }
  32% { opacity: 1; transform: translate(10px, 5.1px); animation-timing-function: linear; }
  33.33% { opacity: 1; transform: translate(10.7px, 5.3px); animation-timing-function: linear; }
  34.67% { opacity: 1; transform: translate(12.4px, 5.9px); animation-timing-function: linear; }
  41.33% { opacity: 1; transform: translate(12.2px, 5.4px); animation-timing-function: linear; }
  81.33% { opacity: 1; transform: translate(11.9px, 5.3px); animation-timing-function: linear; }
  86% { opacity: 1; transform: translate(11.9px, 4.7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92.67% { opacity: 1; transform: translate(12px, 4.4px) scale(.2); animation-timing-function: steps(1, end); }
  92.73%, 100% { opacity: 0; transform: none; }
}
@keyframes la-person-walking-stick-playful-star {
  0% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  34.67% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { opacity: 1; transform: scale(1.15); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { opacity: 1; transform: scale(.8); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.67% { opacity: 1; transform: scale(1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67% { opacity: 1; transform: scale(.85); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.67% { opacity: 1; transform: scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.67% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  82.73%, 100% { opacity: 0; transform: none; }
}
@keyframes la-person-walking-stick-playful-ray {
  0% { opacity: 0; stroke-dasharray: 0.5 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  36% { opacity: 1; stroke-dasharray: 0.5 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.53% { opacity: 1; stroke-dasharray: 0.5 3; stroke-dashoffset: -0.5; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.33% { opacity: 1; stroke-dasharray: .2 3; stroke-dashoffset: -.8; animation-timing-function: steps(1, end); }
  53.4%, 100% { opacity: 0; stroke-dasharray: .2 3; stroke-dashoffset: -.8; }
}
@media (prefers-reduced-motion: reduce) { .la-person-walking-stick-playful .la-person-walking-stick-playful__fx-limb, .la-person-walking-stick-playful .la-person-walking-stick-playful__joined, .la-person-walking-stick-playful .la-person-walking-stick-playful__arm-a, .la-person-walking-stick-playful .la-person-walking-stick-playful__arm-b, .la-person-walking-stick-playful .la-person-walking-stick-playful__leg-a, .la-person-walking-stick-playful .la-person-walking-stick-playful__leg-b, .la-person-walking-stick-playful .la-person-walking-stick-playful__torso, .la-person-walking-stick-playful .la-person-walking-stick-playful__head, .la-person-walking-stick-playful .la-person-walking-stick-playful__stick, .la-person-walking-stick-playful .la-person-walking-stick-playful__fx-hat, .la-person-walking-stick-playful .la-person-walking-stick-playful__fx-star, .la-person-walking-stick-playful .la-person-walking-stick-playful__fx-ray { animation: none !important; } }
`

export function PersonWalkingStickPlayfulIcon({ size = 24, animate, className, ...props }: PersonWalkingStickPlayfulIconProps) {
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
      className={`la-person-walking-stick-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-person-walking-stick-playful__joined">
        <path d="m15 21-1.774-4.119a2 2 0 0 0-.694-.85l-2.275-1.584a2 2 0 0 1-.74-2.317L11 8" />
        <path d="m4 21 2.429-1.62a2 2 0 0 0 .788-1.031l.442-1.325" />
        <path d="m5 12 1.16-2.32a2 2 0 0 1 1.046-.962l1.436-.575A2 2 0 0 1 9.385 8h2.379a2 2 0 0 1 1.789 1.106l1.036 2.071a2 2 0 0 0 1.303 1.046L19 13" />
      </g>
      <circle className="la-person-walking-stick-playful__head" cx="12" cy="4" r="1" fill="currentColor" />
      <g className="la-person-walking-stick-playful__fx-limb">
        <path className="la-person-walking-stick-playful__fx-limb-s la-person-walking-stick-playful__arm-a" d="M11 8L13.5 9.7Q14.8 10.6 16.2 11.4L18.6 12.8" />
        <path className="la-person-walking-stick-playful__fx-limb-s la-person-walking-stick-playful__arm-b" d="M11 8L8 7.9Q6.4 7.8 5.9 9.3L5 12" />
        <path className="la-person-walking-stick-playful__fx-limb-s la-person-walking-stick-playful__leg-a" d="M9.5 14L11.3 16Q12.3 17.3 13.2 18.6L14.8 20.8" />
        <path className="la-person-walking-stick-playful__fx-limb-s la-person-walking-stick-playful__leg-b" d="M9.5 14L7.9 16.2Q7 17.5 6 18.7L4.2 20.8" />
        <path className="la-person-walking-stick-playful__fx-limb-s la-person-walking-stick-playful__torso" d="M11 8L9.5 14" />
      </g>
      <path className="la-person-walking-stick-playful__stick" d="M19 21v-9" />
      <path className="la-person-walking-stick-playful__fx-hat" fill="currentColor" stroke="none" d="M-3.9-1.1Q-2.3-1.6-1.7-2.2L-1-4.1Q-.9-4.6-1.9-4.9 .9-5.3 1.5-3.4L1.9-2.2Q2.5-1.5 3.9-1.1 3.6-.3 0-.3-3.6-.3-3.9-1.1z" />
      <path className="la-person-walking-stick-playful__fx-star" fill="currentColor" stroke="none" d="M19 3.5Q19.5 6.9 22.9 7.4 19.5 7.9 19 11.3 18.5 7.9 15.1 7.4 18.5 6.9 19 3.5z" />
      <path className="la-person-walking-stick-playful__fx-ray" pathLength={1} strokeWidth={1.5} d="M17.05 4.61 15.9 2.98" />
      <path className="la-person-walking-stick-playful__fx-ray" pathLength={1} strokeWidth={1.5} d="M20.95 4.61 22.1 2.98" />
    </svg>
  )
}

export default PersonWalkingStickPlayfulIcon
