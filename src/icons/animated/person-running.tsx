import type { SVGProps } from 'react'

export interface PersonRunningIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// First over the line: two hard strides, and as the figure comes up to the finish the tape is stretched across; the chest goes through it, both arms fly
// up, and the broken tape flutters out behind: a winner. Then the arms come down and it is back in its stride.
// Lucide joins the torso with one leg and both arms with each other, so stand-in limbs take over, computed so that the standing foot stays on the
// ground.
const css = `
.la-person-running .la-person-running__fx-limb, .la-person-running .la-person-running__fx-tape, .la-person-running .la-person-running__fx-tail { opacity: 0; }
.la-person-running:hover .la-person-running__fx-limb, .la-person-running.la-on .la-person-running__fx-limb { animation: la-person-running-limb 1.5s both; }
.la-person-running:hover .la-person-running__joined, .la-person-running.la-on .la-person-running__joined { animation: la-person-running-joined 1.5s both; }
.la-person-running:hover .la-person-running__arm-a, .la-person-running.la-on .la-person-running__arm-a { animation: la-person-running-arm-a 1.5s linear both; }
.la-person-running:hover .la-person-running__arm-b, .la-person-running.la-on .la-person-running__arm-b { animation: la-person-running-arm-b 1.5s linear both; }
.la-person-running:hover .la-person-running__leg-a, .la-person-running.la-on .la-person-running__leg-a { animation: la-person-running-leg-a 1.5s linear both; }
.la-person-running:hover .la-person-running__leg-b, .la-person-running.la-on .la-person-running__leg-b { animation: la-person-running-leg-b 1.5s linear both; }
.la-person-running:hover .la-person-running__torso, .la-person-running.la-on .la-person-running__torso { animation: la-person-running-torso 1.5s linear both; }
.la-person-running:hover .la-person-running__head, .la-person-running.la-on .la-person-running__head { animation: la-person-running-head 1.5s linear both; }
.la-person-running:hover .la-person-running__fx-tape, .la-person-running.la-on .la-person-running__fx-tape { animation: la-person-running-tape 1.5s both; }
.la-person-running:hover .la-person-running__fx-tail, .la-person-running.la-on .la-person-running__fx-tail { animation: la-person-running-tail 1.5s both; }
@keyframes la-person-running-limb {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.07% { opacity: 1; animation-timing-function: steps(1, end); }
  99.87%, 100% { opacity: 0; }
}
@keyframes la-person-running-joined {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.07% { opacity: 0; animation-timing-function: steps(1, end); }
  99.87%, 100% { opacity: 1; }
}
@keyframes la-person-running-arm-a {
  0% { d: path('M12 8L14 9.4Q15.4 10.4 16.9 10.6L19 11'); }
  2.67% { d: path('M12 7.8L13.5 9.8Q14.4 11.1 16 11L18.1 10.9'); }
  5.33% { d: path('M12 7.4L12.1 9.9Q12.1 11.5 13.7 11.2L15.8 10.9'); }
  9.33% { d: path('M12 7.5L9.8 8.7Q8.4 9.4 9.7 10.4L11.3 11.7'); }
  13.33% { d: path('M12 8L9.6 8.6Q8 9 8.4 10.5L8.9 12.6'); }
  16% { d: path('M12 7.9L9.6 8.5Q8 8.9 8.6 10.4L9.3 12.4'); }
  18.67% { d: path('M12 7.5L9.8 8.7Q8.4 9.4 9.7 10.4L11.3 11.7'); }
  22.4% { d: path('M12 7.4L11.9 9.9Q11.8 11.5 13.4 11.2L15.5 10.9'); }
  25.33% { d: path('M12 7.8L13.5 9.8Q14.4 11.1 16 11L18.1 10.9'); }
  29.33% { d: path('M12 7.9L13.9 9.6Q15.1 10.6 16.7 10.8L18.8 11'); }
  33.6% { d: path('M12 7.4L11.9 9.9Q11.8 11.5 13.4 11.2L15.5 10.9'); }
  37.33% { d: path('M12 7.5L9.8 8.7Q8.4 9.4 9.7 10.4L11.3 11.7'); }
  41.33% { d: path('M12 8L9.6 8.6Q8 9 8.4 10.5L8.9 12.6'); }
  44% { d: path('M12 7.9L9.6 8.5Q8 8.9 8.6 10.4L9.3 12.4'); }
  46.67% { d: path('M12 7.5L9.8 8.7Q8.4 9.4 9.7 10.4L11.3 11.7'); }
  50.4% { d: path('M12 7.4L11.9 9.9Q11.8 11.5 13.4 11.2L15.5 10.9'); }
  54.67% { d: path('M12 7.9L13.9 9.6Q15.1 10.6 16.7 10.8L18.8 11'); }
  56% { d: path('M12 8L14 9.4Q15.4 10.4 16.9 10.6L19 11'); }
  57.33% { d: path('M11.4 7.9L13.8 8.7Q15.3 9.3 16.4 8.2L18 6.8'); }
  58.67% { d: path('M11.1 7.8L13.6 7.7Q15.2 7.6 16.2 6.4L17.5 4.7'); }
  64% { d: path('M10.9 7.8L13.1 6.6Q14.5 5.9 15.6 4.7L17.1 3.2'); }
  84% { d: path('M10.9 7.8L13.1 6.6Q14.5 5.9 15.6 4.8L17.1 3.2'); }
  86.67% { d: path('M11.1 7.8L13.6 7.6Q15.2 7.4 16.1 6.2L17.4 4.5'); }
  89.33% { d: path('M11.6 7.9L13.7 9.1Q15.1 9.9 16.5 9L18.2 7.8'); }
  92% { d: path('M11.8 8L13.8 9.5Q15.1 10.5 16.6 10.2L18.7 9.8'); }
  100% { d: path('M12 8L14 9.4Q15.4 10.4 16.9 10.6L19 11'); }
}
@keyframes la-person-running-arm-b {
  0% { d: path('M12 8L9.5 7.9Q7.9 7.8 7.1 9.2L6 11'); }
  4% { d: path('M12 7.6L9.5 7.1Q8 6.9 8 8.5L8 10.6'); }
  6.67% { d: path('M12 7.3L9.6 7.8Q8 8.2 9.3 9.1L11 10.3'); }
  9.33% { d: path('M12 7.5L11.1 9.8Q10.5 11.3 12 10.9L14.1 10.5'); }
  13.33% { d: path('M12 8L12.7 10.4Q13.2 11.9 14.7 11.5L16.7 11'); }
  16% { d: path('M12 7.9L12.4 10.3Q12.7 11.9 14.2 11.5L16.3 10.9'); }
  18.67% { d: path('M12 7.5L11.1 9.8Q10.5 11.3 12 10.9L14.1 10.5'); }
  21.33% { d: path('M12 7.3L9.6 7.8Q8 8.2 9.3 9.1L11 10.3'); }
  24% { d: path('M12 7.6L9.5 7.1Q8 6.9 8 8.5L8 10.6'); }
  28% { d: path('M12 8L9.5 7.9Q7.9 7.8 7.1 9.2L6 11'); }
  32% { d: path('M12 7.6L9.5 7.1Q8 6.9 8 8.5L8 10.6'); }
  34.67% { d: path('M12 7.3L9.6 7.8Q8 8.2 9.3 9.1L11 10.3'); }
  37.33% { d: path('M12 7.5L11.1 9.8Q10.5 11.3 12 10.9L14.1 10.5'); }
  41.33% { d: path('M12 8L12.7 10.4Q13.2 11.9 14.7 11.5L16.7 11'); }
  44% { d: path('M12 7.9L12.4 10.3Q12.7 11.9 14.2 11.5L16.3 10.9'); }
  46.67% { d: path('M12 7.5L11.1 9.8Q10.5 11.3 12 10.9L14.1 10.5'); }
  49.33% { d: path('M12 7.3L9.6 7.8Q8 8.2 9.3 9.1L11 10.3'); }
  52% { d: path('M12 7.6L9.5 7.1Q8 6.9 8 8.5L8 10.6'); }
  56% { d: path('M12 8L9.5 7.9Q7.9 7.8 7.1 9.2L6 11'); }
  57.33% { d: path('M11.4 7.9L9.8 5.9Q8.8 4.7 7.5 5.5L5.7 6.7'); }
  58.67% { d: path('M11.1 7.8L10 5.6Q9.3 4.2 7.7 4.3L5.6 4.5'); }
  61.33% { d: path('M10.9 7.8L9.8 5.6Q9.1 4.1 7.5 3.8L5.5 3.3'); }
  84% { d: path('M10.9 7.8L9.8 5.6Q9 4.2 7.5 3.7L5.5 3'); }
  86.67% { d: path('M11.1 7.8L10 5.6Q9.3 4.1 7.7 4.2L5.6 4.3'); }
  88% { d: path('M11.3 7.9L9.9 5.8Q9 4.4 7.6 5.1L5.7 6'); }
  92% { d: path('M11.8 8L9.5 7.2Q7.9 6.7 7.1 8L5.9 9.8'); }
  100% { d: path('M12 8L9.5 7.9Q7.9 7.8 7.1 9.2L6 11'); }
}
@keyframes la-person-running-leg-a {
  0% { d: path('M10.5 13.4L12.7 15.3Q13.9 16.3 14 17.9L14 21'); }
  6.67% { d: path('M10.5 12.7L11.7 15.3Q12.4 16.8 11.5 18.1L9.7 20.6'); }
  10.67% { d: path('M10.5 13.1L10.3 16Q10.2 17.6 8.9 18.6L6.5 20.5'); }
  13.33% { d: path('M10.5 13.4L9.4 16.1Q8.8 17.6 7.4 18.2L4.5 19.3'); }
  14.67% { d: path('M10.5 13.4L9.5 16.1Q9 17.6 7.5 18L4.4 18.7'); }
  18.67% { d: path('M10.5 12.9L11.3 15.7Q11.8 17.2 10.2 16.9L7.1 16.3'); }
  21.33% { d: path('M10.5 12.7L13.2 13.7Q14.7 14.2 13.3 15L10.6 16.6'); }
  22.67% { d: path('M10.5 12.8L13.4 12.9Q15 13 14.1 14.3L12.4 16.9'); }
  24% { d: path('M10.5 13L13.4 13Q15 13 14.6 14.6L13.8 17.6'); }
  26.67% { d: path('M10.5 13.3L13.1 14.7Q14.5 15.4 14.6 17L14.7 20.1'); }
  28% { d: path('M10.5 13.4L12.7 15.3Q13.9 16.3 14 17.9L14 21'); }
  34.67% { d: path('M10.5 12.7L11.7 15.3Q12.4 16.8 11.5 18.1L9.7 20.6'); }
  38.67% { d: path('M10.5 13.1L10.3 16Q10.2 17.6 8.9 18.6L6.5 20.5'); }
  41.33% { d: path('M10.5 13.4L9.4 16.1Q8.8 17.6 7.4 18.2L4.5 19.3'); }
  42.67% { d: path('M10.5 13.4L9.5 16.1Q9 17.6 7.5 18L4.4 18.7'); }
  46.67% { d: path('M10.5 12.9L11.3 15.7Q11.8 17.2 10.2 16.9L7.1 16.3'); }
  49.33% { d: path('M10.5 12.7L13.2 13.7Q14.7 14.2 13.3 15L10.6 16.6'); }
  50.67% { d: path('M10.5 12.8L13.4 12.9Q15 13 14.1 14.3L12.4 16.9'); }
  53.33% { d: path('M10.5 13.2L13.3 13.9Q14.9 14.3 14.8 15.9L14.7 19'); }
  56%, 100% { d: path('M10.5 13.4L12.7 15.3Q13.9 16.3 14 17.9L14 21'); }
}
@keyframes la-person-running-leg-b {
  0% { d: path('M10.5 13.4L9.2 16Q8.4 17.4 6.9 17.9L4 19'); }
  2.67% { d: path('M10.5 13.2L10.4 16.1Q10.4 17.7 8.8 17.6L5.7 17.5'); }
  5.33% { d: path('M10.5 12.8L11.9 15.3Q12.7 16.7 11.1 16.6L8 16.3'); }
  6.67% { d: path('M10.5 12.7L12.9 14.3Q14.3 15.1 12.7 15.6L9.8 16.5'); }
  9.33% { d: path('M10.5 12.9L13.4 12.7Q15 12.7 14.4 14.2L13.3 17'); }
  12% { d: path('M10.5 13.3L13.2 14.4Q14.7 15 14.8 16.5L15.1 19.6'); }
  16% { d: path('M10.5 13.3L12.6 15.3Q13.7 16.4 13.4 18L12.8 21'); }
  24% { d: path('M10.5 13L10.6 15.9Q10.6 17.5 9.4 18.5L7 20.4'); }
  28% { d: path('M10.5 13.4L9.2 16Q8.4 17.4 6.9 17.9L4 19'); }
  30.67% { d: path('M10.5 13.2L10.4 16.1Q10.4 17.7 8.8 17.6L5.7 17.5'); }
  33.33% { d: path('M10.5 12.8L11.9 15.3Q12.7 16.7 11.1 16.6L8 16.3'); }
  34.67% { d: path('M10.5 12.7L12.9 14.3Q14.3 15.1 12.7 15.6L9.8 16.5'); }
  37.33% { d: path('M10.5 12.9L13.4 12.7Q15 12.7 14.4 14.2L13.3 17'); }
  40% { d: path('M10.5 13.3L13.2 14.4Q14.7 15 14.8 16.5L15.1 19.6'); }
  44% { d: path('M10.5 13.3L12.6 15.3Q13.7 16.4 13.4 18L12.8 21'); }
  52% { d: path('M10.5 13L10.6 15.9Q10.6 17.5 9.4 18.5L7 20.4'); }
  56%, 100% { d: path('M10.5 13.4L9.2 16Q8.4 17.4 6.9 17.9L4 19'); }
}
@keyframes la-person-running-torso {
  0% { d: path('M12 8L10.5 13.4'); }
  6.67% { d: path('M12 7.3L10.5 12.7'); }
  28% { d: path('M12 8L10.5 13.4'); }
  49.33% { d: path('M12 7.3L10.5 12.7'); }
  56% { d: path('M12 8L10.5 13.4'); }
  65.33% { d: path('M10.9 7.8L10.5 13.4'); }
  100% { d: path('M12 8L10.5 13.4'); }
}
@keyframes la-person-running-head {
  0% { transform: none; }
  6.67% { transform: translate(0px, -.7px); }
  28% { transform: none; }
  49.33% { transform: translate(0px, -.7px); }
  56% { transform: none; }
  58.67% { transform: translate(-1.5px, -.3px); }
  65.33%, 84% { transform: translate(-1.9px, -.3px); }
  92% { transform: translate(-.3px, -.1px); }
  100% { transform: none; }
}
@keyframes la-person-running-tape {
  0% { opacity: 0; d: path('M20.5 6.5C20.5 8.2 20.5 9.8 20.5 11.5'); animation-timing-function: steps(1, end); }
  40% { opacity: 1; d: path('M20.5 6.5C20.5 8.2 20.5 9.8 20.5 11.5'); animation-timing-function: linear; }
  52% { opacity: 1; d: path('M16.4 6.5C16.4 8.2 16.4 9.8 16.4 11.5'); animation-timing-function: linear; }
  56% { opacity: 1; d: path('M11.5 5.5C14.8 8.6 14.8 10.4 11.5 13.5'); animation-timing-function: steps(1, end); }
  56.07%, 100% { opacity: 0; d: path('M20.5 6.5C20.5 8.2 20.5 9.8 20.5 11.5'); }
}
@keyframes la-person-running-tail {
  0% { opacity: 0; d: path('M2.2 9.4C5 6.8 7 12.6 13.8 9.6'); animation-timing-function: steps(1, end); }
  56.07% { opacity: 1; d: path('M9.5 6C9.5 8 11.5 10.5 13.8 9.6'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62% { opacity: 1; d: path('M2.2 9.4C5 6.8 7 12.6 13.8 9.6'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.67% { opacity: 1; d: path('M2 11.6C4.6 13.4 7 7.2 13.8 9.6'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.33% { opacity: 1; d: path('M2.2 9C5 6.6 7 12.6 13.8 9.6'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82% { opacity: 1; d: path('M2 11.8C4.6 13.4 7 7.2 13.8 9.6'); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.33% { opacity: 1; d: path('M2 11.5C2.5 11.6 3 11.6 3.5 11.5'); animation-timing-function: steps(1, end); }
  87.4%, 100% { opacity: 0; d: path('M2.2 9.4C5 6.8 7 12.6 13.8 9.6'); }
}
@media (prefers-reduced-motion: reduce) { .la-person-running .la-person-running__fx-limb, .la-person-running .la-person-running__joined, .la-person-running .la-person-running__arm-a, .la-person-running .la-person-running__arm-b, .la-person-running .la-person-running__leg-a, .la-person-running .la-person-running__leg-b, .la-person-running .la-person-running__torso, .la-person-running .la-person-running__head, .la-person-running .la-person-running__fx-tape, .la-person-running .la-person-running__fx-tail { animation: none !important; } }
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
      <g className="la-person-running__joined">
        <path d="M14 21v-3.599a2 2 0 0 0-.857-1.64l-1.886-1.314a2 2 0 0 1-.74-2.317L12 8" />
        <path d="M19 11h-2.173a1 1 0 0 1-.835-.45L14.904 8.9a2 2 0 0 0-1.67-.9H9.597a2 2 0 0 0-1.485.66L6 11" />
        <path d="M4 19h2.354a2 2 0 0 0 1.725-.988l.58-.988" />
      </g>
      <circle className="la-person-running__head" cx="13" cy="4" r="1" fill="currentColor" />
      <g className="la-person-running__fx-limb">
        <path className="la-person-running__fx-limb-s la-person-running__arm-a" d="M12 8L14 9.4Q15.4 10.4 16.9 10.6L19 11" />
        <path className="la-person-running__fx-limb-s la-person-running__arm-b" d="M12 8L9.5 7.9Q7.9 7.8 7.1 9.2L6 11" />
        <path className="la-person-running__fx-limb-s la-person-running__leg-a" d="M10.5 13.4L12.7 15.3Q13.9 16.3 14 17.9L14 21" />
        <path className="la-person-running__fx-limb-s la-person-running__leg-b" d="M10.5 13.4L9.2 16Q8.4 17.4 6.9 17.9L4 19" />
        <path className="la-person-running__fx-limb-s la-person-running__torso" d="M12 8L10.5 13.4" />
      </g>
      <path className="la-person-running__fx-tape" strokeWidth={1.6} d="M20.5 6.5C20.5 8.2 20.5 9.8 20.5 11.5" />
      <path className="la-person-running__fx-tail" strokeWidth={1.6} d="M2.2 9.4C5 6.8 7 12.6 13.8 9.6" />
    </svg>
  )
}

export default PersonRunningIcon
