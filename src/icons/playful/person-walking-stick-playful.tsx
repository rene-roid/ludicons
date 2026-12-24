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
.la-person-walking-stick-playful .la-person-walking-stick-playful__fx-limb-arm-a { transform-box: view-box; transform-origin: 11px 8px; }
.la-person-walking-stick-playful .la-person-walking-stick-playful__fx-limb-arm-a2 { transform-box: view-box; transform-origin: 14.8px 10.6px; }
.la-person-walking-stick-playful .la-person-walking-stick-playful__fx-limb-arm-b { transform-box: view-box; transform-origin: 11px 8px; }
.la-person-walking-stick-playful .la-person-walking-stick-playful__fx-limb-arm-b2 { transform-box: view-box; transform-origin: 6.4px 7.8px; }
.la-person-walking-stick-playful .la-person-walking-stick-playful__fx-limb-leg-a { transform-box: view-box; transform-origin: 9.5px 14px; }
.la-person-walking-stick-playful .la-person-walking-stick-playful__fx-limb-leg-a2 { transform-box: view-box; transform-origin: 12.3px 17.3px; }
.la-person-walking-stick-playful .la-person-walking-stick-playful__fx-limb-leg-b { transform-box: view-box; transform-origin: 9.5px 14px; }
.la-person-walking-stick-playful .la-person-walking-stick-playful__fx-limb-leg-b2 { transform-box: view-box; transform-origin: 7px 17.5px; }
.la-person-walking-stick-playful .la-person-walking-stick-playful__fx-limb-torso { transform-box: view-box; transform-origin: 11px 8px; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__fx-limb, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__fx-limb { animation: la-person-walking-stick-playful-limb 1.5s both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__joined, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__joined { animation: la-person-walking-stick-playful-joined 1.5s both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__fx-limb-arm-a, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__fx-limb-arm-a { animation: la-person-walking-stick-playful-arm-a 1.5s linear both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__fx-limb-arm-b, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__fx-limb-arm-b { animation: la-person-walking-stick-playful-arm-b 1.5s linear both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__fx-limb-leg-a, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__fx-limb-leg-a { animation: la-person-walking-stick-playful-leg-a 1.5s linear both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__fx-limb-leg-b, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__fx-limb-leg-b { animation: la-person-walking-stick-playful-leg-b 1.5s linear both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__fx-limb-torso, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__fx-limb-torso { animation: la-person-walking-stick-playful-torso 1.5s linear both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__head, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__head { animation: la-person-walking-stick-playful-head 1.5s linear both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__stick, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__stick { animation: la-person-walking-stick-playful-stick 1.5s both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__fx-hat, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__fx-hat { animation: la-person-walking-stick-playful-hat 1.5s both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__fx-star, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__fx-star { animation: la-person-walking-stick-playful-star 1.5s both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__fx-ray, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__fx-ray { animation: la-person-walking-stick-playful-ray 1.5s both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__fx-limb-arm-a2, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__fx-limb-arm-a2 { animation: la-person-walking-stick-playful-arm-a2 1.5s linear both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__fx-limb-arm-b2, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__fx-limb-arm-b2 { animation: la-person-walking-stick-playful-arm-b2 1.5s linear both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__fx-limb-leg-a2, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__fx-limb-leg-a2 { animation: la-person-walking-stick-playful-leg-a2 1.5s linear both; }
.la-person-walking-stick-playful:hover .la-person-walking-stick-playful__fx-limb-leg-b2, .la-person-walking-stick-playful.la-on .la-person-walking-stick-playful__fx-limb-leg-b2 { animation: la-person-walking-stick-playful-leg-b2 1.5s linear both; }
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
  0% { transform: none; }
  9.33% { transform: translate(-0.7px, 1.2px) rotate(-2deg); }
  14.67% { transform: translate(-0.8px, 1.3px) rotate(-16deg); }
  17.33% { transform: translate(-1.2px, 1.2px) rotate(-32deg); }
  28% { transform: translate(-2px, 1px) rotate(-37deg); }
  32% { transform: translate(-1.3px, 1.2px) rotate(-29deg); }
  33.33% { transform: translate(-0.9px, 1.4px) rotate(-22deg); }
  34.67% { transform: translate(0.3px, 1.8px); }
  81.33% { transform: translate(-0.1px, 1.3px) rotate(2deg); }
  89.33% { transform: translate(0px, 0.2px) rotate(1deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-playful-arm-a2 {
  0%, 12% { transform: none; }
  14.67% { transform: rotate(-17deg); }
  17.33% { transform: rotate(-1deg); }
  89.33% { transform: rotate(-2deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-playful-arm-b {
  0% { transform: none; }
  5.33% { transform: translate(-0.4px, 0.8px) rotate(12deg); }
  10.67% { transform: translate(-0.7px, 1.3px) rotate(50deg); }
  14.67% { transform: translate(-0.8px, 1.3px) rotate(62deg); }
  25.33% { transform: translate(-2px, 1px) rotate(68deg); }
  32% { transform: translate(-1.3px, 1.2px) rotate(55deg); }
  33.33% { transform: translate(-0.9px, 1.4px) rotate(49deg); }
  34.67% { transform: translate(0.3px, 1.8px) rotate(25deg); }
  80% { transform: translate(-0.1px, 1.3px) rotate(26deg); }
  89.33% { transform: translate(0px, 0.2px) rotate(4deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-playful-arm-b2 {
  0% { transform: none; }
  5.33% { transform: rotate(-11deg); }
  10.67% { transform: rotate(-28deg); }
  25.33% { transform: rotate(-19deg); }
  33.33% { transform: rotate(-21deg); }
  34.67% { transform: rotate(-7deg); }
  80% { transform: rotate(-9deg); }
  89.33% { transform: rotate(-2deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-playful-leg-a {
  0% { transform: none; }
  9.33% { transform: translate(-0.3px, 1.3px) rotate(-25deg); }
  28% { transform: translate(-0.5px, 1.2px) rotate(-20deg); }
  34.67% { transform: translate(0.1px, 1.8px) rotate(-35deg); }
  81.33% { transform: translate(-0.1px, 1.3px) rotate(-26deg); }
  88% { transform: translate(0px, 0.4px) rotate(-2deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-playful-leg-a2 {
  0% { transform: none; }
  9.33% { transform: rotate(34deg); }
  28% { transform: rotate(24deg); }
  34.67% { transform: rotate(54deg); }
  81.33% { transform: rotate(39deg); }
  88%, 100% { transform: none; }
}
@keyframes la-person-walking-stick-playful-leg-b {
  0% { transform: none; }
  9.33% { transform: translate(-0.3px, 1.3px) rotate(-19deg); }
  34.67% { transform: translate(0.1px, 1.8px) rotate(-15deg); }
  81.33% { transform: translate(-0.1px, 1.3px) rotate(-16deg); }
  89.33% { transform: translate(0px, 0.3px) rotate(2deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-playful-leg-b2 {
  0% { transform: none; }
  9.33% { transform: rotate(47deg); }
  34.67% { transform: rotate(48deg); }
  81.33% { transform: rotate(43deg); }
  89.33% { transform: rotate(-1deg); }
  100% { transform: none; }
}
@keyframes la-person-walking-stick-playful-torso {
  0% { transform: none; }
  9.33% { transform: translate(-0.7px, 1.2px) rotate(-4deg); }
  26.67% { transform: translate(-2px, 1px) rotate(-14deg); }
  32% { transform: translate(-1.3px, 1.2px) rotate(-9deg); }
  34.67% { transform: translate(0.3px, 1.8px) rotate(2deg); }
  81.33% { transform: translate(-0.1px, 1.3px); }
  100% { transform: none; }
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
@media (prefers-reduced-motion: reduce) { .la-person-walking-stick-playful .la-person-walking-stick-playful__fx-limb, .la-person-walking-stick-playful .la-person-walking-stick-playful__joined, .la-person-walking-stick-playful .la-person-walking-stick-playful__fx-limb-arm-a, .la-person-walking-stick-playful .la-person-walking-stick-playful__fx-limb-arm-b, .la-person-walking-stick-playful .la-person-walking-stick-playful__fx-limb-leg-a, .la-person-walking-stick-playful .la-person-walking-stick-playful__fx-limb-leg-b, .la-person-walking-stick-playful .la-person-walking-stick-playful__fx-limb-torso, .la-person-walking-stick-playful .la-person-walking-stick-playful__head, .la-person-walking-stick-playful .la-person-walking-stick-playful__stick, .la-person-walking-stick-playful .la-person-walking-stick-playful__fx-hat, .la-person-walking-stick-playful .la-person-walking-stick-playful__fx-star, .la-person-walking-stick-playful .la-person-walking-stick-playful__fx-ray, .la-person-walking-stick-playful .la-person-walking-stick-playful__fx-limb-arm-a2, .la-person-walking-stick-playful .la-person-walking-stick-playful__fx-limb-arm-b2, .la-person-walking-stick-playful .la-person-walking-stick-playful__fx-limb-leg-a2, .la-person-walking-stick-playful .la-person-walking-stick-playful__fx-limb-leg-b2 { animation: none !important; } }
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
        <g className="la-person-walking-stick-playful__fx-limb-arm-a">
          <path className="la-person-walking-stick-playful__fx-limb-s" d="M11 8L14.8 10.6" />
          <path className="la-person-walking-stick-playful__fx-limb-arm-a2" d="M14.8 10.6L18.6 12.8" />
        </g>
        <g className="la-person-walking-stick-playful__fx-limb-arm-b">
          <path className="la-person-walking-stick-playful__fx-limb-s" d="M11 8L6.4 7.8" />
          <path className="la-person-walking-stick-playful__fx-limb-arm-b2" d="M6.4 7.8L5 12" />
        </g>
        <g className="la-person-walking-stick-playful__fx-limb-leg-a">
          <path className="la-person-walking-stick-playful__fx-limb-s" d="M9.5 14L12.3 17.3" />
          <path className="la-person-walking-stick-playful__fx-limb-leg-a2" d="M12.3 17.3L14.8 20.8" />
        </g>
        <g className="la-person-walking-stick-playful__fx-limb-leg-b">
          <path className="la-person-walking-stick-playful__fx-limb-s" d="M9.5 14L7 17.5" />
          <path className="la-person-walking-stick-playful__fx-limb-leg-b2" d="M7 17.5L4.2 20.8" />
        </g>
        <path className="la-person-walking-stick-playful__fx-limb-torso" d="M11 8L9.5 14" />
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
