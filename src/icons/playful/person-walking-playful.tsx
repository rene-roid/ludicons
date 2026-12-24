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
.la-person-walking-playful .la-person-walking-playful__fx-limb, .la-person-walking-playful .la-person-walking-playful__fx-dog-leg-a, .la-person-walking-playful .la-person-walking-playful__fx-dog-leg-b, .la-person-walking-playful .la-person-walking-playful__fx-leash, .la-person-walking-playful .la-person-walking-playful__fx-leash-s { opacity: 0; }
.la-person-walking-playful .la-person-walking-playful__fx-dog { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-person-walking-playful .la-person-walking-playful__fx-dog-tail { transform-box: view-box; transform-origin: -3.6px -3.8px; opacity: 0; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-limb, .la-person-walking-playful.la-on .la-person-walking-playful__fx-limb { animation: la-person-walking-playful-limb 1.55s both; }
.la-person-walking-playful:hover .la-person-walking-playful__joined, .la-person-walking-playful.la-on .la-person-walking-playful__joined { animation: la-person-walking-playful-joined 1.55s both; }
.la-person-walking-playful:hover .la-person-walking-playful__arm-a, .la-person-walking-playful.la-on .la-person-walking-playful__arm-a { animation: la-person-walking-playful-arm-a 1.55s linear both; }
.la-person-walking-playful:hover .la-person-walking-playful__arm-b, .la-person-walking-playful.la-on .la-person-walking-playful__arm-b { animation: la-person-walking-playful-arm-b 1.55s linear both; }
.la-person-walking-playful:hover .la-person-walking-playful__leg-a, .la-person-walking-playful.la-on .la-person-walking-playful__leg-a { animation: la-person-walking-playful-leg-a 1.55s linear both; }
.la-person-walking-playful:hover .la-person-walking-playful__leg-b, .la-person-walking-playful.la-on .la-person-walking-playful__leg-b { animation: la-person-walking-playful-leg-b 1.55s linear both; }
.la-person-walking-playful:hover .la-person-walking-playful__torso, .la-person-walking-playful.la-on .la-person-walking-playful__torso { animation: la-person-walking-playful-torso 1.55s linear both; }
.la-person-walking-playful:hover .la-person-walking-playful__head, .la-person-walking-playful.la-on .la-person-walking-playful__head { animation: la-person-walking-playful-head 1.55s linear both; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-dog, .la-person-walking-playful.la-on .la-person-walking-playful__fx-dog { animation: la-person-walking-playful-dog 1.55s both; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-dog-leg-a, .la-person-walking-playful.la-on .la-person-walking-playful__fx-dog-leg-a { animation: la-person-walking-playful-dog-leg-a 0.1s 0.13s 11 both; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-dog-leg-b, .la-person-walking-playful.la-on .la-person-walking-playful__fx-dog-leg-b { animation: la-person-walking-playful-dog-leg-b 0.1s 0.13s 11 both; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-dog-tail, .la-person-walking-playful.la-on .la-person-walking-playful__fx-dog-tail { animation: la-person-walking-playful-dog-tail 1.55s both; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-leash, .la-person-walking-playful.la-on .la-person-walking-playful__fx-leash { animation: la-person-walking-playful-leash 1.55s both; }
.la-person-walking-playful:hover .la-person-walking-playful__fx-leash-s, .la-person-walking-playful.la-on .la-person-walking-playful__fx-leash-s { animation: la-person-walking-playful-leash-s 1.55s linear both; }
@keyframes la-person-walking-playful-limb {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.06% { opacity: 1; animation-timing-function: steps(1, end); }
  99.87%, 100% { opacity: 0; }
}
@keyframes la-person-walking-playful-joined {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.06% { opacity: 0; animation-timing-function: steps(1, end); }
  99.87%, 100% { opacity: 1; }
}
@keyframes la-person-walking-playful-arm-a {
  0% { d: path('M13 8L13.7 10.2Q14.1 11.7 15.7 11.8L18 12'); }
  14.19% { d: path('M9 7.8L9.6 10Q10 11.6 11.6 11.5L13.9 11.4'); }
  41.29% { d: path('M8.7 7.8L9.3 10Q9.7 11.6 11.3 11.5L13.6 11.4'); }
  43.87% { d: path('M6 9.1L8.1 10.2Q9.5 11 10.9 11.6L13 12.5'); }
  49.03% { d: path('M5.6 9.4L7.6 10.4Q9.1 11.2 10.5 11.8L12.7 12.6'); }
  76.13% { d: path('M7.6 9L9.6 10.1Q11 10.8 12.5 11.4L14.6 12.3'); }
  86.45% { d: path('M12 8.1L12.9 10.2Q13.5 11.7 15.1 11.8L17.4 12'); }
  100% { d: path('M13 8L13.7 10.2Q14.1 11.7 15.7 11.8L18 12'); }
}
@keyframes la-person-walking-playful-arm-b {
  0% { d: path('M13 8L10.7 8.4Q9.2 8.7 8.3 10.1L7 12'); }
  5.16% { d: path('M11.9 7.5L9.6 7.9Q8.1 8.2 8.6 9.8L9.3 12'); }
  10.32% { d: path('M9.7 7.6L8.8 9.7Q8.1 11.2 9.7 11.7L11.9 12.4'); }
  13.74% { d: path('M9.1 7.8L8.8 10.1Q8.7 11.7 10.2 12.1L12.5 12.6'); }
  17.23% { d: path('M8.8 7.6L8 9.7Q7.4 11.2 8.9 11.7L11.1 12.4'); }
  21.94% { d: path('M8.7 7.4L6.7 8.5Q5.3 9.2 6.2 10.5L7.6 12.3'); }
  25.81% { d: path('M8.7 7.8L6.5 8.4Q5 8.9 5.2 10.5L5.4 12.7'); }
  28.39% { d: path('M8.7 7.8L6.5 8.5Q5 8.9 5.1 10.5L5.2 12.8'); }
  33.55% { d: path('M8.7 7.4L6.8 8.6Q5.4 9.4 6.4 10.6L8 12.3'); }
  37.87% { d: path('M8.7 7.6L8 9.8Q7.4 11.3 8.9 11.7L11.1 12.4'); }
  41.29% { d: path('M8.7 7.8L8.5 10.1Q8.4 11.7 9.9 12.1L12.1 12.6'); }
  43.87% { d: path('M6 9.1L4.4 10.7Q3.3 11.8 4.8 12.3L7 13'); }
  46.45% { d: path('M5.6 9.3L3.3 9.1Q1.8 8.9 2.7 10.2L4.1 12'); }
  49.03% { d: path('M5.6 9.4L3.7 8.1Q2.4 7.2 2.1 8.7L1.6 11'); }
  76.13% { d: path('M7.6 9L5.6 7.8Q4.3 6.9 3.9 8.5L3.5 10.7'); }
  86.45% { d: path('M12 8.1L9.7 8.2Q8.1 8.3 7.4 9.7L6.3 11.7'); }
  100% { d: path('M13 8L10.7 8.4Q9.2 8.7 8.3 10.1L7 12'); }
}
@keyframes la-person-walking-playful-leg-a {
  0% { d: path('M11.5 14L13.9 15.8Q15.2 16.8 15.8 18.2L17 21'); }
  3.87% { d: path('M11.2 13.7L13.5 15.6Q14.8 16.6 14.3 18.1L13.5 21'); }
  9.03% { d: path('M9.3 13.6L10.6 16.4Q11.3 17.8 10.2 18.9L8 21'); }
  13.74% { d: path('M8.5 14L8.7 17Q8.8 18.6 7.4 19.4L4.8 21'); }
  17.23% { d: path('M8.3 13.8L9.5 16.5Q10.1 18 8.6 18.5L5.7 19.4'); }
  21.94% { d: path('M8.2 13.6L10.8 15.1Q12.2 15.9 11 17L8.8 19'); }
  25.81% { d: path('M8.2 13.9L11 15Q12.5 15.6 12.2 17.2L11.7 20.1'); }
  27.1% { d: path('M8.2 14L10.8 15.4Q12.2 16.2 12 17.8L11.7 20.8'); }
  41.29% { d: path('M8.2 14L8.5 17Q8.6 18.6 7.3 19.4L4.7 21'); }
  42.58% { d: path('M7.7 14.8L8.6 17.7Q9 19.2 7.6 19.8L4.8 21'); }
  45.16% { d: path('M7.4 15.2L10.2 16.4Q11.7 17.1 10.8 18.4L9.3 21'); }
  47.74% { d: path('M7.4 15.3L10.3 16.1Q11.8 16.5 11.4 18.1L10.7 21'); }
  73.55% { d: path('M8.8 15.1L11.7 16Q13.2 16.5 12.9 18.1L12.2 21'); }
  82.58% { d: path('M10.3 14.5L13.2 15.1Q14.8 15.4 14.7 17L14.6 20'); }
  90.32% { d: path('M11.3 14.1L13.8 15.7Q15.2 16.5 15.7 18L16.7 20.9'); }
  100% { d: path('M11.5 14L13.9 15.8Q15.2 16.8 15.8 18.2L17 21'); }
}
@keyframes la-person-walking-playful-leg-b {
  0% { d: path('M11.5 14L10.3 16.8Q9.7 18.2 8.4 19.2L6 21'); }
  3.42% { d: path('M11.2 13.8L11.6 16.8Q11.8 18.3 10.3 18.7L7.4 19.4'); }
  6.45% { d: path('M10.3 13.6L12.4 15.7Q13.5 16.8 12.1 17.6L9.6 19.1'); }
  11.61% { d: path('M8.8 13.9L11.6 14.9Q13.1 15.4 12.9 17L12.4 19.9'); }
  13.74% { d: path('M8.5 14L11.1 15.6Q12.4 16.4 12.3 18L12.2 21'); }
  27.55% { d: path('M8.2 14L8.5 17Q8.6 18.6 7.3 19.4L4.7 21'); }
  30.97% { d: path('M8.2 13.8L9.4 16.5Q10 18 8.5 18.5L5.7 19.4'); }
  34.84% { d: path('M8.2 13.6L10.6 15.3Q11.9 16.3 10.6 17.2L8.3 19.1'); }
  40% { d: path('M8.2 14L11 15.2Q12.4 15.8 12.2 17.4L11.7 20.3'); }
  47.74% { d: path('M7.4 15.3L10 16.7Q11.4 17.5 10.4 18.7L8.4 21'); }
  73.55% { d: path('M8.8 15.1L11.4 16.6Q12.7 17.5 11.7 18.7L9.8 21'); }
  85.16% { d: path('M10.8 14.3L11.7 17.1Q12.2 18.7 10.7 19.1L7.8 20'); }
  90.32% { d: path('M11.3 14.1L10.6 17Q10.2 18.6 8.8 19.4L6.3 20.9'); }
  100% { d: path('M11.5 14L10.3 16.8Q9.7 18.2 8.4 19.2L6 21'); }
}
@keyframes la-person-walking-playful-torso {
  0% { d: path('M13 8L11.5 14'); }
  14.19% { d: path('M9 7.8L8.5 14'); }
  41.29% { d: path('M8.7 7.8L8.2 14'); }
  43.87% { d: path('M6 9.1L7.5 15.1'); }
  49.03% { d: path('M5.6 9.4L7.4 15.3'); }
  76.13% { d: path('M7.6 9L8.9 15.1'); }
  86.45% { d: path('M12 8.1L11 14.2'); }
  100% { d: path('M13 8L11.5 14'); }
}
@keyframes la-person-walking-playful-head {
  0% { transform: none; }
  13.74% { transform: translate(-4.6px, -.3px); }
  41.29% { transform: translate(-4.9px, -.3px); }
  42.58% { transform: translate(-7.7px, .6px); }
  43.87% { transform: translate(-9px, 1.1px); }
  49.03% { transform: translate(-9.6px, 1.4px); }
  74.84% { transform: translate(-7.6px, 1.1px); }
  86.45% { transform: translate(-1.3px, .1px); }
  100% { transform: none; }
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
  0% { opacity: 1; d: path('M-2.4-2.8-1.2-.7M1.3-2.8 2.5-.7'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { opacity: 1; d: path('M-2.4-2.8-3.6-.7M1.3-2.8 .1-.7'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { opacity: 1; d: path('M-2.4-2.8-1.2-.7M1.3-2.8 2.5-.7'); }
}
@keyframes la-person-walking-playful-dog-leg-b {
  0% { opacity: 1; d: path('M-2.4-2.8-3.6-.7M1.3-2.8 .1-.7'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { opacity: 1; d: path('M-2.4-2.8-1.2-.7M1.3-2.8 2.5-.7'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { opacity: 1; d: path('M-2.4-2.8-3.6-.7M1.3-2.8 .1-.7'); }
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
  73.55%, 100% { opacity: 0; }
}
@keyframes la-person-walking-playful-leash-s {
  0% { opacity: 1; d: path('M18 12Q19 17.1 20 17.4'); }
  3.42% { opacity: 1; d: path('M17.6 11.7Q18.8 16.9 20 17.4'); }
  9.03% { opacity: 1; d: path('M15 11.2Q17.5 16.7 20 17.4'); }
  13.74% { opacity: 1; d: path('M14 11.4Q17 16.8 20 17.4'); }
  41.29% { opacity: 1; d: path('M13.6 11.4Q16.8 16.8 20 17.4'); }
  42.58% { opacity: 1; d: path('M13.2 12.1Q16.4 15 19.6 16.8'); }
  43.87% { opacity: 1; d: path('M13 12.5Q16.3 14.6 19.5 16.5'); }
  49.03% { opacity: 1; d: path('M12.7 12.6Q16 14.5 19.4 16.4'); }
  74.84% { opacity: 1; d: path('M14.5 12.3Q16.9 14.4 19.4 16.4'); }
  86.45% { opacity: 1; d: path('M17.4 12Q18.4 14.2 19.4 16.4'); }
  100% { opacity: 1; d: path('M18 12Q18.7 14.2 19.4 16.4'); }
}
@media (prefers-reduced-motion: reduce) { .la-person-walking-playful .la-person-walking-playful__fx-limb, .la-person-walking-playful .la-person-walking-playful__joined, .la-person-walking-playful .la-person-walking-playful__arm-a, .la-person-walking-playful .la-person-walking-playful__arm-b, .la-person-walking-playful .la-person-walking-playful__leg-a, .la-person-walking-playful .la-person-walking-playful__leg-b, .la-person-walking-playful .la-person-walking-playful__torso, .la-person-walking-playful .la-person-walking-playful__head, .la-person-walking-playful .la-person-walking-playful__fx-dog, .la-person-walking-playful .la-person-walking-playful__fx-dog-leg-a, .la-person-walking-playful .la-person-walking-playful__fx-dog-leg-b, .la-person-walking-playful .la-person-walking-playful__fx-dog-tail, .la-person-walking-playful .la-person-walking-playful__fx-leash, .la-person-walking-playful .la-person-walking-playful__fx-leash-s { animation: none !important; } }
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
        <path className="la-person-walking-playful__fx-limb-s la-person-walking-playful__arm-a" d="M13 8L13.7 10.2Q14.1 11.7 15.7 11.8L18 12" />
        <path className="la-person-walking-playful__fx-limb-s la-person-walking-playful__arm-b" d="M13 8L10.7 8.4Q9.2 8.7 8.3 10.1L7 12" />
        <path className="la-person-walking-playful__fx-limb-s la-person-walking-playful__leg-a" d="M11.5 14L13.9 15.8Q15.2 16.8 15.8 18.2L17 21" />
        <path className="la-person-walking-playful__fx-limb-s la-person-walking-playful__leg-b" d="M11.5 14L10.3 16.8Q9.7 18.2 8.4 19.2L6 21" />
        <path className="la-person-walking-playful__fx-limb-s la-person-walking-playful__torso" d="M13 8L11.5 14" />
      </g>
      <g className="la-person-walking-playful__fx-leash">
        <path className="la-person-walking-playful__fx-leash-s" strokeWidth={1} d="M18 12Q19 17.1 20 17.4" />
      </g>
      <g className="la-person-walking-playful__fx-dog">
        <path className="la-person-walking-playful__fx-dog-body" strokeWidth={2.6} d="M-2.6-3.3H1.1" />
        <path className="la-person-walking-playful__fx-dog-face" strokeWidth={1.9} d="M2.3-5.1H4.1" />
        <path className="la-person-walking-playful__fx-dog-ear" strokeWidth={1.3} d="M1.9-6.7 1.9-5" />
        <path className="la-person-walking-playful__fx-dog-tail" strokeWidth={1.2} d="M-3.6-3.8-4.6-5.9" />
        <path className="la-person-walking-playful__fx-dog-leg-a" strokeWidth={1.3} d="M-2.4-2.8-2.4-.7M1.3-2.8 1.3-.7" />
        <path className="la-person-walking-playful__fx-dog-leg-b" strokeWidth={1.3} d="M-2.4-2.8-2.4-.7M1.3-2.8 1.3-.7" />
      </g>
    </svg>
  )
}

export default PersonWalkingPlayfulIcon
