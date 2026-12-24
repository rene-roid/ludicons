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
.la-person-playful:hover .la-person-playful__fx-limb, .la-person-playful.la-on .la-person-playful__fx-limb { animation: la-person-playful-limb 1.4s both; }
.la-person-playful:hover .la-person-playful__joined, .la-person-playful.la-on .la-person-playful__joined { animation: la-person-playful-joined 1.4s both; }
.la-person-playful:hover .la-person-playful__arm-a, .la-person-playful.la-on .la-person-playful__arm-a { animation: la-person-playful-arm-a 1.4s linear both; }
.la-person-playful:hover .la-person-playful__arm-b, .la-person-playful.la-on .la-person-playful__arm-b { animation: la-person-playful-arm-b 1.4s linear both; }
.la-person-playful:hover .la-person-playful__leg-a, .la-person-playful.la-on .la-person-playful__leg-a { animation: la-person-playful-leg-a 1.4s linear both; }
.la-person-playful:hover .la-person-playful__leg-b, .la-person-playful.la-on .la-person-playful__leg-b { animation: la-person-playful-leg-b 1.4s linear both; }
.la-person-playful:hover .la-person-playful__torso, .la-person-playful.la-on .la-person-playful__torso { animation: la-person-playful-torso 1.4s linear both; }
.la-person-playful:hover .la-person-playful__head, .la-person-playful.la-on .la-person-playful__head { animation: la-person-playful-head 1.4s linear both; }
.la-person-playful:hover .la-person-playful__fx-note-l, .la-person-playful.la-on .la-person-playful__fx-note-l { animation: la-person-playful-note-l 1.4s both; }
.la-person-playful:hover .la-person-playful__fx-note-r, .la-person-playful.la-on .la-person-playful__fx-note-r { animation: la-person-playful-note-r 1.4s both; }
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
  0% { d: path('M12 8L13.9 9Q15.3 9.7 16 11.1L17 13'); }
  4.29% { d: path('M12 9.4L14 8.7Q15.5 8.3 16 9.8L16.6 11.8'); }
  7.14% { d: path('M12 9.6L13.9 8.8Q15.4 8.1 15.9 9.6L16.6 11.6'); }
  8.57% { d: path('M11.7 8.9L12.5 7Q13.2 5.5 14.8 5.7L16.8 5.9'); }
  10% { d: path('M11.6 8.7L12.6 6.9Q13.5 5.5 14.9 5L16.9 4.2'); }
  11.43% { d: path('M11.5 8.7L12.8 7Q13.8 5.7 15.1 4.9L16.9 3.8'); }
  21.43% { d: path('M11.5 8.7L12.9 7.1Q14 5.9 15.3 4.9L16.9 3.7'); }
  22.86% { d: path('M11.6 8.6L12.5 6.8Q13.2 5.3 14.8 4.9L16.8 4.3'); }
  24.29% { d: path('M11.9 8.6L12.6 6.6Q13.1 5.1 14.4 6L16.1 7.3'); }
  25.71% { d: path('M12.2 8.6L14 7.5Q15.4 6.7 15.4 8.3L15.4 10.4'); }
  27.14% { d: path('M12.4 8.6L14.5 8.5Q16.1 8.4 15.6 9.9L15.1 12'); }
  30% { d: path('M12.5 8.7L14.5 9.1Q16.1 9.5 15.5 11L14.9 13'); }
  38.57% { d: path('M12.5 8.7L14.5 9.2Q16.1 9.6 15.5 11.1L14.9 13.1'); }
  40% { d: path('M12.4 8.6L14.5 8.8Q16.1 8.8 15.6 10.4L15 12.4'); }
  41.43% { d: path('M12.1 8.6L13.5 7Q14.5 5.8 15 7.4L15.7 9.4'); }
  42.86% { d: path('M11.8 8.6L12.4 6.6Q12.8 5.1 14.4 5.6L16.4 6.2'); }
  44.29% { d: path('M11.6 8.6L12.4 6.7Q13 5.2 14.6 5L16.7 4.7'); }
  47.14% { d: path('M11.5 8.7L12.9 7Q13.9 5.8 15.2 4.9L16.9 3.7'); }
  55.71% { d: path('M11.5 8.7L12.9 7.1Q14 5.9 15.3 4.9L16.9 3.7'); }
  57.14% { d: path('M11.6 8.6L12.5 6.8Q13.2 5.3 14.8 4.9L16.8 4.3'); }
  58.57% { d: path('M11.9 8.6L12.6 6.6Q13.1 5.1 14.4 6L16.1 7.3'); }
  60% { d: path('M12.2 8.6L14 7.5Q15.4 6.7 15.4 8.3L15.4 10.4'); }
  61.43% { d: path('M12.4 8.6L14.5 8.5Q16.1 8.4 15.6 9.9L15.1 12'); }
  64.29% { d: path('M12.5 8.7L14.5 9.1Q16.1 9.5 15.5 11L14.9 13'); }
  72.86% { d: path('M12.5 8.7L14.5 9.2Q16.1 9.6 15.5 11.1L14.9 13.1'); }
  74.29% { d: path('M12.1 9.4L14.1 8.7Q15.6 8.3 15.9 9.8L16.2 11.9'); }
  75.71% { d: path('M12 9.6L13.9 8.8Q15.4 8.1 15.9 9.6L16.6 11.6'); }
  77.14% { d: path('M12 8.3L12.7 6.3Q13.3 4.8 14.8 5.2L16.9 5.6'); }
  78.57% { d: path('M12 7.9L12.8 6Q13.3 4.5 14.9 4.2L17 3.8'); }
  82.14% { d: path('M12 7.8L12.9 5.9Q13.5 4.4 15 3.9L17 3.2'); }
  88.57% { d: path('M12 7.8L12.8 5.9Q13.5 4.4 15 3.9L17 3.3'); }
  90% { d: path('M12 7.8L12.7 5.9Q13.3 4.4 14.9 4.3L17 4.3'); }
  91.43% { d: path('M12 7.9L13.2 6.2Q14.1 4.8 15.4 5.8L17 7.1'); }
  92.86% { d: path('M12 7.9L13.9 7.1Q15.4 6.5 16.1 8L17 9.9'); }
  94.29% { d: path('M12 8L14.1 8Q15.7 8 16.3 9.5L17 11.5'); }
  97.14% { d: path('M12 8L13.9 8.8Q15.4 9.5 16.1 10.9L17 12.8'); }
  100% { d: path('M12 8L13.9 9Q15.3 9.7 16 11.1L17 13'); }
}
@keyframes la-person-playful-arm-b {
  0% { d: path('M12 8L10.1 9Q8.7 9.7 8 11.1L7 13'); }
  4.29% { d: path('M12 9.4L10 8.7Q8.5 8.3 8 9.8L7.4 11.8'); }
  7.14% { d: path('M12 9.6L10.1 8.8Q8.6 8.1 8.1 9.6L7.4 11.6'); }
  8.57% { d: path('M11.7 8.9L9.6 9Q8 9 8.3 10.6L8.6 12.6'); }
  10% { d: path('M11.6 8.7L9.5 9.1Q7.9 9.4 8.4 10.9L9 13'); }
  21.43% { d: path('M11.5 8.7L9.5 9.2Q7.9 9.6 8.5 11.1L9.1 13.1'); }
  22.86% { d: path('M11.6 8.6L9.5 8.8Q7.9 8.8 8.4 10.4L9 12.4'); }
  24.29% { d: path('M11.9 8.6L10.5 7Q9.5 5.8 9 7.4L8.3 9.4'); }
  25.71% { d: path('M12.2 8.6L11.6 6.6Q11.2 5.1 9.6 5.6L7.6 6.2'); }
  27.14% { d: path('M12.4 8.6L11.6 6.7Q11 5.2 9.4 5L7.3 4.7'); }
  30.71%, 38.57% { d: path('M12.5 8.7L11.1 7.1Q10 5.9 8.7 4.9L7.1 3.7'); }
  40% { d: path('M12.4 8.6L11.5 6.8Q10.8 5.3 9.2 4.9L7.2 4.3'); }
  41.43% { d: path('M12.1 8.6L11.4 6.6Q10.9 5.1 9.6 6L7.9 7.3'); }
  42.86% { d: path('M11.8 8.6L10 7.5Q8.6 6.7 8.6 8.3L8.6 10.4'); }
  44.29% { d: path('M11.6 8.6L9.5 8.5Q7.9 8.4 8.4 9.9L8.9 12'); }
  47.86%, 55.71% { d: path('M11.5 8.7L9.5 9.2Q7.9 9.6 8.5 11.1L9.1 13.1'); }
  57.14% { d: path('M11.6 8.6L9.5 8.8Q7.9 8.8 8.4 10.4L9 12.4'); }
  58.57% { d: path('M11.9 8.6L10.5 7Q9.5 5.8 9 7.4L8.3 9.4'); }
  60% { d: path('M12.2 8.6L11.6 6.6Q11.2 5.1 9.6 5.6L7.6 6.2'); }
  61.43% { d: path('M12.4 8.6L11.6 6.7Q11 5.2 9.4 5L7.3 4.7'); }
  62.86% { d: path('M12.4 8.7L11.3 6.9Q10.5 5.5 9 4.8L7.1 4'); }
  65%, 72.86% { d: path('M12.5 8.7L11.1 7.1Q10 5.9 8.7 4.9L7.1 3.7'); }
  74.29% { d: path('M12.1 9.4L10.6 7.9Q9.5 6.8 8.5 8.1L7.3 9.8'); }
  75.71% { d: path('M12 9.6L10.1 8.8Q8.6 8.1 8.1 9.6L7.4 11.6'); }
  77.14% { d: path('M12 8.3L11.3 6.3Q10.7 4.8 9.2 5.2L7.1 5.6'); }
  78.57% { d: path('M12 7.9L11.2 6Q10.7 4.5 9.1 4.2L7 3.8'); }
  82.14% { d: path('M12 7.8L11.1 5.9Q10.5 4.4 9 3.9L7 3.2'); }
  88.57% { d: path('M12 7.8L11.2 5.9Q10.5 4.4 9 3.9L7 3.3'); }
  90% { d: path('M12 7.8L11.3 5.9Q10.7 4.4 9.1 4.3L7 4.3'); }
  91.43% { d: path('M12 7.9L10.8 6.2Q9.9 4.8 8.6 5.8L7 7.1'); }
  92.86% { d: path('M12 7.9L10.1 7.1Q8.6 6.5 7.9 8L7 9.9'); }
  94.29% { d: path('M12 8L9.9 8Q8.3 8 7.7 9.5L7 11.5'); }
  97.14% { d: path('M12 8L10.1 8.8Q8.6 9.5 7.9 10.9L7 12.8'); }
  100% { d: path('M12 8L10.1 9Q8.7 9.7 8 11.1L7 13'); }
}
@keyframes la-person-playful-leg-a {
  0% { d: path('M12 14L13.6 15.8Q14.6 17 14.8 18.6L15 21'); }
  4.29% { d: path('M12 15.4L14.2 16.4Q15.6 17.1 15.4 18.6L15 21'); }
  7.14% { d: path('M12 15.6L14.2 16.5Q15.7 17.1 15.4 18.6L15 21'); }
  8.57% { d: path('M11.1 14.9L13.1 16.2Q14.4 17.1 14.8 18.7L15.3 21'); }
  11.43% { d: path('M10.7 14.6L12.4 16.3Q13.5 17.5 14.3 18.9L15.4 21'); }
  21.43% { d: path('M10.7 14.6L12.3 16.3Q13.4 17.5 14.2 18.9L15.4 21'); }
  22.86% { d: path('M10.9 14.6L12.6 16.2Q13.8 17.3 14.4 18.8L15.4 21'); }
  25.71% { d: path('M12.6 14.6L14.5 16.1Q15.7 17 15.5 18.6L15.1 21'); }
  30.71% { d: path('M13.3 14.6L15.1 16.2Q16.3 17.2 15.8 18.7L15 21'); }
  40% { d: path('M13.1 14.6L15 16.1Q16.2 17.2 15.7 18.7L15 21'); }
  42.86% { d: path('M11.4 14.6L13.3 16.1Q14.6 17.1 14.9 18.6L15.3 21'); }
  47.86%, 55.71% { d: path('M10.7 14.6L12.3 16.3Q13.4 17.5 14.2 18.9L15.4 21'); }
  57.14% { d: path('M10.9 14.6L12.6 16.2Q13.8 17.3 14.4 18.8L15.4 21'); }
  60% { d: path('M12.6 14.6L14.5 16.1Q15.7 17 15.5 18.6L15.1 21'); }
  64.29%, 72.86% { d: path('M13.3 14.6L15.1 16.2Q16.3 17.2 15.8 18.7L15 21'); }
  75.71% { d: path('M12 15.6L14.2 16.5Q15.7 17.1 15.4 18.6L15 21'); }
  77.14% { d: path('M12 14.3L13.7 16Q14.9 17.1 15.2 18.7L15.7 21'); }
  78.57% { d: path('M12 13.9L13.3 16Q14.1 17.3 14.8 18.8L15.9 20.9'); }
  88.57% { d: path('M12 13.8L13.3 15.8Q14.1 17.2 14.8 18.6L15.9 20.8'); }
  100% { d: path('M12 14L13.6 15.8Q14.6 17 14.8 18.6L15 21'); }
}
@keyframes la-person-playful-leg-b {
  0% { d: path('M12 14L10.4 15.8Q9.4 17 9.2 18.6L9 21'); }
  5.71%, 7.14% { d: path('M12 15.6L9.8 16.5Q8.3 17.1 8.6 18.6L9 21'); }
  10% { d: path('M10.8 14.7L8.9 16.2Q7.7 17.2 8.2 18.7L9 21'); }
  13.57% { d: path('M10.7 14.6L8.9 16.2Q7.7 17.2 8.2 18.7L9 21'); }
  22.86% { d: path('M10.9 14.6L9 16.1Q7.8 17.2 8.3 18.7L9 21'); }
  25.71% { d: path('M12.6 14.6L10.7 16.1Q9.4 17.1 9.1 18.6L8.7 21'); }
  30.71%, 38.57% { d: path('M13.3 14.6L11.7 16.3Q10.6 17.5 9.8 18.9L8.6 21'); }
  40% { d: path('M13.1 14.6L11.4 16.2Q10.2 17.3 9.6 18.8L8.6 21'); }
  42.86% { d: path('M11.4 14.6L9.5 16.1Q8.3 17 8.5 18.6L8.9 21'); }
  47.14% { d: path('M10.7 14.6L8.9 16.2Q7.7 17.2 8.2 18.7L9 21'); }
  57.14% { d: path('M10.9 14.6L9 16.1Q7.8 17.2 8.3 18.7L9 21'); }
  60% { d: path('M12.6 14.6L10.7 16.1Q9.4 17.1 9.1 18.6L8.7 21'); }
  64.29% { d: path('M13.3 14.6L11.6 16.3Q10.5 17.5 9.8 18.9L8.6 21'); }
  72.86% { d: path('M13.3 14.6L11.7 16.3Q10.6 17.5 9.8 18.9L8.6 21'); }
  74.29% { d: path('M12.3 15.4L10.1 16.4Q8.6 17 8.7 18.6L8.9 21'); }
  75.71% { d: path('M12 15.6L9.8 16.5Q8.3 17.1 8.6 18.6L9 21'); }
  77.14% { d: path('M12 14.3L10.3 16Q9.1 17.1 8.8 18.7L8.3 21'); }
  78.57% { d: path('M12 13.9L10.7 16Q9.9 17.3 9.2 18.8L8.1 20.9'); }
  88.57% { d: path('M12 13.8L10.7 15.8Q9.9 17.2 9.2 18.6L8.1 20.8'); }
  100% { d: path('M12 14L10.4 15.8Q9.4 17 9.2 18.6L9 21'); }
}
@keyframes la-person-playful-torso {
  0% { d: path('M12 8L12 14'); }
  4.29% { d: path('M12 9.4L12 15.4'); }
  7.14% { d: path('M12 9.6L12 15.6'); }
  8.57% { d: path('M11.7 8.9L11.1 14.9'); }
  13.57% { d: path('M11.5 8.7L10.7 14.6'); }
  22.86% { d: path('M11.6 8.6L10.9 14.6'); }
  25.71% { d: path('M12.2 8.6L12.6 14.6'); }
  30% { d: path('M12.5 8.7L13.3 14.6'); }
  40% { d: path('M12.4 8.6L13.1 14.6'); }
  42.86% { d: path('M11.8 8.6L11.4 14.6'); }
  47.14% { d: path('M11.5 8.7L10.7 14.6'); }
  57.14% { d: path('M11.6 8.6L10.9 14.6'); }
  60% { d: path('M12.2 8.6L12.6 14.6'); }
  64.29%, 72.86% { d: path('M12.5 8.7L13.3 14.6'); }
  75.71% { d: path('M12 9.6L12 15.6'); }
  77.14% { d: path('M12 8.3L12 14.3'); }
  80% { d: path('M12 7.8L12 13.8'); }
  100% { d: path('M12 8L12 14'); }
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
@media (prefers-reduced-motion: reduce) { .la-person-playful .la-person-playful__fx-limb, .la-person-playful .la-person-playful__joined, .la-person-playful .la-person-playful__arm-a, .la-person-playful .la-person-playful__arm-b, .la-person-playful .la-person-playful__leg-a, .la-person-playful .la-person-playful__leg-b, .la-person-playful .la-person-playful__torso, .la-person-playful .la-person-playful__head, .la-person-playful .la-person-playful__fx-note-l, .la-person-playful .la-person-playful__fx-note-r { animation: none !important; } }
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
        <path className="la-person-playful__fx-limb-s la-person-playful__arm-a" d="M12 8L13.9 9Q15.3 9.7 16 11.1L17 13" />
        <path className="la-person-playful__fx-limb-s la-person-playful__arm-b" d="M12 8L10.1 9Q8.7 9.7 8 11.1L7 13" />
        <path className="la-person-playful__fx-limb-s la-person-playful__leg-a" d="M12 14L13.6 15.8Q14.6 17 14.8 18.6L15 21" />
        <path className="la-person-playful__fx-limb-s la-person-playful__leg-b" d="M12 14L10.4 15.8Q9.4 17 9.2 18.6L9 21" />
        <path className="la-person-playful__fx-limb-s la-person-playful__torso" d="M12 8L12 14" />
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
